"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Node } from "@/lib/content";
import { Sidebar, type GoalSummary } from "./Sidebar";
import { useSearchHotkey } from "./Search";
import {
  setSidebarCollapsed,
  toggleSidebar,
  useSidebarCollapsed,
  useSidebarWidth,
} from "./useSidebarWidth";

function PanelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="2" y="2.5" width="12" height="11" rx="2" />
      <path d="M6 2.5v11" />
    </svg>
  );
}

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
  useSearchHotkey();
  const { width, dragging, startDrag, reset } = useSidebarWidth();
  const collapsed = useSidebarCollapsed();

  // Ctrl+\ / ⌘\ で開閉
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "\\") {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lg:flex">
      {/* PC: ロゴ・検索・メニューをまとめたサイドバー */}
      {collapsed && (
        <button
          type="button"
          onClick={() => setSidebarCollapsed(false)}
          aria-label="サイドバーを開く"
          title="サイドバーを開く（Ctrl+\）"
          className="fixed top-3 left-3 z-30 hidden size-8 place-items-center rounded-md text-muted hover:bg-hover hover:text-fg lg:grid"
        >
          <PanelIcon />
        </button>
      )}
      <aside
        style={{ width }}
        className={`sticky top-0 hidden h-dvh shrink-0 flex-col bg-side ${collapsed ? "" : "lg:flex"}`}
      >
        <div className="flex items-center justify-between pt-4 pr-3 pb-3 pl-5">
          <Logo />
          <button
            type="button"
            onClick={() => setSidebarCollapsed(true)}
            aria-label="サイドバーを閉じる"
            title="サイドバーを閉じる（Ctrl+\）"
            className="grid size-7 place-items-center rounded-md text-muted hover:bg-side-hover hover:text-fg"
          >
            <PanelIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-6">
          <Sidebar tree={tree} goals={goals} pathname={pathname} />
        </div>
        {/* 右端をドラッグで幅を変更。ダブルクリックで元に戻す */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="サイドバーの幅"
          title="ドラッグで幅を変更（ダブルクリックで戻す）"
          onPointerDown={startDrag}
          onDoubleClick={reset}
          className="group absolute inset-y-0 -right-1.5 z-10 w-3 cursor-col-resize"
        >
          <div
            className={`mx-auto h-full w-0.5 transition-colors ${
              dragging ? "bg-accent" : "group-hover:bg-accent/40"
            }`}
          />
        </div>
      </aside>

      {/* スマホ: 上部バー + ドロワー */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-bg px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="-ml-1 grid size-9 shrink-0 place-items-center rounded-md text-fg-2 hover:bg-hover"
          aria-label="メニュー"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
        </button>
        <Logo />
        <div className="flex flex-1 justify-end">
          <Link
            href="/search"
            aria-label="検索"
            className="grid size-9 place-items-center rounded-md text-fg-2 hover:bg-hover"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L14 14" />
            </svg>
          </Link>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 top-14 z-20 lg:hidden">
          <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[80%] max-w-80 overflow-y-auto bg-side p-3">
            <Sidebar tree={tree} goals={goals} pathname={pathname} />
          </aside>
        </div>
      )}

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
