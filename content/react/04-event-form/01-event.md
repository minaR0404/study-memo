---
title: イベント処理
description: クリックや入力に反応する。onClick や onChange に関数を渡す。
tags: [react]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - javascript/01-values-functions/03-arrow-function
  - react/02-state-render/02-use-state
  - react/04-event-form/02-form
---

## ポイント

- `onClick` / `onChange` / `onSubmit` に**関数**を渡す
- 関数は引数でイベント（`e`）を受け取れる
- 入力値は `e.target.value`

## コード例

```tsx
<button onClick={() => alert("clicked")}>押す</button>
<input onChange={(e) => setKeyword(e.target.value)} />
```

## 注意

> ⚠️ `onClick={handle()}` と書くと描画時に実行される。`onClick={handle}` か `() => handle()`。
