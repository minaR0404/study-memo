import Link from "next/link";
import { progress, type Goal } from "@/lib/goals";
import { ProgressBar } from "./GoalChecklist";

export function GoalList({ goals }: { goals: Goal[] }) {
  if (goals.length === 0) return <p className="text-sm text-muted">ゴールはまだありません</p>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {goals.map((g) => {
        const { done, total } = progress(g);
        return (
          <li key={g.slug}>
            <Link href={`/goals/${g.slug}`} className="block px-2 py-4 hover:bg-hover">
              <span className="block font-medium">{g.title}</span>
              <span className="mt-2 block">
                <ProgressBar done={done} total={total} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
