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
            <span className="min-w-0 flex-1">
              <span className="block truncate">{n.title}</span>
              {n.description && <span className="mt-0.5 block text-xs text-muted">{n.description}</span>}
            </span>
            {n.isDir && <span className="text-xs text-muted">{n.children.length}</span>}
            <svg width="12" height="12" viewBox="0 0 10 10" className="shrink-0 text-muted">
              <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** ホームとトピックのページ用: フォルダごとに見出しと説明を出し、1つ下の階層まで見渡せるようにする */
export function ChapterList({ nodes }: { nodes: Node[] }) {
  const chapters = nodes.filter((n) => n.isDir);
  const pages = nodes.filter((n) => !n.isDir);
  if (chapters.length === 0) return <FolderList nodes={pages} />;
  return (
    <div className="space-y-10">
      {chapters.map((c) => (
        <section key={href(c.slug)}>
          <h2 className="text-lg font-bold">
            <Link href={href(c.slug)} className="hover:text-accent">
              {c.title}
            </Link>
          </h2>
          {c.description && <p className="mt-1 text-sm text-fg-2">{c.description}</p>}
          <div className="mt-3">
            <FolderList nodes={c.children} />
          </div>
        </section>
      ))}
      {pages.length > 0 && <FolderList nodes={pages} />}
    </div>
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
