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
      }
      if (e.kind === "page") score += 2;

      // 本文中の最初のヒット周辺を抜き出す
      const lower = e.text.toLowerCase();
      const pos = Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0), Infinity);
      const snippet =
        pos === Infinity
          ? e.text.slice(0, 80)
          : (pos > 24 ? "…" : "") + e.text.slice(Math.max(0, pos - 24), pos + 70);

      return { hit: { ...e, snippet }, score };
    })
    .filter((x): x is { hit: Hit; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map((x) => x.hit);
}

/** 検索前に出す「最近追加したノート」 */
function recent(index: SearchEntry[]): Hit[] {
  return index
    .filter((e) => e.kind === "page" && e.created)
    .sort((a, b) => (b.created ?? "").localeCompare(a.created ?? ""))
    .slice(0, 6)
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

/** 検索を開くボタン。sidebar: サイドバー用の横長 / icon: スマホ用のアイコンだけ */
export function SearchTrigger({ variant, onOpen }: { variant: "sidebar" | "icon"; onOpen: () => void }) {
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label="検索"
        className="grid size-9 place-items-center rounded-md text-fg-2 hover:bg-hover"
      >
        <SearchIcon />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex h-9 w-full items-center gap-2.5 rounded-lg border border-line bg-bg px-2.5 text-sm text-muted shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:text-fg-2"
    >
      <SearchIcon />
      <span className="flex-1 text-left">検索</span>
      <Kbd>Ctrl K</Kbd>
    </button>
  );
}

/** 検索ダイアログ。Ctrl+K / ⌘K / "/" でも開く */
export function SearchDialog({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpen]);

  // 開いたときに検索インデックスを取得 (毎回取り直して最新の記事を反映)
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    fetch("/api/search")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex([]));
  }, [open]);

  const terms = query.split(/\s+/).filter(Boolean);
  const results = useMemo(
    () => (index ? (query.trim() ? search(index, query) : recent(index)) : []),
    [index, query],
  );

  const close = () => {
    onClose();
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
      const next = e.key === "ArrowDown" ? Math.min(active + 1, results.length - 1) : Math.max(active - 1, 0);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing && results[active]) {
      go(results[active]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/25 px-3 pt-[12vh] backdrop-blur-[2px]"
      onClick={close}
    >
      <div
        className="flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-line bg-bg shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="ノート・ゴールを検索"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
          />
          <button type="button" onClick={close} aria-label="閉じる">
            <Kbd>Esc</Kbd>
          </button>
        </div>

        <div className="overflow-y-auto p-2">
          {!query.trim() && results.length > 0 && (
            <p className="px-3 pt-1 pb-2 text-xs font-medium text-muted">最近追加したノート</p>
          )}
          {results.length === 0 && (
            <p className="px-3 py-10 text-center text-sm text-muted">
              {!index ? "読み込み中…" : query.trim() ? `「${query}」は見つかりませんでした` : "ノートがまだありません"}
            </p>
          )}
          <ul ref={listRef}>
            {results.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.href}>
                  <button
                    type="button"
                    onClick={() => go(r)}
                    onMouseMove={() => setActive(i)}
                    className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left ${on ? "bg-accent-soft" : ""}`}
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
                        <span className="mt-0.5 line-clamp-1 block text-[13px] text-fg-2">
                          <Highlight text={r.snippet} terms={terms} />
                        </span>
                      )}
                    </span>
                    {on && <span className="mt-0.5 text-xs text-accent">↵</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-[11px] text-muted">
          <span className="flex items-center gap-1">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> 選択
          </span>
          <span className="flex items-center gap-1">
            <Kbd>Enter</Kbd> 開く
          </span>
          <span className="flex items-center gap-1">
            <Kbd>Esc</Kbd> 閉じる
          </span>
          {query.trim() && index && <span className="ml-auto">{results.length} 件</span>}
        </div>
      </div>
    </div>
  );
}
