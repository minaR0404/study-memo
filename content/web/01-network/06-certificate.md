---
title: 証明書
description: そのドメインの本物のサーバーだと証明する、デジタルの身分証。
tags: [web, network, security]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/01-network/05-tls
  - web/01-network/07-https
  - web/01-network/03-dns
---

## ポイント

- サーバーが TLS の準備中に送り、**ブラウザが確認**する
- **認証局（CA）**という、信頼された第三者が発行する
- 見られるのは、ドメインが合っているか・期限内か・信頼できる認証局か

## コード例

```bash
# subject（誰の）、issuer（発行元）、expire date（期限）が見える
curl -vI https://example.com
```

## 注意

> ⚠️ 「この接続ではプライバシーが保護されません」と出たら、まず証明書の**期限切れ**とドメイン違いを疑う。
