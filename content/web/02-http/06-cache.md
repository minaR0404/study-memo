---
title: キャッシュ
description: 一度受け取ったデータを取っておき、次から使い回す仕組み。
tags: [web, http]
created: 2026-12-25
updated: 2026-12-25
related:
  - web/02-http/04-header
  - web/02-http/03-status-code
  - web/02-http/01-request-response
---

## ポイント

- 使い回すと通信が減り、表示が速くなる
- 使い回し方は、サーバーが `Cache-Control` ヘッダーで決める

| 値 | 意味 |
| --- | --- |
| `max-age=3600` | 1時間は使い回してよい |
| `no-cache` | 使う前に、変わっていないか毎回確認する |
| `no-store` | 保存しない（個人情報など） |

## コード例

```ts
return Response.json(users, {
  headers: { "Cache-Control": "no-store" },
});
```

## 注意

> ⚠️ 「直したのに画面が変わらない」はキャッシュを疑う。Ctrl+Shift+R で使わずに再読み込みできる。
