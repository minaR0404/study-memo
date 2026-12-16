---
title: JSX
description: JSの中にHTMLっぽくUIを書ける構文。
tags: [react]
created: 2026-12-14
updated: 2026-12-16
related:
  - react/01-basics/01-component
  - react/01-basics/06-conditional
  - react/01-basics/05-event
---

## ポイント

- `{}` の中にJSの**式**を書ける
- `class` → `className`、`onclick` → `onClick`
- タグは必ず閉じる（`<img />`）

## コード例

```tsx
const name = "Taro";
<p className="greet">Hello, {name}</p>;
{isLoggedIn ? <Home /> : <Login />}
```

## 注意

> ⚠️ `{}` に `if` 文は書けない。三項演算子か `&&` を使う。
