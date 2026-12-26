---
title: ステータスコード
description: レスポンスの結果を表す3桁の数字。
tags: [web, http]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/http/error-status
  - web/http/request-response
  - javascript/async/fetch
  - web/auth/authorization
---

## ポイント

| 番台 | 意味 | よく見るもの |
| --- | --- | --- |
| 2xx | 成功 | 200 OK / 201 Created |
| 3xx | 別の場所へ | 301 / 302 リダイレクト |
| 4xx | **送った側**の間違い | 400 / 401 未ログイン / 403 権限なし / 404 ない |
| 5xx | **サーバー側**のエラー | 500 / 503 |

## コード例

```ts
const res = await fetch("/api/users");
if (!res.ok) throw new Error(`失敗: ${res.status}`); // ok は 200〜299 のとき true
```

## 注意

> ⚠️ 4xx か 5xx かで、直すのがフロントかサーバーかの見当がつく。
