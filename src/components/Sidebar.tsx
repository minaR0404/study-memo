"use client";

import Link from "next/link";
import { useState } from "react";
import type { Node } from "@/lib/content";

const hrefOf = (slug: string[]) => "/" + slug.join("/");

function decode(p: string) {
  try {
    return decodeURIComponent(p);
  } catch {
    return p;
  }
}

export type GoalSummary = { slug: string; title: string };

const icons = {
  search: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  ),
  goal: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6" />
      <circle cx="8" cy="8" r="2.75" />
    </svg>
  ),
  note: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 4c-1.5-1.2-3.5-1.5-5.5-1.2v9.6c2-.3 4 0 5.5 1.2 1.5-1.2 3.5-1.5 5.5-1.2V2.8C11.5 2.5 9.5 2.8 8 4z" />
      <path d="M8 4v9.6" />
    </svg>
  ),
  history: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.8V8l2.2 1.4" />
    </svg>
  ),
};

function Chevron({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      className={`shrink-0 transition-transform ${open ? "rotate-90" : ""} ${className}`}
    >
      <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const ACTIVE = "bg-bg font-medium text-accent shadow-[0_1px_2px_rgba(0,0,0,0.06)]";

/** 行の共通スタイル。選択中は白地＋差し色の文字で控えめに */
const rowBase = (active: boolean) =>
  `flex w-full items-center rounded-md text-left transition-colors ${
    active ? ACTIVE : "text-fg-2 hover:bg-side-hover hover:text-fg"
  }`;
const row = (active: boolean) => `${rowBase(active)} gap-2 px-2 py-1.5`;

/** 子要素のリスト。左に細いガイド線を引く */
function Branch({ children }: { children: React.ReactNode }) {
  return <ul className="ml-[15px] space-y-px border-l border-line pl-2">{children}</ul>;
}

/** アイコン付きのリンク（検索・履歴） */
function TopLink({
  href,
  icon,
  label,
  active,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 ${active ? ACTIVE : "text-fg hover:bg-side-hover"}`}
      >
        <span className={active ? "" : "text-fg-2"}>{icon}</span>
        <span className="font-medium">{label}</span>
      </Link>
    </li>
  );
}

/** アイコン付きの見出し。クリックで開閉、矢印はホバー時だけ出す */
function Section({
  icon,
  label,
  defaultOpen,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  defaultOpen: boolean;
  children: React.ReactNode;
}) {
  // 手動で開閉していなければ、現在地を含むセクションだけ開く
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? defaultOpen;
  return (
    <li>
      <button
        type="button"
        onClick={() => setToggled(!open)}
        className="group flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-fg hover:bg-side-hover"
      >
        <span className="text-fg-2">{icon}</span>
        <span className="flex-1 font-medium">{label}</span>
        <Chevron open={open} className="text-muted opacity-0 group-hover:opacity-100" />
      </button>
      {open && (
        <div className="mt-0.5 mb-2">
          <Branch>{children}</Branch>
        </div>
      )}
    </li>
  );
}

export function Sidebar({
  tree,
  goals,
  pathname,
}: {
  tree: Node[];
  goals: GoalSummary[];
  pathname: string;
}) {
  const current = decode(pathname);
  const inGoals = current.startsWith("/goals");
  const inNotes = current !== "/" && !inGoals && current !== "/history" && current !== "/search";
  const onHistory = current === "/history";

  return (
    <nav className="text-sm">
      <ul className="space-y-0.5">
        <Section icon={icons.goal} label="ゴール" defaultOpen={inGoals}>
          {goals.map((g) => {
            const href = `/goals/${g.slug}`;
            const active = current === href || current.startsWith(href + "/");
            return (
              <li key={g.slug}>
                <Link href={href} className={row(active)}>
                  <span className="truncate">{g.title}</span>
                </Link>
              </li>
            );
          })}
        </Section>

        <Section icon={icons.note} label="ノート" defaultOpen={inNotes}>
          {tree.map((n) => (
            <Item key={n.slug.join("/")} node={n} current={current} />
          ))}
        </Section>

        <TopLink href="/search" icon={icons.search} label="検索" active={current === "/search"} />
        <TopLink href="/history" icon={icons.history} label="履歴" active={onHistory} />
      </ul>
    </nav>
  );
}

function Item({ node, current }: { node: Node; current: string }) {
  const href = hrefOf(node.slug);
  const isActive = current === href;
  // 手動で開閉していなければ、現在地を含むフォルダだけ開く
  const [toggled, setOpen] = useState<boolean | null>(null);
  const open = toggled ?? (isActive || current.startsWith(href + "/"));

  if (!node.isDir) {
    return (
      <li>
        <Link href={href} className={row(isActive)}>
          <span className="truncate">{node.title}</span>
        </Link>
      </li>
    );
  }

  return (
    <li>
      <div className={`${rowBase(isActive)} gap-1 pr-2 pl-1`}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-5 shrink-0 place-items-center text-muted hover:text-fg"
          aria-label={open ? "閉じる" : "開く"}
        >
          <Chevron open={open} />
        </button>
        <Link href={href} className="flex-1 truncate py-1.5">
          {node.title}
        </Link>
      </div>
      {open && (
        <div className="mt-px">
          <Branch>
            {node.children.map((c) => (
              <Item key={c.slug.join("/")} node={c} current={current} />
            ))}
          </Branch>
        </div>
      )}
    </li>
  );
}
