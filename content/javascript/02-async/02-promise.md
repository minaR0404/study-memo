---
title: Promise
description: 「あとで届く値」を表すオブジェクト。
tags: [javascript, 非同期]
created: 2026-12-16
updated: 2026-12-16
related:
  - javascript/02-async/01-async-await
  - javascript/02-async/03-fetch
---

## ポイント

- 通信など時間のかかる処理は、結果の代わりに Promise を返す
- 中身は `await`（または `.then`）で取り出す
- 成功・失敗のどちらかで終わる

## コード例

```js
const p = fetch("/api/users"); // まだ Promise（中身は届いていない）
const res = await p; // 届くまで待って中身を取り出す

fetch("/api/users").then((res) => console.log(res)); // .then でも書ける
```

## 注意

> ⚠️ `await` を付け忘れると、値ではなく Promise がそのまま入る。
