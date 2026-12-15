import Link from "next/link";
import type { GoalItem } from "@/lib/goals";

/** ゴールページの項目一覧 */
export function GoalItemList({ items }: { items: GoalItem[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <li key={item.slug}>
          <Link href={item.href} className="group flex items-start gap-4 px-1 py-4 hover:bg-hover">
            <span className="w-5 shrink-0 pt-px text-sm text-muted tabular-nums">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold group-hover:text-accent">{item.title}</span>
              {item.scene && <span className="mt-1 block text-sm text-fg-2">{item.scene}</span>}
            </span>
            <span className="shrink-0 text-muted group-hover:text-accent">→</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
