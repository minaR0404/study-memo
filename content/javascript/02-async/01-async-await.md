---
title: async / await
description: 時間のかかる処理（通信など）を、上から順に読める形で書く。
tags: [javascript, 非同期]
created: 2026-12-14
updated: 2026-12-16
related:
  - javascript/02-async/02-promise
  - javascript/02-async/03-fetch
---

## ポイント

- `fetch` などは結果を **Promise**（あとで届く値）で返す
- `await` を付けると、結果が届くまで待てる
- `await` は `async` 関数の中でだけ使える

## コード例

```ts
async function getUsers() {
  const res = await fetch("/api/users");
  const data = await res.json();
  return data;
}
```

## 注意

> ⚠️ エラーは `try / catch` で受け取る。
