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
  goal: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8" cy="8" r="6" />
      <circle cx="8" cy="8" r="3" />
      <circle cx="8" cy="8" r="0.6" fill="currentColor" />
    </svg>
  ),
  note: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 4c-1.5-1.2-3.5-1.5-5.5-1.2v9.6c2-.3 4 0 5.5 1.2 1.5-1.2 3.5-1.5 5.5-1.2V2.8C11.5 2.5 9.5 2.8 8 4z" />
      <path d="M8 4v9.6" />
    </svg>
  ),
  history: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.8V8l2.2 1.4" />
    </svg>
  ),
};

const rowClass = (active: boolean) =>
  `flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left ${
    active ? "bg-accent-soft font-bold text-accent" : "text-fg hover:bg-hover"
  }`;

/** アイコン付きの見出し。クリックで中身を開閉する */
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
      <button type="button" onClick={() => setToggled(!open)} className={rowClass(false)}>
        <span className="text-fg-2">{icon}</span>
        <span className="flex-1 font-medium">{label}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" className={`text-muted transition-transform ${open ? "rotate-90" : ""}`}>
          <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      {open && <ul className="mt-0.5 mb-2 space-y-px pl-5">{children}</ul>}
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
  const inNotes = current !== "/" && !inGoals && current !== "/history";

  return (
    <nav className="text-sm">
      <ul className="space-y-1">
        <Section icon={icons.goal} label="ゴール" defaultOpen={inGoals}>
          {goals.map((g) => {
            const href = `/goals/${g.slug}`;
            const active = current === href || current.startsWith(href + "/");
            return (
              <li key={g.slug}>
                <Link
                  href={href}
                  className={`block truncate rounded-md px-2 py-1.5 ${
                    active ? "bg-accent-soft font-bold text-accent" : "text-fg-2 hover:bg-hover hover:text-fg"
                  }`}
                >
                  {g.title}
                </Link>
              </li>
            );
          })}
        </Section>

        <Section icon={icons.note} label="ノート" defaultOpen={inNotes}>
          {tree.map((n) => (
            <Item key={n.slug.join("/")} node={n} current={current} depth={0} />
          ))}
        </Section>

        <li>
          <Link href="/history" className={rowClass(current === "/history")}>
            <span className={current === "/history" ? "" : "text-fg-2"}>{icons.history}</span>
            <span className="font-medium">履歴</span>
          </Link>
        </li>
      </ul>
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
