import Link from "next/link";
import type { GoalItem } from "@/lib/goals";

/** ゴールページの項目一覧。番号付きのステップを縦線でつなぐ */
export function GoalItemList({ items }: { items: GoalItem[] }) {
  return (
    <ol>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={item.slug} className="relative">
            {/* ステップ同士をつなぐ縦線 */}
            {!last && <span className="absolute top-12 bottom-0 left-[1.6875rem] w-px bg-line" aria-hidden />}
            <Link href={item.href} className="group flex items-start gap-4 rounded-lg p-3 hover:bg-hover">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-bg text-xs font-medium text-fg-2 tabular-nums transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 pt-0.5">
                <span className="flex items-center gap-1.5 font-bold transition-colors group-hover:text-accent">
                  {item.title}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  >
                    <path d="M4.5 2.5L8 6l-3.5 3.5" />
                  </svg>
                </span>
                {item.scene && <span className="mt-1 block text-sm leading-relaxed text-fg-2">{item.scene}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
