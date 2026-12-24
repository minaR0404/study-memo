---
title: レンダリング方式の使い分け
description: CSR / SSR / SSG を、いつ HTML を作るかで比べる。
tags: [web, rendering]
created: 2026-12-24
updated: 2026-12-24
related:
  - web/05-rendering/01-csr
  - web/05-rendering/02-ssr
  - web/05-rendering/03-ssg
  - nextjs/01-basics/03-server-client-components
---

## ポイント

| 方式 | いつ・どこで作る | 向いている画面 |
| --- | --- | --- |
| SSG | ビルド時・サーバー | ブログ、LP |
| SSR | アクセス時・サーバー | 商品ページ、ニュース |
| CSR | 表示後・ブラウザ | 管理画面、ログイン後の画面 |

- Next.js はページ・部品ごとに混ぜられる
- Server Component は SSR / SSG、Client Component の動く部分は CSR にあたる

## コード例

```tsx
// サーバーで中身を作り（SSR）、ボタンだけブラウザで動かす（CSR）
export default async function Page() {
  const post = await getPost();
  return (
    <>
      <Article post={post} />
      <LikeButton />
    </>
  );
}
```

## 注意

> ⚠️ 迷ったら Server Component（サーバー）が基本。動きが必要な部品だけ Client にする。
