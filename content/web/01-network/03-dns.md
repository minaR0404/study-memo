---
title: DNS
fullName: Domain Name System
description: ドメイン名から、サーバーのIPアドレスを調べる仕組み。
tags: [web]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/01-network/01-url
  - web/01-network/02-ip-address
---

## ポイント

- コンピューターは **IPアドレス**（例: 93.184.215.14）で相手を探す
- 人が覚えやすいドメイン（example.com）を IP に変換するのが DNS
- 一度調べた結果はしばらく覚えておく（キャッシュ）

## コード例

```bash
nslookup example.com
```

## 注意

> ⚠️ ドメインの設定を変えても、キャッシュが切れるまで古い IP に繋がることがある。
