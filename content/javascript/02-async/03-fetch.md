---
title: fetch
description: APIにリクエストを送って、データを受け取る関数。
tags: [javascript, 非同期]
created: 2026-12-16
updated: 2026-12-26
related:
  - web/02-http/03-method
  - web/02-http/06-header
  - web/02-http/04-status-code
  - javascript/02-async/02-async-await
  - javascript/02-async/01-promise
  - javascript/01-values-functions/05-json
---

## ポイント

- 取得（GET）は `fetch(URL)` だけ
- 送信（POST）は `method` と `body` を指定
- 結果は `await res.json()` でオブジェクトにする

## コード例

```ts
// 取得
const res = await fetch("/api/users");
const users = await res.json();

// 送信
await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email }),
});
```

## 注意

> ⚠️ 404 や 500 でもエラーにならない。`res.ok` で成功したか確認する。
