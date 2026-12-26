---
title: TLS
fullName: Transport Layer Security
description: 通信を暗号化するための決まり。HTTPS の「S」の正体。
tags: [web, network, security]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/02-http/01-http
  - web/01-network/04-tcp
  - web/01-network/06-certificate
  - web/01-network/07-https
---

## ポイント

- TCP でつないだ後、HTTP を送る前に**暗号化の準備**をする（TLSハンドシェイク）
- 準備でやるのは、**証明書**の確認と、暗号化に使う**鍵**の共有
- その後のやり取りは、途中でのぞかれても読めない

## コード例

```bash
# 「SSL connection using TLSv1.3 ...」と、使われた TLS のバージョンが見える
curl -vI https://example.com
```

## 注意

> ⚠️ SSL は TLS の古い名前。今も「SSL証明書」のように呼ばれるが、実際に使われているのは TLS。
