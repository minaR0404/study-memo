---
title: type と interface
description: オブジェクトの形に名前を付ける。
tags: [typescript]
created: 2026-12-14
updated: 2026-12-26
related:
  - typescript/01-writing-types/04-optional
  - typescript/01-writing-types/03-union-type
---

## ポイント

- どちらもオブジェクトの型を定義できる
- `?` を付けると省略可能
- 迷ったら **`type`** でOK

## コード例

```ts
type User = {
  id: number;
  name: string;
  email?: string;
};
```

## 注意

> ⚠️ ユニオン型（`A | B`）は `type` でしか書けない。
