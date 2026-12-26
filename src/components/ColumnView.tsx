"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Node } from "@/lib/content";

const hrefOf = (slug: string[]) => "/" + slug.join("/");

/** Finder のカラム表示のように、トピック → 章 → ページ と右へ掘っていく */
export function ColumnView({ tree }: { tree: Node[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const scrollRef = useRef<HTMLDivElement>(null);

  // 選択中のパスは URL (?p=react/02-state-render) に持たせる → 戻ってきても復元される
  const segments = (params.get("p") ?? "").split("/").filter(Boolean);

  const columns: Node[][] = [tree];
  const selected: Node[] = [];
  for (const seg of segments) {
    const node = columns[columns.length - 1].find((n) => n.slug[n.slug.length - 1] === seg);
    if (!node) break;
    selected.push(node);
    if (!node.isDir) break;
    columns.push(node.children);
  }
  const last = selected[selected.length - 1];
  const preview = last && !last.isDir ? last : null;

  const select = (node: Node) => {
    window.history.replaceState(null, "", `/?p=${node.slug.join("/")}`);
  };

  // 選択が変わったら右端までスクロール (スマホ用)
  const depth = selected.length;
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
  }, [depth]);

  return (
    <div ref={scrollRef} className="flex h-[calc(100dvh-3.5rem)] snap-x overflow-x-auto lg:h-dvh">
      {columns.map((col, i) => (
        <ul key={i} className="w-60 shrink-0 snap-start overflow-y-auto border-r border-line p-2 text-sm">
          {col.length === 0 && <li className="px-3 py-2 text-muted">まだありません</li>}
          {col.map((node) => {
            const isSelected = selected[i] === node;
            const isTip = isSelected && i === selected.length - 1;
            return (
              <li key={node.slug.join("/")}>
                <button
                  type="button"
                  onClick={() => select(node)}
                  onDoubleClick={() => !node.isDir && router.push(hrefOf(node.slug))}
                  className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left ${
                    isTip
                      ? "bg-accent text-bg"
                      : isSelected
                        ? "bg-accent-soft font-bold text-accent"
                        : "text-fg-2 hover:bg-hover hover:text-fg"
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{node.title}</span>
                    {node.description && (
                      <span
                        className={`mt-0.5 line-clamp-2 text-xs leading-snug font-normal ${isTip ? "opacity-85" : "text-muted"}`}
                      >
                        {node.description}
                      </span>
                    )}
                  </span>
                  {node.isDir && (
                    <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0 opacity-50">
                      <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      ))}

      {preview && (
        <div className="w-80 shrink-0 snap-start p-6 sm:w-auto sm:min-w-80 sm:flex-1">
          <p className="text-xs text-muted">
            {selected
              .slice(0, -1)
              .map((n) => n.title)
              .join(" / ")}
          </p>
          <h2 className="mt-1 text-xl font-bold">{preview.title}</h2>
          {preview.description && <p className="mt-2 text-sm text-fg-2">{preview.description}</p>}
          <Link
            href={hrefOf(preview.slug)}
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm text-bg hover:opacity-85"
          >
            開く
            <svg width="10" height="10" viewBox="0 0 10 10">
              <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
