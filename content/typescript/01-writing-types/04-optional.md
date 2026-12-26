---
title: オプショナル（?）
description: 省略できるプロパティ。値がない（undefined）こともある。
tags: [typescript]
created: 2026-12-16
updated: 2026-12-26
related:
  - typescript/01-writing-types/02-type-and-interface
  - typescript/01-writing-types/03-union-type
---

## ポイント

- `名前?: 型` で「なくてもいい」
- 中身は `型 | undefined` として扱われる
- 使うときは `?.` や `??` で「ない場合」に備える

## コード例

```ts
type User = {
  name: string;
  email?: string;
};

user.email?.toUpperCase(); // email がなければ undefined
user.email ?? "未登録"; // なければ "未登録"
```

## 注意

> ⚠️ そのまま `user.email.toUpperCase()` と書くと型エラーになる。
