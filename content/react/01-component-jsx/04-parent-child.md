---
title: 親と子
description: コンポーネントの中で使っている側が親、使われている側が子。
tags: [react]
created: 2026-12-17
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - react/01-component-jsx/01-component
  - react/01-component-jsx/05-props
  - react/02-state-render/01-state
  - react/02-state-render/04-re-render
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
