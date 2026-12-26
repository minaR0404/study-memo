---
title: DOM
fullName: Document Object Model
description: HTML をブラウザが読み込んで作る、要素のツリー。JS から操作できる。
tags: [web, browser]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/05-rendering/02-css
  - web/05-rendering/03-browser-paint
  - react/01-component-jsx/02-jsx
  - react/02-state-render/04-re-render
---

## ポイント

- HTML はただの文字列。ブラウザが**ツリー状のデータ**に変えたものが DOM
- JS で DOM を書き換えると、**画面も変わる**
- React では自分で触らない。state を変えると、React が DOM を更新する

## コード例

```js
const title = document.querySelector("h1"); // 要素を探す
title.textContent = "こんにちは"; // 書き換えると画面も変わる
```

## 注意

> ⚠️ 開発者ツールの Elements に出るのは**今の DOM**。サーバーから届いた HTML は「ページのソースを表示」で見る。
