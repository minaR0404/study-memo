---
title: ユニオン型
description: 「AまたはB」を表す型。
tags: [typescript]
created: 2026-12-14
updated: 2026-12-26
related:
  - typescript/01-writing-types/02-type-and-interface
---

## ポイント

- `|` でつなぐと「どれか1つ」
- 文字列を並べると、決まった値だけ許可できる
- `if` で判定すると、中で型が**絞り込まれる**

## コード例

```ts
type Status = "idle" | "loading" | "error";

function show(id: number | string) {
  if (typeof id === "number") return id.toFixed(); // number
  return id.toUpperCase(); // string
}
```

## 注意

> ⚠️ 絞り込む前は、両方の型に共通の操作しかできない。
