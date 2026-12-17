---
title: 親と子
description: コンポーネントの中で使っている側が親、使われている側が子。
tags: [react]
created: 2026-12-17
updated: 2026-12-17
related:
  - react/01-basics/11-render
  - react/01-basics/01-component
  - react/01-basics/03-props
  - react/01-basics/09-state
  - react/01-basics/07-rendering
---

## ポイント

- 別のコンポーネントを**中で使っている側が親**、使われている側が子
- データは**親 → 子**へ props で流れる（子から親へは直接渡せない）
- 親が再レンダリングされると、子も再レンダリングされる

## コード例

```tsx
function Profile({ name }: { name: string }) {
  return <p>{name}</p>; // 子
}

function App() {
  return <Profile name="Hanako" />; // 親：Profile を使い、name を渡す
}
```

## 注意

> ⚠️ 子から親の state を変えたいときは、親が更新用の関数を props で渡す。
