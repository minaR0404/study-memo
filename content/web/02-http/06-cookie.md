---
title: Cookie
description: サーバーがブラウザに預ける小さなデータ。次から毎回自動で送られる。
tags: [web, auth]
created: 2026-12-24
updated: 2026-12-26
related:
  - web/02-http/01-http
  - web/02-http/05-header
  - web/03-auth/01-session
  - web/04-security/03-xss
  - web/04-security/04-csrf
---

## ポイント

- サーバーが `Set-Cookie` で保存させる → ブラウザは以降のリクエストに**自動で付ける**
- 忘れっぽい HTTP で、「同じ人」と分かるための仕組み
- 期限（Expires）や、JS から読めなくする設定（HttpOnly）を付けられる

## コード例

```bash
# レスポンス：保存させる
Set-Cookie: session_id=abc123; HttpOnly; Secure

# 次のリクエスト：自動で付く
Cookie: session_id=abc123
```

## 注意

> ⚠️ ログイン用の Cookie には HttpOnly を付ける。JS から読めると盗まれやすい。
