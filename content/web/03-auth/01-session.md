---
title: セッション
description: ログイン情報をサーバーに保存し、Cookie の ID で本人を見分ける方式。
tags: [web, auth]
created: 2026-12-24
updated: 2026-12-25
related:
  - web/02-http/05-cookie
  - web/03-auth/02-token
---

## ポイント

- ログイン成功 → サーバーが「ID abc123 = Hanako」と**サーバー側に保存**
- ID だけを Cookie でブラウザに渡す
- 次から Cookie の ID を見て、誰か判断する

## コード例

```text
1. POST /login（メール・パスワード）
2. サーバー：sessions に { abc123: Hanako } を保存
3. レスポンス：Set-Cookie: session_id=abc123
4. 以降：Cookie: session_id=abc123 → Hanako としてログイン中
```

## 注意

> ⚠️ ログアウトはサーバー側のセッションを消す。Cookie を消すだけでは不十分。
