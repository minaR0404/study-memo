---
title: SSG
description: ビルドのときに HTML を作っておき、それを配るだけの方式（Static Site Generation）。
tags: [web, rendering]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/05-rendering/02-ssr
  - web/05-rendering/04-compare
---

## ポイント

- `npm run build` のときに全ページの HTML を作っておく
- アクセス時は作り置きを返すだけなので、**一番速い**
- ブログやドキュメントなど、内容があまり変わらないページ向き

## コード例

```bash
npm run build   # ここで HTML ができる
```

## 注意

> ⚠️ 内容を変えたら作り直しが必要。ユーザーごとに違う画面には使えない。
