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

export function Sidebar({ tree, pathname }: { tree: Node[]; pathname: string }) {
  const current = decode(pathname);
  return (
    <nav className="text-sm">
      <ul className="space-y-px">
        {tree.map((n) => (
          <Item key={n.slug.join("/")} node={n} current={current} depth={0} />
        ))}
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
    isActive ? "bg-hover font-medium text-fg" : "text-fg-2 hover:bg-hover hover:text-fg"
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
      <div className={`flex items-center rounded-md ${isActive ? "bg-hover" : "hover:bg-hover"}`} style={pad}>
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
        <Link href={href} className={`flex-1 truncate py-1.5 pl-1 pr-2 ${isActive ? "font-medium text-fg" : "text-fg"}`}>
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
