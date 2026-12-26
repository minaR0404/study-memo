---
title: Fragment
description: 余計なタグを増やさずに、複数の要素をまとめる。
tags: [react]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/01-component-jsx/01-component
  - react/03-display/02-list-key
---

## ポイント

- コンポーネントは1つの要素しか返せない
- `<>...</>` で囲めば、div を増やさずにまとめられる
- 画面には何も出力されない

## コード例

```tsx
return (
  <>
    <input />
    <ul>...</ul>
  </>
);
```

## 注意

> ⚠️ map の中で key を付けたいときは `<Fragment key={id}>` と書く。
