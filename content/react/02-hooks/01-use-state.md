---
title: useState
description: コンポーネントに「覚えておく値（状態）」を持たせるフック。
tags: [react, hooks]
created: 2026-12-14
updated: 2026-12-14
---

## useStateとは

コンポーネントに**状態（state）**を持たせるフックです。状態が更新されると、Reactがそのコンポーネントを**再レンダリング**します。

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count} 回クリック</button>;
}
```

- `count` … 現在の値
- `setCount` … 値を更新する関数
- `useState(0)` … 初期値は `0`

## なぜ普通の変数ではダメなのか

普通の `let` 変数を書き換えても、**Reactは変化に気づかない**ので画面は更新されません。また、再レンダリングのたびに関数が最初から実行されるため、値も初期化されてしまいます。

## つまずきポイント

### 更新はすぐには反映されない

`setCount` を呼んでも、その場で `count` は変わりません。新しい値は**次のレンダリング**で反映されます。

```tsx
setCount(count + 1);
console.log(count); // まだ古い値
```

### 前の値をもとに更新するときは関数で渡す

```tsx
setCount((prev) => prev + 1);
setCount((prev) => prev + 1); // ちゃんと +2 になる
```

### オブジェクトや配列は新しく作り直す

```tsx
setUser({ ...user, name: "Jiro" }); // ✅ 新しいオブジェクトを作る
user.name = "Jiro"; // ❌ 直接書き換えると再レンダリングされない
```
