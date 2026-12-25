---
title: レンダリング方式（CSR / SSR / SSG）
scene: 新しいページを作るとき、どこで HTML を作るかを選ぶ。
check:
  - q: CSR・SSR・SSG の違いは？
    a: HTML を作る場所とタイミング。CSR は表示時にブラウザ、SSR はアクセスごとにサーバー、SSG はビルド時。
  - q: ブログ記事のように、内容があまり変わらないページに向くのは？
    a: SSG。作り置きを返すだけなので速い。
  - q: Next.js で、ボタンなど動きのある部品はどう作る？
    a: その部品だけ Client Component にして、残りは Server Component のままにする。
notes:
  - web/05-rendering/01-csr
  - web/05-rendering/02-ssr
  - web/05-rendering/03-ssg
  - web/05-rendering/04-compare
  - nextjs/01-basics/03-server-client-components
---

## 案件ではこう使う

```text
/help         ヘルプ          → SSG（全員同じ内容で、あまり変わらない）
/users        ユーザー一覧    → SSR（開くたびに最新を出したい）
  検索欄      入力で絞り込む  → CSR（ブラウザで動く部品。"use client"）
```
