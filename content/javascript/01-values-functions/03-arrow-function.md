---
title: アロー関数
description: "=> で書く短い関数。Reactのコードはほぼこれ。"
tags: [javascript]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/04-event-form/01-event
  - javascript/01-values-functions/02-array-methods
  - react/02-state-render/02-use-state
---

## ポイント

- `(引数) => 戻り値` で関数を書ける
- 1行なら `{}` と `return` を省略できる
- イベント処理や `map` の中でよく使う

## コード例

```js
const double = (n) => n * 2;
const greet = (name) => {
  return `Hello, ${name}`;
};

<button onClick={() => setCount(count + 1)}>+1</button>;
```

## 注意

> ⚠️ オブジェクトを1行で返すときは `() => ({ a: 1 })` と丸カッコで囲む。
