"use client";

import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { setGoalItemDone } from "@/app/goals/actions";
import type { GoalItem } from "@/lib/goals";

export function GoalChecklist({ slug, items }: { slug: string; items: GoalItem[] }) {
  const [, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(
    items,
    (state, { index, done }: { index: number; done: boolean }) =>
      state.map((it, i) => (i === index ? { ...it, done } : it)),
  );

  const toggle = (index: number) => {
    const done = !optimistic[index].done;
    startTransition(async () => {
      setOptimistic({ index, done });
      await setGoalItemDone(slug, index, done);
    });
  };

  const doneCount = optimistic.filter((i) => i.done).length;

  return (
    <>
      <ProgressBar done={doneCount} total={optimistic.length} />
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {optimistic.map((item, i) => (
          <li key={i} className="flex gap-3 px-2 py-4">
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-label={item.done ? "未完了に戻す" : "完了にする"}
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded border transition-colors ${
                item.done ? "border-fg bg-fg text-bg" : "border-line hover:border-fg-2"
              }`}
            >
              {item.done && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2.5 6.5l2.5 2.5 4.5-6" />
                </svg>
              )}
            </button>
            <div className="min-w-0 flex-1">
              <p className={item.done ? "text-muted line-through" : "font-medium"}>{item.title}</p>
              {item.scene && <p className="mt-1 text-sm text-fg-2">{item.scene}</p>}
              {item.check.length > 0 && (
                <details className="group mt-2 text-sm">
                  <summary className="cursor-pointer list-none text-muted hover:text-fg">
                    <span className="inline-block transition-transform group-open:rotate-90">▸</span> 説明できる？（
                    {item.check.length}問）
                  </summary>
                  <ul className="mt-1.5 list-disc space-y-1 pl-6 text-fg-2">
                    {item.check.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </details>
              )}
              {item.notes.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {item.notes.map((n) =>
                    n.exists ? (
                      <Link
                        key={n.href}
                        href={n.href}
                        className="rounded border border-line px-2 py-0.5 text-xs text-fg-2 hover:bg-hover hover:text-fg"
                      >
                        {n.title}
                      </Link>
                    ) : (
                      <span key={n.href} className="rounded border border-dashed border-line px-2 py-0.5 text-xs text-muted">
                        {n.title}（未作成）
                      </span>
                    ),
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-hover">
        <div className="h-full rounded-full bg-fg transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <span className="shrink-0 font-mono text-xs text-muted">
        {done} / {total}
      </span>
    </div>
  );
}
