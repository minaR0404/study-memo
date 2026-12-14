import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { getTree } from "@/lib/content";
import { Shell } from "@/components/Shell";
import "./globals.css";

const body = Noto_Sans_JP({
  variable: "--nf-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Study Map", template: "%s | Study Map" },
  description: "自分だけの技術学習マップ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const tree = getTree();
  return (
    <html lang="ja" className={`${body.variable} antialiased`}>
      <body className="min-h-dvh">
        <Shell tree={tree}>{children}</Shell>
      </body>
    </html>
  );
}
