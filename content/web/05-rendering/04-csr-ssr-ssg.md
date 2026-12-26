---
title: CSR / SSR / SSG
fullName: Client-Side Rendering / Server-Side Rendering / Static Site Generation
description: HTML をいつ、どこで作るかの違い。
tags: [web, rendering]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/05-rendering/05-hydration
  - web/05-rendering/03-browser-paint
  - nextjs/03-server-client/01-server-client-components
---

## ポイント

| 方式 | HTML を作る場所とタイミング | 特徴 | 向いている画面 |
| --- | --- | --- | --- |
| **CSR** | ブラウザで、表示するとき | 操作は軽快、最初の表示は遅め | 管理画面 |
| **SSR** | サーバーで、アクセスのたび | 常に最新、サーバーの負担は増える | 商品ページ、ニュース |
| **SSG** | サーバーで、ビルドのとき | 一番速い、更新には作り直しが必要 | ブログ、ヘルプ |

- C = Client、S = Server、SG = Static Generation（作り置き）
- Next.js では、ページや部品ごとに組み合わせられる

## コード例

```html
<!-- CSR：最初は空。JS が後から中身を作る -->
<div id="root"></div>

<!-- SSR / SSG：最初から中身が入っている -->
<div id="root"><h1>ユーザー一覧</h1></div>
```

## 注意

> ⚠️ `"use client"` を付けても CSR だけになるわけではない。最初の HTML はサーバーでも作られる。
