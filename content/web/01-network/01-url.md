---
title: URL
fullName: Uniform Resource Locator
description: どのサーバーの、どのデータが欲しいかを表す住所。
tags: [web]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/01-network/03-dns
  - web/04-security/01-origin
  - web/01-network/07-https
---

## ポイント

- `https://example.com:443/users?page=2`
- 部品：**スキーム**（https）・**ドメイン**（example.com）・ポート（443）・**パス**（/users）・**クエリ**（?page=2）
- ポートは https なら 443、http なら 80 が省略されている

## コード例

```ts
const url = new URL("https://example.com/users?page=2");
url.pathname; // "/users"
url.searchParams.get("page"); // "2"
```

## 注意

> ⚠️ クエリはURLに丸見えで履歴にも残る。パスワードなどは入れない。
