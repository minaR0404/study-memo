---
title: OAuth
description: パスワードを渡さずに、別のサービスへ権限を貸す仕組み。「Googleでログイン」の土台。
tags: [web, auth]
created: 2026-12-25
updated: 2026-12-25
related:
  - web/03-auth/02-token
  - web/03-auth/03-authorization
---

## ポイント

- アプリは Google などのパスワードを**受け取らない**。代わりに許可の印（アクセストークン）をもらう
- ユーザーは、どこまで許可するかを確認画面で選ぶ
- 「Googleでログイン」は、OAuth に本人確認を足した **OpenID Connect** を使う

## コード例

```text
1. アプリ → Google のログイン画面へ移動
2. ユーザーが Google でログインし、「許可」を押す
3. Google → アプリに一時的なコードを渡す
4. アプリのサーバーが、コードをトークンに交換する
```

## 注意

> ⚠️ 自分で一から作らない。Auth.js などのライブラリやサービスを使う。
