---
title: レンダリング
description: コンポーネントの関数を実行して、画面に出す中身を作ること。描画とも言う。
tags: [react]
created: 2026-12-17
updated: 2026-12-26
related:
  - web/05-rendering/01-browser-paint
  - react/01-component-jsx/01-component
  - react/01-component-jsx/02-jsx
  - react/02-state-render/04-re-render
  - react/05-effect-data/01-use-effect
  - react/04-event-form/01-event
---

## ポイント

- React がコンポーネントの**関数を実行**し、返ってきた JSX から画面を作る
- 流れ：関数を実行 → JSX を受け取る → 実際の画面（HTML）に反映
- 最初の1回が**初回レンダリング**、2回目以降が**再レンダリング**

## コード例

```tsx
function Hello() {
  console.log("レンダリング中"); // 関数が実行される = レンダリング
  return <h1>こんにちは</h1>; // この JSX が画面になる
}
```

## 注意

> ⚠️ 関数の本体（レンダリング中）でデータ取得や state 更新をしない。`useEffect` かイベントの中で行う。
