---
title: 配列メソッド
description: map / filter など。Reactのリスト表示で必須。
tags: [javascript]
created: 2026-12-14
updated: 2026-12-26
related:
  - javascript/01-values-functions/03-arrow-function
  - react/03-display/02-list-key
  - react/01-component-jsx/02-jsx
---

## ポイント

- `map`：各要素を変換
- `filter`：条件に合うものだけ残す
- どちらも**新しい配列を返す**（元は変えない）

## コード例

```tsx
[1, 2, 3].map((n) => n * 2); // [2, 4, 6]
[1, 2, 3].filter((n) => n > 1); // [2, 3]

<ul>{todos.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
```

## 注意

> ⚠️ Reactで `map` するときは一意な `key` が必要。
