---
title: ルーティング
description: フォルダを作るとページが増える。[id] で動的なURL。
tags: [nextjs]
created: 2026-12-14
updated: 2026-12-26
related:
  - nextjs/pages-urls/project-structure
  - javascript/async/async-await
  - javascript/values-functions/destructuring
---

## ポイント

- フォルダ名 = URLの一部
- `[id]` で動的な部分を受け取る
- ページ移動は `<Link href="...">`

## コード例

```tsx
// app/posts/[id]/page.tsx → /posts/123
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <p>記事 {id}</p>;
}
```

## 注意

> ⚠️ `<a>` ではなく `<Link>` を使う（画面全体を再読み込みしない）。
