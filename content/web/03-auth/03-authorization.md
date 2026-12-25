---
title: 認可
description: その人に、その操作をしていい権限があるかを確認すること。
tags: [web, auth]
created: 2026-12-25
updated: 2026-12-25
related:
  - web/03-auth/01-session
  - web/03-auth/02-token
  - web/02-http/03-status-code
---

## ポイント

| | 認証 | 認可 |
| --- | --- | --- |
| 確認すること | **誰か** | **何をしていいか** |
| 例 | ログイン | 管理者だけ削除できる |
| 失敗したとき | 401 | 403 |

## コード例

```ts
if (!user) return new Response(null, { status: 401 }); // 認証：誰か分からない
if (user.role !== "admin") return new Response(null, { status: 403 }); // 認可：権限がない
await deleteUser(id);
```

## 注意

> ⚠️ 画面でボタンを隠すだけでは防げない。API を直接呼べるので、必ずサーバー側で確認する。
