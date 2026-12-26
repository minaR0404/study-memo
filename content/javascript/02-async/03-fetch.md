---
title: fetch
description: APIにリクエストを送って、データを受け取る関数。
tags: [javascript, 非同期]
created: 2026-12-16
updated: 2026-12-26
related:
  - web/http/method
  - web/http/header
  - web/http/status-code
  - javascript/async/async-await
  - javascript/async/promise
  - javascript/values-functions/json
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
