---
title: SSR
description: リクエストのたびに、サーバーで HTML を作って返す方式（Server Side Rendering）。
tags: [web, rendering]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/05-rendering/01-csr
  - web/05-rendering/04-compare
  - nextjs/01-basics/03-server-client-components
---

## ポイント

- アクセスのたびに、サーバーがデータを取って**中身入りの HTML** を作る
- 最初から内容が見えるので、表示が速く検索にも強い
- 常に最新のデータを出せる

## コード例

```tsx
// Next.js：Server Component でデータを取ると、サーバーで HTML になる
export default async function Page() {
  const users = await getUsers();
  return <UserList users={users} />;
}
```

## 注意

> ⚠️ 毎回サーバーで作るので、アクセスが多いとサーバーの負担が増える。
