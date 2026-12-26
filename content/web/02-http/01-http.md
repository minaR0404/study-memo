---
title: HTTP
fullName: Hypertext Transfer Protocol
description: ブラウザとサーバーが、HTML やデータをやりとりするための決まり。
tags: [web, http]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/02-http/02-request-response
  - web/02-http/07-cookie
  - web/01-network/04-tcp
  - web/01-network/07-https
---

## ポイント

- ブラウザが**リクエスト**を送り、サーバーが**レスポンス**を返す。サーバーから先に話しかけることはない
- ページの HTML も、画像も、API の JSON も、同じ HTTP で運ぶ
- 前回のやりとりを覚えない（**ステートレス**）。続きが必要なときは Cookie などを使う

## コード例

```bash
# > が送ったリクエスト、< が返ってきたレスポンス
curl -v http://example.com
# > GET / HTTP/1.1
# > Host: example.com
# < HTTP/1.1 200 OK
# < Content-Type: text/html
```

## 注意

> ⚠️ HTTP だけでは暗号化されず、途中でのぞき見できる。公開するサイトでは HTTPS を使う。
