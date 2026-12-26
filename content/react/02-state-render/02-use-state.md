---
title: useState
description: コンポーネントに「覚えておく値（state）」を持たせる。
tags: [react, hooks]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - react/02-state-render/01-state
  - react/02-state-render/04-re-render
  - javascript/01-values-functions/04-destructuring
  - react/04-event-form/01-event
  - javascript/01-values-functions/03-arrow-function
---

## ポイント

- `const [値, 更新関数] = useState(初期値)`
- 更新すると**再レンダリング**され、画面が変わる
- 普通の変数を書き換えても画面は変わらない

## コード例

```tsx
const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>{count}</button>;
```

## 注意

> ⚠️ 更新はすぐ反映されない。前の値を使うなら `setCount((prev) => prev + 1)`。
