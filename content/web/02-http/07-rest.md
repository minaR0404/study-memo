---
title: REST
fullName: Representational State Transfer
description: URL を「もの」、メソッドを「操作」として API を設計する考え方。
tags: [web, http, api]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/02-http/02-method
  - web/01-network/01-url
  - web/02-http/03-status-code
  - javascript/02-async/03-fetch
---

## ポイント

- URL は**名詞**（`/users`）、操作は**メソッド**で表す

| やりたいこと | リクエスト |
| --- | --- |
| 一覧を取る | `GET /users` |
| 1件を取る | `GET /users/123` |
| 登録する | `POST /users` |
| 一部を更新する | `PATCH /users/123` |
| 削除する | `DELETE /users/123` |

## コード例

```ts
await fetch("/api/users/123", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Hanako" }),
});
```

## 注意

> ⚠️ `/getUsers` や `/deleteUser` のように、URL に動詞を入れない。
