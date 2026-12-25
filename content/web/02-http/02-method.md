---
title: HTTPメソッド
description: リクエストで「何をしたいか」を表す。GET は取得、POST は作成など。
tags: [web, http]
created: 2026-12-24
updated: 2026-12-25
related:
  - web/02-http/01-request-response
  - javascript/02-async/03-fetch
  - web/02-http/07-rest
---

## ポイント

| メソッド | 意味 | 例 |
| --- | --- | --- |
| GET | 取得 | 一覧を見る |
| POST | 作成 | 新規登録 |
| PUT / PATCH | 更新（全部 / 一部） | プロフィール編集 |
| DELETE | 削除 | ユーザー削除 |

## コード例

```ts
await fetch("/api/users/1", { method: "DELETE" });
```

## 注意

> ⚠️ GET でデータを変えない。GET は何度送っても結果が変わらない前提で作る。
