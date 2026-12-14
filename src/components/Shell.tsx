"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Node } from "@/lib/content";
import { Sidebar } from "./Sidebar";
import { Search } from "./Search";

export function Shell({ tree, children }: { tree: Node[]; children: React.ReactNode }) {
  // メニューを開いたときのパスを覚えておき、遷移したら自動で閉じる
  const [openAt, setOpenAt] = useState<string | null>(null);
  const pathname = usePathname();
  const open = openAt === pathname;
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-bg">
        <div className="flex h-14 items-center gap-4 px-4 lg:px-6">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="-ml-1 grid size-9 shrink-0 place-items-center rounded-md text-fg-2 hover:bg-hover lg:hidden"
            aria-label="メニュー"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
            </svg>
          </button>
          <Link href="/" className="shrink-0 font-bold lg:w-60">
            Study Map
          </Link>
          <div className="flex flex-1 justify-end lg:justify-start">
            <Search />
          </div>
          <nav className="flex shrink-0 items-center">
            {[
              { href: "/goals", label: "ゴール" },
              { href: "/history", label: "履歴" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-2.5 py-1.5 text-sm hover:bg-hover ${
                  pathname.startsWith(l.href) ? "font-medium text-fg" : "text-fg-2"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-72 shrink-0 overflow-y-auto border-r border-line p-4 lg:block">
          <Sidebar tree={tree} pathname={pathname} />
        </aside>

        {open && (
          <div className="fixed inset-0 top-14 z-20 lg:hidden">
            <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-[80%] max-w-80 overflow-y-auto border-r border-line bg-bg p-4">
              <Sidebar tree={tree} pathname={pathname} />
            </aside>
          </div>
        )}

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </>
  );
}
