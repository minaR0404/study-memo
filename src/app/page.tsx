import { getTree } from "@/lib/content";
import { getGoals } from "@/lib/goals";
import { FolderList } from "@/components/FolderList";
import { GoalList } from "@/components/GoalList";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-5 py-10 lg:px-10">
      <section>
        <h2 className="mb-3 text-sm font-medium text-muted">ゴール</h2>
        <GoalList goals={getGoals()} />
      </section>
      <section>
        <h2 className="mb-3 text-sm font-medium text-muted">ノート</h2>
        <FolderList nodes={getTree()} />
      </section>
    </div>
  );
}
