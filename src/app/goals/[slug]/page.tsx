import Link from "next/link";
import { notFound } from "next/navigation";
import { getGoal, listGoalSlugs } from "@/lib/goals";
import { GoalChecklist } from "@/components/GoalChecklist";
import { Markdown } from "@/components/Markdown";

export const instant = false;

export function generateStaticParams() {
  return listGoalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/goals/[slug]">) {
  const { slug } = await props.params;
  return { title: getGoal(slug)?.title ?? "Not Found" };
}

export default async function GoalPage(props: PageProps<"/goals/[slug]">) {
  const { slug } = await props.params;
  const goal = getGoal(slug);
  if (!goal) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 lg:px-10">
      <nav className="mb-4 flex gap-1 text-sm text-muted">
        <Link href="/goals" className="hover:text-fg">
          ゴール
        </Link>
      </nav>
      <h1 className="text-2xl font-bold lg:text-3xl">{goal.title}</h1>
      {goal.description && <p className="mt-2 text-fg-2">{goal.description}</p>}
      {goal.body.trim() && (
        <div className="mt-6 rounded-lg border border-line p-5 [&_.prose>h2:first-child]:mt-0">
          <Markdown>{goal.body}</Markdown>
        </div>
      )}
      <div className="mt-8">
        <GoalChecklist slug={goal.slug} items={goal.items} />
      </div>
    </div>
  );
}
