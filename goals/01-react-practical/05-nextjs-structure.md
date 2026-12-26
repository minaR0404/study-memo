---
title: Next.jsの基本構成
scene: 一覧・詳細・登録のページを、どこにファイルを置けば作れるか分かる。
check:
  - q: /users/123 を表示するのはどのファイル？
    a: app/users/[id]/page.tsx。[id] に 123 が入る。
  - q: page.tsx と layout.tsx の違いは？
    a: page.tsx はそのURLの中身。layout.tsx は配下のページ共通の枠（ヘッダーなど）。
  - q: '"use client" はいつ付ける？'
    a: useState やクリック処理など、ブラウザで動く機能を使うコンポーネントだけ。
notes:
  - nextjs/02-pages-urls/01-project-structure
  - nextjs/02-pages-urls/02-routing
  - nextjs/02-pages-urls/03-layout
  - nextjs/03-server-client/01-server-client-components
---

## 案件ではこう使う

```text
app/
  layout.tsx            ← 全ページ共通（ヘッダーなど）
  users/
    page.tsx            ← /users      一覧
    new/
      page.tsx          ← /users/new  登録フォーム（"use client"）
    [id]/
      page.tsx          ← /users/123  詳細
```
