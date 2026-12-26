---
title: IPアドレス
fullName: Internet Protocol Address
description: ネットワーク上のコンピューターの住所。
tags: [web, network]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/01-network/03-dns
  - web/01-network/01-url
---

## ポイント

- 通信相手を特定するための番号（IPv4 の例: `192.168.1.10`）
- **グローバルIP** はインターネット全体で使う住所、**プライベートIP** は家や社内だけで使う住所
- `127.0.0.1`（localhost）は**自分自身**を指す

## コード例

```bash
ipconfig              # 自分のIPアドレスを見る（Mac / Linux は ip addr や ifconfig）
nslookup example.com  # ドメインのIPアドレスを調べる
```

## 注意

> ⚠️ localhost は「そのコンピューター自身」。自分の localhost:3000 を他の人が開いても見られない。
