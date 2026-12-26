---
title: ブラウザの画面描画
description: 受け取った HTML と CSS から、ブラウザが画面を組み立てる。
tags: [web, browser]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/05-rendering/01-dom
  - web/05-rendering/02-css
  - web/02-http/02-request-response
  - react/02-state-render/03-render
---

## ポイント

- HTML を読んで **DOM**（要素のツリー）を作る
- CSS を当てて、位置と大きさを計算し、画面に塗る
- JS は DOM を書き換えられる（React はこれを自動でやっている）

## コード例

```html
<!-- 上から読む。script は読み込みを止めないよう defer を付ける -->
<link rel="stylesheet" href="style.css" />
<script src="app.js" defer></script>
```

## 注意

> ⚠️ React の「レンダリング」は関数を実行して中身を作ること。ブラウザが画面に塗るのとは別の段階。
