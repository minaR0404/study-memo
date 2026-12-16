import type { Metadata } from "next";
import { flattenPages, getTrail, getTree, href } from "@/lib/content";
import { HistoryList, type HistoryEntry } from "@/components/HistoryList";

export const metadata: Metadata = { title: "履歴" };

export default function HistoryPage() {
  const tree = getTree();
  const entries: HistoryEntry[] = flattenPages(tree)
    .map((n) => ({
      href: href(n.slug),
      title: n.title,
      description: n.description ?? "",
      trail: getTrail(tree, n.slug)
        .slice(0, -1)
        .map((t) => t.title),
      created: n.created ?? n.updated ?? "日付なし",
    }))
    .sort((a, b) => b.created.localeCompare(a.created) || a.title.localeCompare(b.title, "ja"));

  return (
    <div className="mx-auto max-w-[51rem] px-5 py-8 lg:px-12 lg:py-10">
      <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">履歴</h1>
      <p className="mt-2 text-sm text-muted">追加日の新しい順に {entries.length} ページ</p>
      <HistoryList entries={entries} />
    </div>
  );
}
