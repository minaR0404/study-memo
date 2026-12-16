import Link from "next/link";
import { notFound } from "next/navigation";
import { getGoal, listGoalSlugs, listItemSlugs } from "@/lib/goals";
import { Markdown } from "@/components/Markdown";

export const instant = false;

export function generateStaticParams() {
  return listGoalSlugs().flatMap((slug) =>
    listItemSlugs(slug).map((item) => ({ slug, item })),
  );
}

function load(slug: string, itemSlug: string) {
  const goal = getGoal(slug);
  const index = goal?.items.findIndex((i) => i.slug === itemSlug) ?? -1;
  if (!goal || index < 0) return null;
  return { goal, index, item: goal.items[index] };
}

export async function generateMetadata(
  props: PageProps<"/goals/[slug]/[item]">,
) {
  const { slug, item } = await props.params;
  return { title: load(slug, item)?.item.title ?? "Not Found" };
}

export default async function GoalItemPage(
  props: PageProps<"/goals/[slug]/[item]">,
) {
  const { slug, item: itemSlug } = await props.params;
  const found = load(slug, itemSlug);
  if (!found) notFound();
  const { goal, index, item } = found;
  const prev = goal.items[index - 1];
  const next = goal.items[index + 1];

  return (
    <div className="grid grid-cols-[minmax(0,55rem)] justify-center gap-12 px-5 py-8 lg:px-12 lg:py-10 xl:grid-cols-[1fr_minmax(0,55rem)_1fr]">
      <div className="min-w-0 xl:col-start-2">
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted">
          <Link href="/goals" className="hover:text-fg">
            ゴール
          </Link>
          <span>/</span>
          <Link href={`/goals/${goal.slug}`} className="hover:text-fg">
            {goal.title}
          </Link>
        </nav>

        <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">
          {item.title}
        </h1>
        {item.scene && <p className="mt-2 text-fg-2">{item.scene}</p>}

        {item.body.trim() && (
          <div className="mt-8">
            <Markdown>{item.body}</Markdown>
          </div>
        )}

        {item.check.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold">説明できる？</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {item.check.map((c) => (
                <li key={c.q}>
                  {c.a ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-md px-2 py-3 hover:bg-hover [&::-webkit-details-marker]:hidden">
                        {/* 1行目の高さに合わせて中央に置く */}
                        <span className="flex h-6 shrink-0 items-center text-muted group-open:text-accent">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            className="transition-transform group-open:rotate-90"
                            aria-hidden
                          >
                            <path d="M5 3l4 4-4 4" />
                          </svg>
                        </span>
                        <span className="leading-6 group-open:font-medium">
                          {c.q}
                        </span>
                      </summary>
                      <p className="mb-3 ml-[2.125rem] border-l-2 border-accent-soft pl-3 text-sm leading-relaxed text-fg-2">
                        {c.a}
                      </p>
                    </details>
                  ) : (
                    <p className="px-2 py-3 leading-6">{c.q}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {item.notes.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold">分からなければ</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.notes.map((n) =>
                n.exists ? (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="block rounded-md border border-line px-3 py-1.5 text-sm hover:bg-hover"
                    >
                      {n.title}
                    </Link>
                  </li>
                ) : (
                  <li
                    key={n.href}
                    className="rounded-md border border-dashed border-line px-3 py-1.5 text-sm text-muted"
                  >
                    {n.title}（未作成）
                  </li>
                ),
              )}
            </ul>
          </section>
        )}

        <nav className="mt-14 grid gap-3 border-t border-line pt-6 text-sm sm:grid-cols-2">
          {prev ? (
            <Link
              href={prev.href}
              className="rounded-md border border-line p-3 hover:bg-hover"
            >
              <span className="block text-xs text-muted">← 前の項目</span>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={next.href}
              className="rounded-md border border-line p-3 text-right hover:bg-hover sm:col-start-2"
            >
              <span className="block text-xs text-muted">次の項目 →</span>
              {next.title}
            </Link>
          )}
        </nav>
      </div>

      {/* 右の余白: このゴールの項目一覧（現在地を強調） */}
      <aside className="hidden w-60 xl:block">
        <div className="sticky top-10">
          <Link
            href={`/goals/${goal.slug}`}
            className="block text-xs font-medium text-muted hover:text-fg"
          >
            {goal.title}
          </Link>
          <ol className="mt-3 space-y-0.5">
            {goal.items.map((it, i) => {
              const on = i === index;
              return (
                <li key={it.slug}>
                  <Link
                    href={it.href}
                    className={`flex items-start gap-2.5 rounded-md px-2 py-1.5 text-[13px] leading-snug ${
                      on
                        ? "bg-accent-soft font-medium text-accent"
                        : "text-fg-2 hover:bg-hover hover:text-fg"
                    }`}
                  >
                    <span
                      className={`grid size-[1.125rem] shrink-0 place-items-center rounded-full text-[10px] tabular-nums ${
                        on ? "bg-accent text-bg" : "border border-line"
                      }`}
                    >
                      {i + 1}
                    </span>
                    {it.title}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>
    </div>
  );
}
