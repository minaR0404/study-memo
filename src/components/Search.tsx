"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/content";

type Hit = SearchEntry & { snippet: string };

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function search(index: SearchEntry[], query: string): Hit[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return index
    .map((e) => {
      const title = e.title.toLowerCase();
      const hay = `${title} ${e.trail.join(" ").toLowerCase()} ${e.text.toLowerCase()}`;
      if (!terms.every((t) => hay.includes(t))) return null;

      let score = 0;
      for (const t of terms) {
        if (title === t) score += 100;
        else if (title.includes(t)) score += 30;
        if (!e.isDir) score += 1;
      }

      // 本文中の最初のヒット周辺を抜き出す
      const lower = e.text.toLowerCase();
      const pos = Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0), Infinity);
      const snippet =
        pos === Infinity
          ? e.text.slice(0, 80)
          : (pos > 30 ? "…" : "") + e.text.slice(Math.max(0, pos - 30), pos + 60);

      return { hit: { ...e, snippet }, score };
    })
    .filter((x): x is { hit: Hit; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map((x) => x.hit);
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(`(${terms.map(escapeRe).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-sm bg-mark text-fg">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Search() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Ctrl+K / ⌘K / "/" で開く
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // 開いたときに検索インデックスを取得 (毎回取り直して最新の記事を反映)
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    fetch("/api/search")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex([]));
  }, [open]);

  const results = useMemo(() => (index ? search(index, query) : []), [index, query]);
  const terms = query.split(/\s+/).filter(Boolean);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const go = (hit: Hit) => {
    close();
    router.push(hit.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next =
        e.key === "ArrowDown"
          ? Math.min(active + 1, results.length - 1)
          : Math.max(active - 1, 0);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing && results[active]) {
      go(results[active]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 w-full max-w-72 items-center gap-2 rounded-md border border-line bg-bg px-3 text-sm text-muted transition-colors hover:border-muted"
      >
        <SearchIcon />
        <span className="flex-1 text-left">検索</span>
        <kbd className="hidden rounded border border-line px-1.5 font-mono text-[11px] sm:inline">Ctrl K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-3 pt-[10vh]" onClick={close}>
          <div
            className="flex max-h-[75vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <SearchIcon />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="語句で検索（スペースで AND）"
                className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
              />
              <button type="button" onClick={close} className="text-xs text-muted hover:text-fg">
                Esc
              </button>
            </div>

            {query && (
              <ul ref={listRef} className="overflow-y-auto p-2">
                {results.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-muted">
                    {index ? "見つかりませんでした" : "読み込み中…"}
                  </li>
                )}
                {results.map((r, i) => (
                  <li key={r.href}>
                    <button
                      type="button"
                      onClick={() => go(r)}
                      onMouseMove={() => setActive(i)}
                      className={`block w-full rounded-md px-3 py-2.5 text-left ${i === active ? "bg-hover" : ""}`}
                    >
                      {r.trail.length > 0 && (
                        <span className="block text-xs text-muted">{r.trail.join(" / ")}</span>
                      )}
                      <span className="block font-medium">
                        {r.isDir && <span className="mr-1.5 text-muted">▸</span>}
                        <Highlight text={r.title} terms={terms} />
                      </span>
                      {r.snippet && (
                        <span className="mt-0.5 line-clamp-2 block text-[13px] text-fg-2">
                          <Highlight text={r.snippet} terms={terms} />
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 text-muted">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}
