---
title: リスト表示と key
description: 配列を map で並べる。各要素には key が必要。
tags: [react]
created: 2026-12-16
updated: 2026-12-26
related:
  - javascript/01-values-functions/02-array-methods
  - javascript/01-values-functions/03-arrow-function
  - react/01-component-jsx/02-jsx
---

## ポイント

- 配列を `map` で JSX に変換して並べる
- 各要素に一意な `key` を付ける（どれが変わったかの目印）
- `key` には id を使う

## コード例

```tsx
<ul>
  {users.map((u) => (
    <li key={u.id}>{u.name}</li>
  ))}
</ul>
```

## 注意

> ⚠️ 配列の番号（index）を key にすると、並び替えや削除で表示がおかしくなる。
