---
title: よくあるエラーのステータスコード
description: エラーの番号ごとの、よくある原因とまず見るところ。
tags: [web, http]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/02-http/04-status-code
  - web/02-http/07-cookie
  - web/03-auth/02-token
  - web/03-auth/03-authorization
---

## ポイント

| コード | 名前 | よくある原因 | まず見るところ |
| --- | --- | --- | --- |
| 400 | Bad Request | 送ったデータの形が違う | 送信したボディ |
| 401 | Unauthorized | 未ログイン、期限切れ | Cookie やトークン |
| 403 | Forbidden | ログイン済みだが権限がない | ユーザーの権限 |
| 404 | Not Found | URL の間違い、データがない | URL と ID |
| 500 | Internal Server Error | サーバーのコードでエラー | サーバーのログ |
| 503 | Service Unavailable | 混雑、メンテナンス中 | サーバーの稼働状況 |

## コード例

```bash
# ログインせずに、ログインが必要な API を呼ぶ
curl -i https://api.github.com/user
# HTTP/2 401
# {"message": "Requires authentication", ...}  ← 理由はボディに書かれていることが多い
```

## 注意

> ⚠️ 権限がないときに、あえて 404 を返すサービスもある（データがあること自体を隠すため）。
