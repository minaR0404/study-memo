import Link from "next/link";
import type { NoteLink } from "@/lib/content";

/** 「分からなければ」: 関連ノートへのリンク一覧（ゴール項目・ノート共通） */
export function NoteLinks({ links }: { links: NoteLink[] }) {
  if (links.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold">分からなければ</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((n) =>
          n.exists ? (
            <li key={n.href}>
              <Link href={n.href} className="block rounded-md border border-line px-3 py-1.5 text-sm hover:bg-hover">
                {n.title}
              </Link>
            </li>
          ) : (
            <li key={n.href} className="rounded-md border border-dashed border-line px-3 py-1.5 text-sm text-muted">
              {n.title}（未作成）
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
