import { Suspense } from "react";
import { getTree } from "@/lib/content";
import { ColumnView } from "@/components/ColumnView";

export default function Home() {
  return (
    <Suspense>
      <ColumnView tree={getTree()} />
    </Suspense>
  );
}
