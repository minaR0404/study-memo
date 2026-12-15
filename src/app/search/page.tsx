import { Suspense } from "react";
import { SearchView } from "@/components/Search";

export const metadata = { title: "検索" };

export default function SearchPage() {
  return (
    <Suspense>
      <SearchView />
    </Suspense>
  );
}
