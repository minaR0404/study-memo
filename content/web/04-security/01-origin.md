---
title: オリジン
description: スキーム・ドメイン・ポートの組み合わせ。ブラウザはこれで「同じサイトか」を判断する。
tags: [web, security]
created: 2026-12-24
updated: 2026-12-25
related:
  - web/01-network/01-url
  - web/04-security/02-cors
---

## ポイント

- オリジン = **スキーム + ドメイン + ポート**（パスは関係ない）
- 3つとも同じなら同一オリジン、1つでも違えば別オリジン
- ブラウザは、別オリジンへの JS からのアクセスを制限する（同一オリジンポリシー）

| URL | `https://example.com` と |
| --- | --- |
| `https://example.com/users` | 同じ |
| `http://example.com` | 違う（スキーム） |
| `https://api.example.com` | 違う（ドメイン） |
| `http://localhost:3000` と `:8080` | 違う（ポート） |

## コード例

```ts
location.origin; // "http://localhost:3000"
```

## 注意

> ⚠️ 開発中のフロント（:3000）と API（:8080）も、ポートが違うので別オリジン。
