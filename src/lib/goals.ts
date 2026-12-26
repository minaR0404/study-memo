import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getTree, toNoteLinks, toSlug, warnDuplicateSlugs, type Node, type NoteLink } from "./content";

/**
 * goals/
 *   01-react-practical/        ← ゴール
 *     index.md                 ← タイトル・クリアのイメージ
 *     01-component-state.md    ← 項目 (チェック状態・使う場面・確認問題・解説)
 */
export const GOALS_DIR = path.join(process.cwd(), "goals");
const INDEX = "index.md";

export type GoalNoteLink = NoteLink;
export type CheckQuestion = { q: string; a?: string };

export type GoalItem = {
  /** URL用の名前（並び順の番号は含めない） */
  slug: string;
  href: string;
  title: string;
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

/** ゴールのフォルダ名（番号つき・並び順） */
function goalDirs(): string[] {
  if (!fs.existsSync(GOALS_DIR)) return [];
  const dirs = fs
    .readdirSync(GOALS_DIR)
    .filter((d) => SLUG_RE.test(d) && fs.existsSync(path.join(GOALS_DIR, d, INDEX)))
    .sort();
  warnDuplicateSlugs(GOALS_DIR, dirs.map(toSlug));
  return dirs;
}

/** 項目のファイル名（番号つき・並び順） */
function itemFiles(dir: string): string[] {
  const files = fs
    .readdirSync(path.join(GOALS_DIR, dir))
    .filter((f) => f.endsWith(".md") && f !== INDEX && SLUG_RE.test(f.replace(/\.md$/, "")))
    .sort();
  warnDuplicateSlugs(path.join(GOALS_DIR, dir), files.map(toSlug));
  return files;
}

export function listGoalSlugs(): string[] {
  return goalDirs().map(toSlug);
}

export function listItemSlugs(goal: string): string[] {
  const dir = goalDirs().find((d) => toSlug(d) === goal);
  return dir ? itemFiles(dir).map(toSlug) : [];
}

function readItem(dir: string, file: string, tree: Node[]): GoalItem {
  const { data, content } = readMd(path.join(GOALS_DIR, dir, file));
  const slug = toSlug(file);
  const check = (data.check ?? []) as (CheckQuestion | string)[];
  return {
    slug,
    href: `/goals/${toSlug(dir)}/${slug}`,
    title: data.title ?? slug,
    scene: data.scene,
    check: check.map((c) => (typeof c === "string" ? { q: c } : c)),
    notes: toNoteLinks(tree, data.notes),
    body: content,
  };
}

export function getGoal(slug: string): Goal | null {
  const dir = goalDirs().find((d) => toSlug(d) === slug);
  if (!dir) return null;
  const { data, content } = readMd(path.join(GOALS_DIR, dir, INDEX));
  const tree = getTree();
  return {
    slug,
    title: data.title ?? slug,
    description: data.description,
    created: toDate(data.created),
    body: content,
    items: itemFiles(dir).map((f) => readItem(dir, f, tree)),
  };
}

export function getGoals(): Goal[] {
  return listGoalSlugs()
    .map(getGoal)
    .filter((g): g is Goal => g !== null);
}

