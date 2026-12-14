---
title: 型注釈と型推論
description: 型を書く場所と、書かなくても推論してくれる場所。
tags: [typescript, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## 型注釈

変数名や引数の後ろに `: 型` を書いて、型を明示します。

```ts
let age: number = 20;
function greet(name: string): string {
  return `Hello, ${name}`;
}
```

## 型推論

初期値があれば、TypeScriptが**型を自動で推論**してくれます。

```ts
let age = 20; // number と推論される
age = "20"; // ❌ エラー
```

## どこに書くべきか

- **関数の引数**: 推論されないので書く
- **変数**: 初期値があれば基本的に省略してOK
- **関数の戻り値**: 省略可能。公開する関数では書くと意図が伝わりやすい
