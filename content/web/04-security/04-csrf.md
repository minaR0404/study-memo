---
title: CSRF
fullName: Cross-Site Request Forgery
description: ログイン中の人に、別サイトから勝手にリクエストを送らせる攻撃。
tags: [web, security]
created: 2026-12-25
updated: 2026-12-26
related:
  - web/02-http/05-cookie
  - web/04-security/02-cors
  - web/02-http/02-method
---

## ポイント

- Cookie は**自動で送られる**ので、罠サイトからのリクエストも「本人」として扱われてしまう
- 対策1：Cookie に `SameSite` を付け、別サイトからは送らせない
- 対策2：正しい画面から来た印（CSRFトークン）を確認する

## コード例

```bash
# Lax：別サイトからの POST などでは、この Cookie を送らない
Set-Cookie: session_id=abc123; HttpOnly; Secure; SameSite=Lax
```

## 注意

> ⚠️ Lax でもリンクから開く GET には Cookie が付く。GET でデータを変更しない。
