import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { findNode, getTree, href } from "./content";

/**
 * goals/
 *   01-react-practical/        ← ゴール
 *     index.md                 ← タイトル・クリアのイメージ
 *     01-component-state.md    ← 項目 (チェック状態・使う場面・確認問題・解説)
 */
export const GOALS_DIR = path.join(process.cwd(), "goals");
const INDEX = "index.md";

export type GoalNoteLink = { href: string; title: string; exists: boolean };
export type CheckQuestion = { q: string; a?: string };

export type GoalItem = {
  slug: string;
  href: string;
  title: string;
  done: boolean;
  /** 案件でどんな場面で使うか */
  scene?: string;
  /** 説明できるか確認する問い */
  check: CheckQuestion[];
  notes: GoalNoteLink[];
  body: string;
};

export type Goal = {
  slug: string;
  title: string;
  description?: string;
  created?: string;
  body: string;
  items: GoalItem[];
};

const SLUG_RE = /^[a-z0-9-]+$/;

function toDate(v: unknown): string | undefined {
  if (!v) return undefined;
  return v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
}

/** gray-matter のキャッシュを避けるため options を渡して読む */
export function readMd(file: string) {
  return matter(fs.readFileSync(file, "utf8"), {});
}

export function goalDir(slug: string) {
  return path.join(GOALS_DIR, slug);
}

export function itemFile(goal: string, item: string) {
  return path.join(GOALS_DIR, goal, `${item}.md`);
}

export function listGoalSlugs(): string[] {
  if (!fs.existsSync(GOALS_DIR)) return [];
  return fs
    .readdirSync(GOALS_DIR)
    .filter((d) => SLUG_RE.test(d) && fs.existsSync(path.join(GOALS_DIR, d, INDEX)))
    .sort();
}

export function listItemSlugs(goal: string): string[] {
  return fs
    .readdirSync(goalDir(goal))
    .filter((f) => f.endsWith(".md") && f !== INDEX)
    .map((f) => f.replace(/\.md$/, ""))
    .filter((s) => SLUG_RE.test(s))
    .sort();
}

function readItem(goal: string, item: string, tree = getTree()): GoalItem {
  const { data, content } = readMd(itemFile(goal, item));
  const check = (data.check ?? []) as (CheckQuestion | string)[];
  return {
    slug: item,
    href: `/goals/${goal}/${item}`,
    title: data.title ?? item,
    done: Boolean(data.done),
    scene: data.scene,
    check: check.map((c) => (typeof c === "string" ? { q: c } : c)),
    notes: ((data.notes ?? []) as string[]).map((p) => {
      const node = findNode(tree, p.split("/"));
      return { href: href(p.split("/")), title: node?.title ?? p, exists: Boolean(node) };
    }),
    body: content,
  };
}

export function getGoal(slug: string): Goal | null {
  if (!listGoalSlugs().includes(slug)) return null;
  const { data, content } = readMd(path.join(goalDir(slug), INDEX));
  const tree = getTree();
  return {
    slug,
    title: data.title ?? slug,
    description: data.description,
    created: toDate(data.created),
    body: content,
    items: listItemSlugs(slug).map((i) => readItem(slug, i, tree)),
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
