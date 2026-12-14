---
title: type と interface
description: オブジェクトの形に名前を付ける2つの方法。
tags: [typescript, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## 書き方

```ts
type User = {
  id: number;
  name: string;
  email?: string; // ? は省略可能
};

interface Product {
  id: number;
  price: number;
}
```

## 違い

| | `type` | `interface` |
| --- | --- | --- |
| オブジェクトの型 | ✅ | ✅ |
| ユニオン型 `A \| B` | ✅ | ❌ |
| 宣言マージ | ❌ | ✅ |
| 拡張 | `&` | `extends` |

> 💡 迷ったら `type` で統一すると楽です。ライブラリの型を拡張したいときだけ `interface` を使う、くらいで十分です。
