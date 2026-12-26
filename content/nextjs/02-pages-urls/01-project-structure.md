---
title: フォルダ構成
description: "app/ の中のフォルダがそのままURLになる。"
tags: [nextjs]
created: 2026-12-14
updated: 2026-12-26
related:
  - nextjs/02-pages-urls/02-routing
  - nextjs/02-pages-urls/03-layout
---

## ポイント

- `app/` 配下が画面（App Router）
- `page.tsx` がそのURLのページ、`layout.tsx` が共通の枠
- `public/` は画像などの置き場

## コード例

```
app/
  layout.tsx      ← 全ページ共通の枠
  page.tsx        ← /
  about/
    page.tsx      ← /about
public/
  logo.png        ← /logo.png
```

## 注意

> ⚠️ 古い案件では `pages/` を使う **Pages Router** もある。書き方が違う。
