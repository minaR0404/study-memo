---
title: リクエストとレスポンス
description: ブラウザが「ください」と送り、サーバーが「どうぞ」と返す。HTTPの基本の形。
tags: [web, http]
created: 2026-12-24
updated: 2026-12-25
related:
  - web/02-http/02-method
  - web/02-http/03-status-code
  - web/02-http/04-header
  - javascript/02-async/03-fetch
  - web/02-http/05-cookie
---

## ポイント

- **リクエスト**：メソッド・URL・ヘッダー・（必要なら）ボディ
- **レスポンス**：ステータスコード・ヘッダー・ボディ（HTML や JSON）
- 1回のリクエストに、1回のレスポンス

## コード例

```bash
# リクエスト
GET /users HTTP/1.1
Host: example.com

# レスポンス
HTTP/1.1 200 OK
Content-Type: application/json

[{"id":1,"name":"Hanako"}]
```

## 注意

> ⚠️ HTTP は前回のやり取りを覚えていない。ログイン状態は Cookie などで毎回伝える。
