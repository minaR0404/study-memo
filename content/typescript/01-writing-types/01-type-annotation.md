---
title: 型注釈と型推論
description: "型は「: 型」で書く。書かなくても推論されることが多い。"
tags: [typescript]
created: 2026-12-14
updated: 2026-12-26
related:
  - typescript/01-writing-types/02-type-and-interface
  - typescript/01-writing-types/05-function-type
---

## ポイント

- `変数: 型` で型を指定する
- 初期値があれば**自動で推論**される
- **関数の引数**は推論されないので書く

## コード例

```ts
let age = 20; // number と推論
function greet(name: string): string {
  return `Hello, ${name}`;
}
```

## 注意

> ⚠️ `any` は型チェックを無効にするので避ける。
