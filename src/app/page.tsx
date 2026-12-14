import { getTree } from "@/lib/content";
import { FolderList } from "@/components/FolderList";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 lg:px-10">
      <FolderList nodes={getTree()} />
    </div>
  );
}
