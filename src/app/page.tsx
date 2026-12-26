import { getTree } from "@/lib/content";
import { ChapterList } from "@/components/FolderList";

export default function Home() {
  return (
    <div className="mx-auto max-w-[61rem] px-5 py-8 lg:px-12 lg:py-10">
      <h1 className="text-2xl font-bold tracking-tight lg:text-[2rem]">ノート</h1>
      <div className="mt-6">
        <ChapterList nodes={getTree()} />
      </div>
    </div>
  );
}
