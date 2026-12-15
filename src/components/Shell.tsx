"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Node } from "@/lib/content";
import { Sidebar, type GoalSummary } from "./Sidebar";
import { SearchPanel } from "./Search";

function Logo() {
  return (
    <Link href="/" className="shrink-0 text-xl font-bold tracking-tight">
      <span className="bg-[linear-gradient(transparent_55%,var(--mark)_55%)] px-0.5">dig.</span>
    </Link>
  );
}

export function Shell({
  tree,
  goals,
  children,
}: {
  tree: Node[];
  goals: GoalSummary[];
  children: React.ReactNode;
}) {
  // メニューを開いたときのパスを覚えておき、遷移したら自動で閉じる
  const [openAt, setOpenAt] = useState<string | null>(null);
  const pathname = usePathname();
  const open = openAt === pathname;
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null);
  // スマホで検索アイコンから開いたときは、入力欄にすぐフォーカスする
  const [focusSearch, setFocusSearch] = useState(false);

  return (
    <div className="lg:flex">
      {/* PC: ロゴ・検索・メニューをまとめたサイドバー */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-side lg:flex">
        <div className="px-5 pt-4 pb-3">
          <Logo />
        </div>
        <SearchPanel hotkey>
          <Sidebar tree={tree} goals={goals} pathname={pathname} />
        </SearchPanel>
      </aside>

      {/* スマホ: 上部バー + ドロワー */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-bg px-4 lg:hidden">
        <button
          type="button"
          onClick={() => {
            setFocusSearch(false);
            setOpen(!open);
          }}
          className="-ml-1 grid size-9 shrink-0 place-items-center rounded-md text-fg-2 hover:bg-hover"
          aria-label="メニュー"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
        </button>
        <Logo />
        <div className="flex flex-1 justify-end">
          <button
            type="button"
            onClick={() => {
              setFocusSearch(true);
              setOpen(true);
            }}
            aria-label="検索"
            className="grid size-9 place-items-center rounded-md text-fg-2 hover:bg-hover"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L14 14" />
            </svg>
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 top-14 z-20 lg:hidden">
          <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[80%] max-w-80 flex-col bg-side pt-3">
            <SearchPanel autoFocus={focusSearch}>
              <Sidebar tree={tree} goals={goals} pathname={pathname} />
            </SearchPanel>
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
