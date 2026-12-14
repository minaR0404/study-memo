---
title: Server / Client Components
description: サーバーで描画するか、ブラウザで動かすか。
tags: [nextjs]
created: 2026-12-14
updated: 2026-12-14
---

## ポイント

- **デフォルトはServer Component**（サーバーで描画、データ取得が得意）
- `useState` やクリック処理が必要なら、ファイル先頭に `"use client"`
- Clientにするのは**必要な部品だけ**にする

## コード例

```tsx
// Server Component：直接データを取れる
export default async function Page() {
  const posts = await getPosts();
  return <LikeButton />;
}
```

```tsx
"use client";
export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>♥</button>;
}
```

## 注意

> ⚠️ Server Componentでは `useState` / `useEffect` は使えない。
