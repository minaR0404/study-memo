import Link from "next/link";
import { notFound } from "next/navigation";
import { getGoal, listGoalSlugs, listItemSlugs } from "@/lib/goals";
import { ItemDoneToggle } from "@/components/GoalChecklist";
import { Markdown } from "@/components/Markdown";

export const instant = false;

export function generateStaticParams() {
  return listGoalSlugs().flatMap((slug) => listItemSlugs(slug).map((item) => ({ slug, item })));
}

function load(slug: string, itemSlug: string) {
  const goal = getGoal(slug);
  const index = goal?.items.findIndex((i) => i.slug === itemSlug) ?? -1;
  if (!goal || index < 0) return null;
  return { goal, index, item: goal.items[index] };
}

export async function generateMetadata(props: PageProps<"/goals/[slug]/[item]">) {
  const { slug, item } = await props.params;
  return { title: load(slug, item)?.item.title ?? "Not Found" };
}

export default async function GoalItemPage(props: PageProps<"/goals/[slug]/[item]">) {
  const { slug, item: itemSlug } = await props.params;
  const found = load(slug, itemSlug);
  if (!found) notFound();
  const { goal, index, item } = found;
  const prev = goal.items[index - 1];
  const next = goal.items[index + 1];

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 lg:px-10">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link href="/goals" className="hover:text-fg">
          ゴール
        </Link>
        <span>/</span>
        <Link href={`/goals/${goal.slug}`} className="hover:text-fg">
          {goal.title}
        </Link>
      </nav>

      <p className="font-mono text-xs text-muted">
        {index + 1} / {goal.items.length}
      </p>
      <h1 className="mt-1 text-2xl font-black tracking-tight lg:text-[2rem]">{item.title}</h1>
      {item.scene && <p className="mt-2 text-fg-2">{item.scene}</p>}
      <div className="mt-4">
        <ItemDoneToggle goal={goal.slug} item={{ slug: item.slug, done: item.done }} />
      </div>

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
                  <details className="group px-2 py-3">
                    <summary className="flex cursor-pointer list-none items-start gap-2">
                      <span className="mt-0.5 text-xs text-muted transition-transform group-open:rotate-90">▸</span>
                      <span>{c.q}</span>
                    </summary>
                    <p className="mt-2 ml-5 text-sm text-fg-2">{c.a}</p>
                  </details>
                ) : (
                  <p className="px-2 py-3">{c.q}</p>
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
                  <Link href={n.href} className="block rounded-md border border-line px-3 py-1.5 text-sm hover:bg-hover">
                    {n.title}
                  </Link>
                </li>
              ) : (
                <li key={n.href} className="rounded-md border border-dashed border-line px-3 py-1.5 text-sm text-muted">
                  {n.title}（未作成）
                </li>
              ),
            )}
          </ul>
        </section>
      )}

      <nav className="mt-14 grid gap-3 border-t border-line pt-6 text-sm sm:grid-cols-2">
        {prev ? (
          <Link href={prev.href} className="rounded-md border border-line p-3 hover:bg-hover">
            <span className="block text-xs text-muted">← 前の項目</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={next.href} className="rounded-md border border-line p-3 text-right hover:bg-hover sm:col-start-2">
            <span className="block text-xs text-muted">次の項目 →</span>
            {next.title}
          </Link>
        )}
      </nav>
    </div>
  );
}
