"use server";

import fs from "node:fs";
import matter from "gray-matter";
import { revalidatePath } from "next/cache";
import { itemFile, listGoalSlugs, listItemSlugs, readMd } from "@/lib/goals";

/** ゴール項目のチェック状態をファイルに書き込む */
export async function setGoalItemDone(goal: string, item: string, done: boolean) {
  // ローカル用だが、念のため実在するゴール・項目だけ受け付ける
  if (!listGoalSlugs().includes(goal) || !listItemSlugs(goal).includes(item)) {
    throw new Error("item not found");
  }
  const file = itemFile(goal, item);
  const { data, content } = readMd(file);
  data.done = Boolean(done);
  // YAMLの日付は Date になるので、書き戻すときに YYYY-MM-DD に戻す
  for (const [k, v] of Object.entries(data)) {
    if (v instanceof Date) data[k] = v.toISOString().slice(0, 10);
  }
  fs.writeFileSync(file, matter.stringify(content, data));
  revalidatePath("/", "layout");
}
