---
title: ヘッダー
description: リクエストやレスポンスに付ける追加情報。データの種類や認証情報など。
tags: [web, http]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/01-flow/04-request-response
  - javascript/02-async/03-fetch
  - javascript/01-basics/05-json
  - web/03-auth/01-cookie
  - web/03-auth/03-token
---

## ポイント

| ヘッダー | 意味 |
| --- | --- |
| Content-Type | ボディの種類（`application/json` など） |
| Authorization | 認証情報（トークン） |
| Cookie / Set-Cookie | Cookie を送る / 保存させる |

## コード例

```ts
await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Hanako" }),
});
```

## 注意

> ⚠️ JSON を送るときに Content-Type を忘れると、サーバーが中身を読めないことがある。
