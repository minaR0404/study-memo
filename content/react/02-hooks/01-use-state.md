---
title: useState
description: コンポーネントに「覚えておく値（state）」を持たせる。
tags: [react, hooks]
created: 2026-12-14
updated: 2026-12-20
related:
  - react/01-basics/07-render
  - react/01-basics/06-state
  - react/01-basics/08-re-render
  - javascript/01-basics/04-destructuring
  - react/01-basics/09-event
  - javascript/01-basics/03-arrow-function
---

## ポイント

- `useState(初期値)` は **[今の値, 値を変える関数]** の2つを返す。名前は自由（`set` + 値の名前が慣習）
- `setCount(新しい値)` は「この値に置き換えて」と React に頼む関数。+1 などの計算は自分で書く
- 頼むと**再レンダリング**され、次の `useState` は新しい値を返す（初期値を使うのは最初だけ）

## コード例

```tsx
const [count, setCount] = useState(0); // count: 今の値 / setCount: 値を変える関数

// クリック → count + 1 を計算 → その値に置き換えてもらう → 再レンダリング
<button onClick={() => setCount(count + 1)}>{count}</button>;
```

## 注意

> ⚠️ `count = count + 1` と直接書き換えても、React は気づかず画面は変わらない。必ず set 関数を使う。
