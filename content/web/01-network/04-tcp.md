---
title: TCP
fullName: Transmission Control Protocol
description: データを、抜けなく順番どおりに届けるための通信の決まり。
tags: [web, network]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/02-http/01-http
  - web/01-network/02-ip-address
  - web/01-network/01-url
  - web/01-network/07-https
  - web/02-http/02-request-response
---

## ポイント

- 送る前に「つなぐよ」「いいよ」と確認して**接続**を作る
- 届かなかったデータは送り直し、順番もそろえる
- IPアドレスで相手のコンピューターを、**ポート番号**でその中のアプリを選ぶ

## コード例

```bash
# -v で「Connected to ...」と、接続できた相手が見える
curl -v https://example.com
```

## 注意

> ⚠️ 「接続できない」（ECONNREFUSED）は HTTP より前の失敗。サーバーが起動しているか、ポートが合っているかを見る。
