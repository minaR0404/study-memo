import Link from "next/link";
import { href, type Node } from "@/lib/content";

export function FolderList({ nodes }: { nodes: Node[] }) {
  if (nodes.length === 0) {
    return <p className="text-sm text-muted">まだページがありません</p>;
  }
  return (
    <ul className="divide-y divide-line border-y border-line">
      {nodes.map((n) => (
        <li key={href(n.slug)}>
          <Link href={href(n.slug)} className="flex items-center gap-3 px-2 py-3 hover:bg-hover">
            {n.isDir ? <FolderIcon /> : <PageIcon />}
            <span className="flex-1 truncate">{n.title}</span>
            {n.isDir && <span className="text-xs text-muted">{n.children.length}</span>}
            <svg width="12" height="12" viewBox="0 0 10 10" className="text-muted">
              <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FolderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="shrink-0 text-muted">
      <path d="M1.5 4.5v8a1 1 0 001 1h11a1 1 0 001-1v-6a1 1 0 00-1-1H8L6.5 3.5h-4a1 1 0 00-1 1z" />
    </svg>
  );
}

function PageIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="shrink-0 text-muted">
      <path d="M3.5 1.5h6l3 3v10h-9z" />
      <path d="M9.5 1.5v3h3" />
    </svg>
  );
}
