import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { findNode, getTree, href } from "./content";

export const GOALS_DIR = path.join(process.cwd(), "goals");

export type GoalNoteLink = { href: string; title: string; exists: boolean };

export type GoalItem = {
  title: string;
  done: boolean;
  /** 案件でどんな場面で使うか */
  scene?: string;
  /** 説明できるか確認する問い */
  check: string[];
  notes: GoalNoteLink[];
};

export type Goal = {
  slug: string;
  title: string;
  description?: string;
  created?: string;
  body: string;
  items: GoalItem[];
};

type RawItem = { title?: string; done?: boolean; scene?: string; check?: string[]; notes?: string[] };

export function goalFile(slug: string) {
  return path.join(GOALS_DIR, `${slug}.md`);
}

/** ファイルを読む (gray-matter のキャッシュを避けるため options を渡す) */
export function readGoalFile(slug: string) {
  return matter(fs.readFileSync(goalFile(slug), "utf8"), {});
}

export function listGoalSlugs(): string[] {
  if (!fs.existsSync(GOALS_DIR)) return [];
  return fs
    .readdirSync(GOALS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

export function getGoal(slug: string): Goal | null {
  if (!listGoalSlugs().includes(slug)) return null;
  const { data, content } = readGoalFile(slug);
  const tree = getTree();
  const items = ((data.items ?? []) as RawItem[]).map((it) => ({
    title: it.title ?? "",
    done: Boolean(it.done),
    scene: it.scene,
    check: it.check ?? [],
    notes: (it.notes ?? []).map((p) => {
      const node = findNode(tree, p.split("/"));
      return { href: href(p.split("/")), title: node?.title ?? p, exists: Boolean(node) };
    }),
  }));
  return {
    slug,
    title: data.title ?? slug,
    description: data.description,
    created: data.created instanceof Date ? data.created.toISOString().slice(0, 10) : data.created,
    body: content,
    items,
  };
}

export function getGoals(): Goal[] {
  return listGoalSlugs()
    .map(getGoal)
    .filter((g): g is Goal => g !== null);
}

/** あるノートを含むゴール (ノートページの逆リンク用) */
export function getGoalsForNote(noteHref: string): Goal[] {
  return getGoals().filter((g) => g.items.some((it) => it.notes.some((n) => n.href === noteHref)));
}

export function progress(goal: Goal) {
  const done = goal.items.filter((i) => i.done).length;
  return { done, total: goal.items.length };
}
