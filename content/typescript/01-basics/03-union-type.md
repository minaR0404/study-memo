---
title: ユニオン型と絞り込み
description: 「AまたはB」を表す型と、その中身を安全に判別する方法。
tags: [typescript, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## ユニオン型

`|` で「どれか1つ」を表します。

```ts
type Status = "idle" | "loading" | "success" | "error";
let id: number | string;
```

## 絞り込み（Narrowing）

条件分岐を書くと、TypeScriptが**その中では型を絞り込んで**くれます。

```ts
function format(id: number | string) {
  if (typeof id === "number") {
    return id.toFixed(0); // ここでは number
  }
  return id.toUpperCase(); // ここでは string
}
```

## 判別可能なユニオン

共通のプロパティ（例: `type`）で区別すると、状態管理がとても安全になります。

```ts
type Result =
  | { type: "ok"; data: string }
  | { type: "error"; message: string };

function show(r: Result) {
  if (r.type === "ok") console.log(r.data);
  else console.log(r.message);
}
```
