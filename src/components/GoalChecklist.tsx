"use client";

import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { setGoalItemDone } from "@/app/goals/actions";
import type { GoalItem } from "@/lib/goals";

/** チェック状態を楽観的に切り替えて、ファイルに保存する */
function useDoneToggle<T extends { done: boolean }>(goal: string, items: (T & { slug: string })[]) {
  const [, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useOptimistic(
    items,
    (state, { slug, done }: { slug: string; done: boolean }) =>
      state.map((it) => (it.slug === slug ? { ...it, done } : it)),
  );
  const toggle = (slug: string, done: boolean) =>
    startTransition(async () => {
      setOptimistic({ slug, done });
      await setGoalItemDone(goal, slug, done);
    });
  return [optimistic, toggle] as const;
}

function CheckBox({ done, onClick }: { done: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={done ? "未完了に戻す" : "完了にする"}
      className={`grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${
        done ? "border-accent bg-accent text-bg" : "border-line hover:border-accent"
      }`}
    >
      {done && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2.5 6.5l2.5 2.5 4.5-6" />
        </svg>
      )}
    </button>
  );
}

/** ゴールページの項目一覧 */
export function GoalChecklist({ goal, items }: { goal: string; items: GoalItem[] }) {
  const [list, toggle] = useDoneToggle(goal, items);
  // 次に取り組む項目 = 最初の未完了
  const nextSlug = list.find((i) => !i.done)?.slug;
  return (
    <>
      <ProgressBar done={list.filter((i) => i.done).length} total={list.length} />
      <ol className="mt-6 divide-y divide-line border-y border-line">
        {list.map((item) => {
          const isNext = item.slug === nextSlug;
          return (
            <li key={item.slug} className="flex items-start gap-3 px-1 py-4">
              <span className="mt-0.5">
                <CheckBox done={item.done} onClick={() => toggle(item.slug, !item.done)} />
              </span>
              <Link href={item.href} className="group min-w-0 flex-1">
                <span className={`block ${item.done ? "text-muted" : "font-bold"}`}>
                  <span
                    className={
                      isNext ? "bg-[linear-gradient(transparent_60%,var(--mark)_60%)]" : "group-hover:underline"
                    }
                  >
                    {item.title}
                  </span>
                </span>
                {isNext && item.scene && <span className="mt-1 block text-sm text-fg-2">{item.scene}</span>}
              </Link>
              <span className="mt-0.5 shrink-0 text-muted">→</span>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** 項目ページの「説明できた」チェック */
export function ItemDoneToggle({ goal, item }: { goal: string; item: { slug: string; done: boolean } }) {
  const [[current], toggle] = useDoneToggle(goal, [item]);
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm hover:bg-hover">
      <CheckBox done={current.done} onClick={() => toggle(current.slug, !current.done)} />
      {current.done ? "説明できた" : "説明できたらチェック"}
    </label>
  );
}

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-hover">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <span className="shrink-0 text-sm font-bold">
        {done} / {total}
      </span>
    </div>
  );
}
