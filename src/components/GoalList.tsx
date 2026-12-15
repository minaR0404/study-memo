import Link from "next/link";
import type { Goal } from "@/lib/goals";

export function GoalList({ goals }: { goals: Goal[] }) {
  if (goals.length === 0) return <p className="text-sm text-muted">ゴールはまだありません</p>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {goals.map((g) => (
        <li key={g.slug}>
          <Link href={`/goals/${g.slug}`} className="group flex items-center gap-3 px-1 py-4 hover:bg-hover">
            <span className="min-w-0 flex-1">
              <span className="block font-bold group-hover:text-accent">{g.title}</span>
              {g.description && <span className="mt-1 block text-sm text-fg-2">{g.description}</span>}
            </span>
            <span className="shrink-0 text-sm text-muted">{g.items.length} 項目</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
