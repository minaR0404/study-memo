---
title: props
description: 親から子コンポーネントへ渡す値。
tags: [react]
created: 2026-12-14
updated: 2026-12-17
related:
  - react/01-basics/10-parent-child
  - react/01-basics/09-state
  - react/01-basics/01-component
  - javascript/01-basics/04-destructuring
  - typescript/01-basics/01-type-annotation
---

## ポイント

- 関数の**引数**として受け取る
- **読み取り専用**（子で書き換えない）
- タグの間の中身は `children` で受け取れる

## コード例

```tsx
function Profile({ name }: { name: string }) {
  return <p>{name}</p>;
}

<Profile name="Hanako" />;
```

## 注意

> ⚠️ 文字列以外は `{}` で渡す（`age={25}`）。
