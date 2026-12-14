"use server";

import fs from "node:fs";
import matter from "gray-matter";
import { revalidatePath } from "next/cache";
import { goalFile, listGoalSlugs, readGoalFile } from "@/lib/goals";

/** ゴールの項目のチェック状態をファイルに書き込む */
export async function setGoalItemDone(slug: string, index: number, done: boolean) {
  // ローカル用だが、念のため存在するゴールと範囲内の項目だけ受け付ける
  if (!listGoalSlugs().includes(slug)) throw new Error("goal not found");
  const { data, content } = readGoalFile(slug);
  const items = data.items as { done?: boolean }[] | undefined;
  if (!Array.isArray(items) || !Number.isInteger(index) || !items[index]) {
    throw new Error("item not found");
  }
  items[index].done = Boolean(done);
  // YAMLの日付は Date になるので、書き戻すときに YYYY-MM-DD に戻す
  for (const [k, v] of Object.entries(data)) {
    if (v instanceof Date) data[k] = v.toISOString().slice(0, 10);
  }
  fs.writeFileSync(goalFile(slug), matter.stringify(content, data));
  revalidatePath("/", "layout");
}
