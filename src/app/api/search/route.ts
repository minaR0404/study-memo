import { getSearchIndex } from "@/lib/content";

export async function GET() {
  return Response.json(getSearchIndex());
}
