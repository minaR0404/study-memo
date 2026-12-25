---
title: 表示されるまでの流れ
description: URLを開いてから画面が出るまでの5ステップ。
tags: [web]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/01-flow/02-url
  - web/01-flow/03-dns
  - web/01-flow/04-request-response
  - web/01-flow/05-browser-paint
---

## ポイント

| 順 | やること |
| --- | --- |
| 1 | **DNS** でドメインからサーバーの住所（IPアドレス）を調べる |
| 2 | サーバーと**通信**をつなぐ（HTTPS なら暗号化も） |
| 3 | ブラウザが**リクエスト**を送る |
| 4 | サーバーが**レスポンス**（HTML など）を返す |
| 5 | ブラウザが HTML を読んで**画面を描画**する |

## コード例

```bash
# 1〜4 を手で試す（レスポンスのヘッダーと中身が見える）
curl -i https://example.com
```

## 注意

> ⚠️ HTML の中の CSS・JS・画像も、それぞれ 3〜4 を繰り返して取りに行く。
