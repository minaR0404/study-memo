import { getSearchIndex, toPlain, type SearchEntry } from "@/lib/content";
import { getGoals } from "@/lib/goals";

export async function GET() {
  // ノートに加えて、ゴールとゴールの項目も検索対象にする
  const goals: SearchEntry[] = getGoals().flatMap((g) => [
    {
      href: `/goals/${g.slug}`,
      title: g.title,
      trail: ["ゴール"],
      kind: "goal" as const,
      created: g.created,
      text: [g.description ?? "", toPlain(g.body)].join(" "),
    },
    ...g.items.map((it) => ({
      href: it.href,
      title: it.title,
      trail: ["ゴール", g.title],
      kind: "goal-item" as const,
      text: [it.scene ?? "", ...it.check.map((c) => `${c.q} ${c.a ?? ""}`), toPlain(it.body)].join(" "),
    })),
  ]);
  return Response.json([...getSearchIndex(), ...goals]);
}
