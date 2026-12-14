---
title: let / const
description: 変数の宣言。基本は const。
tags: [javascript]
created: 2026-12-14
updated: 2026-12-14
---

## ポイント

- **基本は `const`**、再代入するときだけ `let`
- `var` は使わない
- どちらもブロック `{}` の中だけで有効

## コード例

```js
const user = { name: "Taro" };
user.name = "Jiro"; // OK（中身の変更）
user = {}; // NG（再代入）
```

## 注意

> ⚠️ `const` は「中身が変わらない」ではなく「再代入できない」。
