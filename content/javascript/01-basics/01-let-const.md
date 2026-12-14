---
title: let / const
description: 変数宣言の2つのキーワード。基本はconst。
tags: [javascript, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## 違い

| | 再代入 | スコープ |
| --- | --- | --- |
| `const` | ❌ できない | ブロック |
| `let` | ✅ できる | ブロック |
| `var` | ✅ できる | 関数（**使わない**） |

## 基本は const

**基本は `const`、再代入が必要なときだけ `let`** を使います。

```js
const user = { name: "Taro" };
user.name = "Jiro"; // ✅ 中身の変更はOK
user = {}; // ❌ 再代入はNG
```

> 💡 `const` は「中身が変わらない」ではなく「**別の値を代入できない**」という意味です。
