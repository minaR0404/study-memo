"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/content";


function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

type Hit = SearchEntry & { snippet: string };

function search(index: SearchEntry[], query: string): Hit[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return index
    .map((e) => {
      const title = e.title.toLowerCase();
      const hay = `${title} ${e.trail.join(" ").toLowerCase()} ${e.text.toLowerCase()}`;
      if (!terms.every((t) => hay.includes(t))) return null;

      // タイトル一致を優先
      let score = 0;
      for (const t of terms) {
        if (title === t) score += 100;
        else if (title.includes(t)) score += 30;
      }
      if (e.kind === "page") score += 2;

      // 本文中の最初のヒット周辺を抜き出す
      const lower = e.text.toLowerCase();
      const pos = Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0), Infinity);
      const snippet =
        pos === Infinity ? e.text.slice(0, 100) : (pos > 30 ? "…" : "") + e.text.slice(Math.max(0, pos - 30), pos + 90);

      return { hit: { ...e, snippet }, score };
    })
    .filter((x): x is { hit: Hit; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50)
    .map((x) => x.hit);
}

/** 入力前に出す「最近追加したノート」 */
function recent(index: SearchEntry[]): Hit[] {
  return index
    .filter((e) => e.kind === "page" && e.created)
    .sort((a, b) => (b.created ?? "").localeCompare(a.created ?? ""))
    .slice(0, 8)
    .map((e) => ({ ...e, snippet: "" }));
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(`(${terms.map(escapeRe).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-[linear-gradient(transparent_55%,var(--mark)_55%)] text-inherit">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

const S = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5 };

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...S} className={`shrink-0 ${className}`}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

function KindIcon({ kind }: { kind: SearchEntry["kind"] }) {
  switch (kind) {
    case "folder":
      return (
        <svg {...S}>
          <path d="M1.5 4.5v8a1 1 0 001 1h11a1 1 0 001-1v-6a1 1 0 00-1-1H8L6.5 3.5h-4a1 1 0 00-1 1z" />
        </svg>
      );
    case "goal":
      return (
        <svg {...S}>
          <circle cx="8" cy="8" r="6" />
          <circle cx="8" cy="8" r="2.75" />
        </svg>
      );
    case "goal-item":
      return (
        <svg {...S}>
          <circle cx="8" cy="8" r="6" />
          <path d="M5.5 8.2l1.8 1.8 3.3-3.6" />
        </svg>
      );
    default:
      return (
        <svg {...S}>
          <path d="M3.5 1.5h6l3 3v10h-9z" />
          <path d="M9.5 1.5v3h3" />
        </svg>
      );
  }
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-line bg-bg px-1.5 py-px font-sans text-[11px] text-muted">{children}</kbd>
  );
}

/** Ctrl+K / ⌘K / "/" で検索ページへ */
export function useSearchHotkey() {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        const input = document.getElementById("search-input") as HTMLInputElement | null;
        if (input) input.select();
        else router.push("/search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
}

/** 検索ページ本体。入力内容は ?q= に保存（戻るボタンで結果に戻れる） */
export function SearchView() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    fetch("/api/search")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex([]));
  }, []);

  const onChange = (v: string) => {
    setQuery(v);
    setActive(0);
    const url = v.trim() ? `/search?q=${encodeURIComponent(v)}` : "/search";
    window.history.replaceState(null, "", url);
  };

  const terms = query.split(/\s+/).filter(Boolean);
  const searching = query.trim() !== "";
  const results = useMemo(
    () => (index ? (searching ? search(index, query) : recent(index)) : []),
    [index, query, searching],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onChange("");
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? Math.min(active + 1, results.length - 1) : Math.max(active - 1, 0);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing && results[active]) {
      router.push(results[active].href);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pt-10 pb-24 lg:pt-16">
      <h1 className="mb-6 text-2xl font-bold tracking-tight lg:text-[2rem]">検索</h1>

      <div className="flex h-12 items-center gap-3 rounded-xl border border-line bg-bg px-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] focus-within:border-accent/60">
        <SearchIcon className="text-muted" />
        <input
          id="search-input"
          value={query}
          autoFocus
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="ノート・ゴールを検索"
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
        />
        {searching && (
          <button type="button" onClick={() => onChange("")} aria-label="クリア" className="text-muted hover:text-fg">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" />
            </svg>
          </button>
        )}
      </div>
      <p className="mt-2 hidden gap-3 px-1 text-[11px] text-muted lg:flex">
        <span>
          <Kbd>↑</Kbd> <Kbd>↓</Kbd> 選択
        </span>
        <span>
          <Kbd>Enter</Kbd> 開く
        </span>
        <span>
          <Kbd>Esc</Kbd> クリア
        </span>
      </p>

      <div className="mt-8">
        <p className="mb-2 px-3 text-xs font-medium text-muted">
          {!index
            ? "読み込み中…"
            : searching
              ? results.length
                ? `${results.length} 件`
                : `「${query}」は見つかりませんでした`
              : "最近追加したノート"}
        </p>
        <ul ref={listRef} className="space-y-0.5">
          {results.map((r, i) => {
            const on = i === active;
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  onMouseMove={() => setActive(i)}
                  className={`flex items-start gap-3 rounded-lg px-3 py-3 ${on ? "bg-accent-soft" : ""}`}
                >
                  <span className={`mt-0.5 ${on ? "text-accent" : "text-muted"}`}>
                    <KindIcon kind={r.kind} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className={`truncate font-medium ${on ? "text-accent" : ""}`}>
                        <Highlight text={r.title} terms={terms} />
                      </span>
                      {r.trail.length > 0 && (
                        <span className="shrink-0 truncate text-xs text-muted">{r.trail.join(" / ")}</span>
                      )}
                    </span>
                    {r.snippet && (
                      <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-fg-2">
                        <Highlight text={r.snippet} terms={terms} />
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
