"use client";

import Link from "next/link";
import { useState } from "react";

export type HistoryEntry = {
  href: string;
  title: string;
  description: string;
  trail: string[];
  created: string;
};

export function HistoryList({ entries }: { entries: HistoryEntry[] }) {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  const filtered = entries.filter((e) => {
    const hay = `${e.title} ${e.description} ${e.trail.join(" ")} ${e.created}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });

  // 追加日ごとにまとめる
  const groups = new Map<string, HistoryEntry[]>();
  for (const e of filtered) {
    groups.set(e.created, [...(groups.get(e.created) ?? []), e]);
  }

  return (
    <div className="mt-6">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="タイトル・カテゴリ・日付で絞り込み"
        className="h-10 w-full rounded-md border border-line bg-bg px-3 text-sm outline-none placeholder:text-muted focus:border-fg-2"
      />

      {filtered.length === 0 && <p className="mt-8 text-center text-sm text-muted">該当なし</p>}

      <div className="mt-6 space-y-8">
        {[...groups].map(([date, items]) => (
          <section key={date}>
            <h2 className="mb-2 font-mono text-xs text-muted">{date}</h2>
            <ul className="divide-y divide-line border-y border-line">
              {items.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="block px-2 py-3 hover:bg-hover">
                    {e.trail.length > 0 && <span className="block text-xs text-muted">{e.trail.join(" / ")}</span>}
                    <span className="block">{e.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
