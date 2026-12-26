---
title: コンポーネント
description: UIの部品を返す関数。部品を組み合わせて画面を作る。
tags: [react]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/01-component-jsx/04-parent-child
  - react/01-component-jsx/02-jsx
  - react/01-component-jsx/03-fragment
  - react/01-component-jsx/05-props
---

## ポイント

- **JSXを返す関数**がコンポーネント
- 名前は**大文字始まり**（小文字だとHTMLタグ扱い）
- 同じ入力なら同じ見た目を返す（純粋な関数）

## コード例

```tsx
function Greeting() {
  return <h1>こんにちは</h1>;
}

export default function App() {
  return <Greeting />;
}
```

## 注意

> ⚠️ 返せる要素は1つだけ。複数あるときは `<>...</>` で包む。
