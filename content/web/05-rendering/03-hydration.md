---
title: ハイドレーション
description: サーバーが作った HTML に、ブラウザで JS をつないで動くようにすること。
tags: [web, rendering]
created: 2026-12-25
updated: 2026-12-25
related:
  - web/05-rendering/02-csr-ssr-ssg
  - nextjs/01-basics/03-server-client-components
  - react/01-basics/09-event
  - react/02-hooks/02-use-effect
---

## ポイント

- サーバーから届いた HTML は、**見えるだけ**でボタンを押しても動かない
- React がブラウザで同じ部品を実行し、`onClick` などをつなぐ
- サーバーとブラウザで**同じ内容**になる必要がある

## コード例

```tsx
"use client";

export function Clock() {
  // × サーバーとブラウザで時刻がずれ、ハイドレーションエラーになる
  return <p>{new Date().toLocaleTimeString()}</p>;
}
```

## 注意

> ⚠️ 時刻・乱数・localStorage など、ブラウザでしか決まらない値は `useEffect` で後から入れる。
