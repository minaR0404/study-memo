---
title: イベント処理
description: クリックや入力に反応する。onClick や onChange に関数を渡す。
tags: [react]
created: 2026-12-16
updated: 2026-12-20
related:
  - react/01-basics/07-render
  - javascript/01-basics/03-arrow-function
  - react/02-hooks/01-use-state
  - react/03-practice/02-form
---

## ポイント

- HTML の `onclick` などと同じ役割。React では `onClick` と大文字を挟み、文字列ではなく**関数**を渡す
- 関数は引数でイベント（`e`）を受け取れる
- 入力値は `e.target.value`

## コード例

```tsx
<button onClick={() => alert("clicked")}>押す</button>
<input onChange={(e) => setKeyword(e.target.value)} />
```

## 注意

> ⚠️ `onClick={handle()}` と書くと描画時に実行される。`onClick={handle}` か `() => handle()`。
