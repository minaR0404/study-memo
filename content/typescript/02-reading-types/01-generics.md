---
title: ジェネリクス
description: "<T> は「あとで決まる型」の入れ物。"
tags: [typescript]
created: 2026-12-14
updated: 2026-12-16
related:
  - react/02-hooks/01-use-state
  - javascript/01-basics/02-array-methods
---

## ポイント

- `<>` の中は**型の引数**
- `Array<string>` は `string[]` と同じ
- `useState<User[]>` のように、Reactでもよく見る

## コード例

```ts
const names: Array<string> = ["a", "b"];
const [users, setUsers] = useState<User[]>([]);
```

## 注意

> ⚠️ 読むときは「`<>` の中身の型を扱う○○」と読めばOK。
