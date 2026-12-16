import type { Metadata } from "next";
import { getGoals } from "@/lib/goals";
import { GoalList } from "@/components/GoalList";

export const metadata: Metadata = { title: "ゴール" };

export default function GoalsPage() {
  return (
    <div className="mx-auto max-w-[56rem] px-5 py-8 lg:px-12 lg:py-10">
      <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">ゴール</h1>
      <div className="mt-6">
        <GoalList goals={getGoals()} />
      </div>
    </div>
  );
}
