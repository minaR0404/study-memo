---
title: トークン認証（JWT）
fullName: JSON Web Token
description: 本人情報を書き込んだ「通行証」を渡し、毎回それを見せる方式。
tags: [web, auth]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/03-auth/01-session
  - web/02-http/06-header
  - web/02-http/07-cookie
  - web/03-auth/04-oauth
---

## ポイント

- ログイン成功 → サーバーが**署名付きのトークン**（JWT）を発行
- 情報はトークン自体に入っているので、サーバーは保存しなくていい
- 送り方は `Authorization: Bearer トークン` か Cookie

| | セッション | トークン |
| --- | --- | --- |
| 情報の置き場所 | サーバー | トークンの中 |
| 途中で無効にする | 簡単 | 難しい |

## コード例

```ts
await fetch("/api/me", {
  headers: { Authorization: `Bearer ${token}` },
});
```

## 注意

> ⚠️ JWT の中身は誰でも読める（暗号化ではなく署名）。パスワードなどは入れない。
