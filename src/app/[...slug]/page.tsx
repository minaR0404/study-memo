import Link from "next/link";
import { notFound } from "next/navigation";
import { flattenAll, getDoc, getTrail, getTree, href } from "@/lib/content";
import { Markdown } from "@/components/Markdown";
import { NoteLinks } from "@/components/NoteLinks";
import { ChapterList } from "@/components/FolderList";

// 全ページは generateStaticParams で事前生成されるため、instant検証は不要
export const instant = false;

export function generateStaticParams() {
  return flattenAll(getTree()).map((n) => ({ slug: n.slug }));
}

function decodeSlug(slug: string[]) {
  return slug.map((s) => decodeURIComponent(s));
}

export async function generateMetadata(props: PageProps<"/[...slug]">) {
  const { slug } = await props.params;
  const doc = getDoc(getTree(), decodeSlug(slug));
  return { title: doc?.node.title ?? "Not Found" };
}

export default async function Page(props: PageProps<"/[...slug]">) {
  const { slug: raw } = await props.params;
  const slug = decodeSlug(raw);
  const tree = getTree();
  const doc = getDoc(tree, slug);
  if (!doc) notFound();

  const { node } = doc;
  const trail = getTrail(tree, slug).slice(0, -1);

  return (
    <div className="grid grid-cols-[minmax(0,55rem)] justify-center gap-12 px-5 py-8 lg:px-12 lg:py-10 xl:grid-cols-[1fr_minmax(0,55rem)_1fr]">
      <article className="min-w-0 xl:col-start-2">
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted">
          <Link href="/" className="hover:text-fg">
            Home
          </Link>
          {trail.map((t) => (
            <span key={href(t.slug)} className="flex items-center gap-1">
              <span>/</span>
              <Link href={href(t.slug)} className="hover:text-fg">
                {t.title}
              </Link>
            </span>
          ))}
        </nav>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">{node.title}</h1>
          {doc.fullName && (
            <span lang="en" className="text-sm text-muted">
              {doc.fullName}
            </span>
          )}
        </div>
        {node.description && <p className="mt-2 text-fg-2">{node.description}</p>}

        {node.isDir ? (
          <div className="mt-6">
            {doc.body.trim() && (
              <div className="mb-6">
                <Markdown>{doc.body}</Markdown>
              </div>
            )}
            <ChapterList nodes={node.children} />
          </div>
        ) : (
          <>
            <hr className="mt-8 border-line" />
            <div className="mt-8">
              <Markdown>{doc.body}</Markdown>
            </div>
            <NoteLinks links={doc.related} />
            {doc.updated && (
              <p className="mt-14 border-t border-line pt-4 text-xs text-muted">更新: {doc.updated}</p>
            )}
          </>
        )}
      </article>

      {!node.isDir && doc.headings.length > 1 && (
        <aside className="hidden w-52 xl:block">
          <ul className="sticky top-10 space-y-1.5 border-l border-line text-[13px]">
            {doc.headings.map((h) => (
              <li key={h.id} style={{ paddingLeft: h.depth === 3 ? "1.5rem" : "0.75rem" }}>
                <a href={`#${h.id}`} className="block leading-snug text-muted hover:text-fg">
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
