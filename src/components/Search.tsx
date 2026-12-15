"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/content";


function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function search(index: SearchEntry[], query: string): SearchEntry[] {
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
      return { e, score };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50)
    .map((x) => x.e);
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

/**
 * サイドバーの検索。入力するとメニュー（children）が検索結果に置き換わる。
 * hotkey: Ctrl+K / ⌘K / "/" で入力欄にフォーカス（PC用の1か所だけで有効にする）
 */
export function SearchPanel({
  hotkey = false,
  autoFocus = false,
  children,
}: {
  hotkey?: boolean;
  autoFocus?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);

  // 初めてフォーカスしたときに検索インデックスを取得
  const load = () => {
    if (index) return;
    fetch("/api/search")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex([]));
  };

  const terms = query.split(/\s+/).filter(Boolean);
  const results = useMemo(() => (index && query.trim() ? search(index, query) : []), [index, query]);
  const searching = query.trim() !== "";

  const clear = () => {
    setQuery("");
    setActive(0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      clear();
      inputRef.current?.blur();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? Math.min(active + 1, results.length - 1) : Math.max(active - 1, 0);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing && results[active]) {
      router.push(results[active].href);
    }
  };

  return (
    <>
      <div className="px-3 pb-3">
        <div className="flex h-9 items-center gap-2 rounded-lg border border-line bg-bg px-2.5 text-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)] focus-within:border-accent/50">
          <SearchIcon className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            autoFocus={autoFocus}
            onFocus={load}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="検索"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
          />
          {searching ? (
            <button type="button" onClick={clear} aria-label="クリア" className="text-muted hover:text-fg">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" />
              </svg>
            </button>
          ) : (
            hotkey && <Kbd>Ctrl K</Kbd>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-6">
        {!searching ? (
          children
        ) : (
          <div className="text-sm">
            <p className="px-2 pb-1.5 text-xs text-muted">
              {!index ? "読み込み中…" : results.length ? `${results.length} 件` : "見つかりませんでした"}
            </p>
            <ul ref={listRef} className="space-y-px">
              {results.map((r, i) => {
                const current = decodeURIComponent(pathname) === r.href;
                return (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onMouseMove={() => setActive(i)}
                      className={`flex items-start gap-2 rounded-md px-2 py-1.5 ${
                        current
                          ? "bg-bg text-accent shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                          : i === active
                            ? "bg-side-hover text-fg"
                            : "text-fg-2"
                      }`}
                    >
                      <span className={`mt-0.5 ${current ? "" : "text-muted"}`}>
                        <KindIcon kind={r.kind} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          <Highlight text={r.title} terms={terms} />
                        </span>
                        {r.trail.length > 0 && (
                          <span className="block truncate text-xs text-muted">{r.trail.join(" / ")}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
