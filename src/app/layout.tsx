import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import { getTree } from "@/lib/content";
import { getGoals } from "@/lib/goals";
import { Shell } from "@/components/Shell";
import "./globals.css";

const body = Zen_Kaku_Gothic_New({
  variable: "--nf-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "dig.", template: "%s | dig." },
  description: "自分だけの技術学習マップ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const tree = getTree();
  const goals = getGoals().map((g) => ({
    slug: ["goals", g.slug],
    title: g.title,
    isDir: true,
    children: g.items.map((i) => ({
      slug: ["goals", g.slug, i.slug],
      title: i.title,
      isDir: false,
      children: [],
    })),
  }));
  return (
    <html lang="ja" className={`${body.variable} antialiased`}>
      <body className="min-h-dvh">
        <Shell tree={tree} goals={goals}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
