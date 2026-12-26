---
title: HTTPS
fullName: Hypertext Transfer Protocol Secure
description: HTTP の通信を暗号化して、のぞき見や書き換えを防ぐ仕組み。
tags: [web, network, security]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/02-http/01-http
  - web/01-network/05-tls
  - web/01-network/06-certificate
  - web/01-network/04-tcp
  - web/02-http/02-request-response
  - web/01-network/01-url
---

## ポイント

- 通信の中身を**暗号化**する（この仕組みを **TLS** と呼ぶ）
- **証明書**で、本物のサーバーにつながっているか確認する
- HTTP のやり取り自体は同じ。URL が `https://` になり、ポートは 443

## コード例

```bash
# http で開くと、https へリダイレクトするサイトが多い
curl -I http://github.com
# HTTP/1.1 301 Moved Permanently
# Location: https://github.com/
```

## 注意

> ⚠️ 守られるのは通信の途中だけ。https のサイトだから安全なサイト、とは限らない。
