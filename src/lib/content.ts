import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

const CONTENT_DIR = path.join(process.cwd(), "content");
const INDEX_FILE = "_index.md";

export type Node = {
  /** URL用のパス配列。並び順の番号は含めない (例: ["react", "state-render", "use-state"]) */
  slug: string[];
  /** 本文のファイル (content/ からの相対パス) */
  file: string;
  title: string;
  description?: string;
  /** 並び順 (ファイル名先頭の数字) */
  order: number;
  isDir: boolean;
  /** 追加日 (frontmatter の created) */
  created?: string;
  updated?: string;
  children: Node[];
};

export type Heading = { depth: 2 | 3; text: string; id: string };

export type Doc = {
  node: Node;
  body: string;
  /** 略語の正式名称（frontmatter の fullName）。タイトルの横に小さく出す */
  fullName?: string;
  updated?: string;
  tags: string[];
  headings: Heading[];
  /** 関連ノート（frontmatter の related） */
  related: NoteLink[];
};

function parseOrder(name: string): number {
  const m = name.match(/^(\d+)[-_]/);
  return m ? Number(m[1]) : 9999;
}

/** "01-use-state.md" -> "use-state"。番号は並び順だけに使い、URL には入れない */
export function toSlug(name: string): string {
  return name.replace(/\.md$/, "").replace(/^\d+[-_]/, "");
}

/** 番号を外すと同じ名前になるファイルは、片方が開けなくなるので知らせる */
export function warnDuplicateSlugs(dir: string, slugs: string[]) {
  const dup = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (dup.length > 0) console.error(`[content] 番号を除いた名前が重複: ${dir} (${dup.join(", ")})`);
}

/** "01-use-state" -> "use state" (title未指定時のフォールバック) */
function fallbackTitle(name: string): string {
  return name.replace(/^\d+[-_]/, "").replace(/[-_]/g, " ");
}

function toDate(v: unknown): string | undefined {
  if (!v) return undefined;
  return v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
}

function readFrontmatter(file: string) {
  const raw = fs.readFileSync(file, "utf8");
  try {
    return matter(raw);
  } catch (e) {
    // frontmatter が壊れていてもサイト全体を落とさない
    console.error(`[content] frontmatter の解析に失敗: ${file}\n${e}`);
    return { data: {} as Record<string, unknown>, content: raw.replace(/^---[\s\S]*?---/, "") };
  }
}

function buildNode(absPath: string, slug: string[]): Node | null {
  const name = path.basename(absPath).replace(/\.md$/, "");
  const stat = fs.statSync(absPath);

  if (stat.isDirectory()) {
    const indexPath = path.join(absPath, INDEX_FILE);
    const fm = fs.existsSync(indexPath) ? readFrontmatter(indexPath).data : {};
    const children = fs
      .readdirSync(absPath)
      .filter((f) => f !== INDEX_FILE && !f.startsWith("."))
      .map((f) => buildNode(path.join(absPath, f), [...slug, toSlug(f)]))
      .filter((n): n is Node => n !== null)
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "ja"));
    warnDuplicateSlugs(absPath, children.map((c) => c.slug[c.slug.length - 1]));
    return {
      slug,
      file: path.relative(CONTENT_DIR, indexPath),
      title: fm.title ?? fallbackTitle(name),
      description: fm.description,
      order: fm.order ?? parseOrder(name),
      isDir: true,
      children,
    };
  }

  if (!absPath.endsWith(".md")) return null;
  const { data } = readFrontmatter(absPath);
  return {
    slug,
    file: path.relative(CONTENT_DIR, absPath),
    title: data.title ?? fallbackTitle(name),
    description: data.description,
    order: data.order ?? parseOrder(name),
    isDir: false,
    created: toDate(data.created),
    updated: toDate(data.updated),
    children: [],
  };
}

/** content/ 配下のツリー全体 (ルート直下のトピック一覧) */
export function getTree(): Node[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const root = buildNode(CONTENT_DIR, []);
  return root?.children ?? [];
}

export function findNode(tree: Node[], slug: string[]): Node | null {
  let level = tree;
  let found: Node | null = null;
  for (const seg of slug) {
    found = level.find((n) => n.slug[n.slug.length - 1] === seg) ?? null;
    if (!found) return null;
    level = found.children;
  }
  return found;
}

/** パンくず用: 各階層のノード */
export function getTrail(tree: Node[], slug: string[]): Node[] {
  const trail: Node[] = [];
  for (let i = 1; i <= slug.length; i++) {
    const n = findNode(tree, slug.slice(0, i));
    if (n) trail.push(n);
  }
  return trail;
}

export function flattenPages(tree: Node[]): Node[] {
  return tree.flatMap((n) => (n.isDir ? flattenPages(n.children) : [n]));
}

export function flattenAll(tree: Node[]): Node[] {
  return tree.flatMap((n) => [n, ...flattenAll(n.children)]);
}

export function countPages(node: Node): number {
  return node.isDir ? node.children.reduce((s, c) => s + countPages(c), 0) : 1;
}

function extractHeadings(body: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inCode = false;
  for (const line of body.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (m) {
      const text = m[2].replace(/`/g, "");
      headings.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
    }
  }
  return headings;
}

export function getDoc(tree: Node[], slug: string[]): Doc | null {
  const node = findNode(tree, slug);
  if (!node) return null;
  const file = path.join(CONTENT_DIR, node.file);
  if (!fs.existsSync(file)) {
    return { node, body: "", tags: [], headings: [], related: [] };
  }
  const { data, content } = readFrontmatter(file);
  return {
    node,
    body: content,
    fullName: data.fullName,
    updated: toDate(data.updated),
    tags: Array.isArray(data.tags) ? data.tags : [],
    headings: extractHeadings(content),
    related: toNoteLinks(tree, data.related),
  };
}

export type NoteLink = { href: string; title: string; exists: boolean };

/** content/ からのパス（番号と .md なし）の配列を、リンク情報に変換する */
export function toNoteLinks(tree: Node[], paths: unknown): NoteLink[] {
  if (!Array.isArray(paths)) return [];
  return paths.map((p: string) => {
    const slug = p.split("/");
    const node = findNode(tree, slug);
    return { href: href(slug), title: node?.title ?? p, exists: Boolean(node) };
  });
}

export type SearchEntry = {
  href: string;
  title: string;
  /** 親階層のタイトル (例: ["React", "フック"]) */
  trail: string[];
  /** 種類: ノートのページ / フォルダ / ゴール / ゴールの項目 */
  kind: "page" | "folder" | "goal" | "goal-item";
  /** 追加日 (検索前に「最近追加」として出す) */
  created?: string;
  text: string;
};

/** Markdown記法を落として検索用のプレーンテキストにする */
export function toPlain(md: string): string {
  return md
    .replace(/^```.*$/gm, "")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getSearchIndex(): SearchEntry[] {
  const tree = getTree();
  return flattenAll(tree).map((node) => {
    const doc = getDoc(tree, node.slug);
    const trail = getTrail(tree, node.slug).slice(0, -1).map((n) => n.title);
    return {
      href: href(node.slug),
      title: node.title,
      trail,
      kind: node.isDir ? "folder" : "page",
      created: node.created,
      text: [doc?.fullName ?? "", node.description ?? "", ...(doc?.tags ?? []), toPlain(doc?.body ?? "")].join(" "),
    };
  });
}

export function href(slug: string[]): string {
  return "/" + slug.join("/");
}
