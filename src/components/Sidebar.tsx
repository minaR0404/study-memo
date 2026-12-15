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

export type GoalSummary = { slug: string; title: string; done: number; total: number };

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 px-2 text-xs font-bold text-muted">{children}</p>;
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
  const linkClass = (active: boolean) =>
    `flex items-center justify-between gap-2 rounded-md px-2 py-1.5 ${
      active ? "bg-accent-soft font-bold text-accent" : "text-fg-2 hover:bg-hover hover:text-fg"
    }`;

  return (
    <nav className="space-y-6 text-sm">
      <section>
        <Label>ゴール</Label>
        <ul className="space-y-px">
          {goals.map((g) => (
            <li key={g.slug}>
              <Link href={`/goals/${g.slug}`} className={linkClass(current === `/goals/${g.slug}`)}>
                <span className="truncate">{g.title}</span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {g.done}/{g.total}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Label>ノート</Label>
        <ul className="space-y-px">
          {tree.map((n) => (
            <Item key={n.slug.join("/")} node={n} current={current} depth={0} />
          ))}
        </ul>
      </section>

      <section className="border-t border-line pt-4">
        <Link href="/history" className={linkClass(current === "/history")}>
          履歴
        </Link>
      </section>
    </nav>
  );
}

function Item({ node, current, depth }: { node: Node; current: string; depth: number }) {
  const href = hrefOf(node.slug);
  const isActive = current === href;
  // 手動で開閉していなければ、現在地を含むフォルダだけ開く
  const [toggled, setOpen] = useState<boolean | null>(null);
  const open = toggled ?? (isActive || current.startsWith(href + "/"));
  const pad = { paddingLeft: `${0.5 + depth * 1}rem` };
  const base = `block truncate rounded-md py-1.5 pr-2 ${
    isActive ? "bg-accent-soft font-bold text-accent" : "text-fg-2 hover:bg-hover hover:text-fg"
  }`;

  if (!node.isDir) {
    return (
      <li>
        <Link href={href} className={base} style={{ paddingLeft: `${1.75 + depth * 1}rem` }}>
          {node.title}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <div className={`flex items-center rounded-md ${isActive ? "bg-accent-soft" : "hover:bg-hover"}`} style={pad}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-5 shrink-0 place-items-center text-muted hover:text-fg"
          aria-label={open ? "閉じる" : "開く"}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open ? "rotate-90" : ""}`}>
            <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <Link href={href} className={`flex-1 truncate py-1.5 pl-1 pr-2 ${isActive ? "font-bold text-accent" : "text-fg"}`}>
          {node.title}
        </Link>
      </div>
      {open && (
        <ul className="space-y-px">
          {node.children.map((c) => (
            <Item key={c.slug.join("/")} node={c} current={current} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}
