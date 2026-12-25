---
title: CSR
description: ブラウザで JS を動かして画面を作る方式（Client Side Rendering）。
tags: [web, rendering]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/05-rendering/02-ssr
  - web/05-rendering/04-compare
  - react/01-basics/07-render
  - javascript/02-async/03-fetch
---

## ポイント

- サーバーは**ほぼ空の HTML と JS** を返す
- ブラウザで JS が動き、データを fetch して画面を作る
- 画面の切り替えが速い。最初の表示は遅め

## コード例

```html
<!-- サーバーが返す HTML。中身は JS が後から作る -->
<div id="root"></div>
<script src="app.js"></script>
```

## 注意

> ⚠️ JS が動くまで中身が空なので、検索エンジンや SNS のプレビューに内容が出にくい。
