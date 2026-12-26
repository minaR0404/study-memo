---
title: layout.tsx
description: 配下のページで共通の枠（ヘッダーなど）を作る。
tags: [nextjs]
created: 2026-12-16
updated: 2026-12-26
related:
  - nextjs/02-pages-urls/01-project-structure
  - react/01-component-jsx/05-props
---

## ポイント

- `layout.tsx` は同じフォルダ以下の全ページを包む
- `children` の位置に各ページの中身が入る
- ページを移動しても layout は作り直されない（状態が残る）

## コード例

```tsx
// app/users/layout.tsx → /users 以下すべてに適用
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h1>ユーザー管理</h1>
      {children}
    </div>
  );
}
```

## 注意

> ⚠️ `app/layout.tsx`（ルート）は必須。`<html>` と `<body>` はここに書く。
