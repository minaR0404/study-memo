---
title: JSON
fullName: JavaScript Object Notation
description: データをやり取りするための文字列の形式。
tags: [javascript]
created: 2026-12-16
updated: 2026-12-26
related:
  - javascript/values-functions/parse
  - javascript/async/fetch
---

## ポイント

- APIとのやり取りは基本 JSON（文字列）
- `JSON.stringify`：オブジェクト → 文字列（送るとき）
- `JSON.parse`：文字列 → オブジェクト（受け取るとき。これを**パース**と呼ぶ）

## コード例

```js
JSON.stringify({ name: "Taro" }); // '{"name":"Taro"}'
JSON.parse('{"name":"Taro"}'); // { name: "Taro" }
```

## 注意

> ⚠️ fetch の結果は `JSON.parse` ではなく `await res.json()` で取り出す。
