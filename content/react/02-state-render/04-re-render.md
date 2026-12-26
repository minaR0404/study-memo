---
title: 再レンダリング
description: state や props が変わると、コンポーネントが実行し直されて画面が更新される。
tags: [react]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - react/01-component-jsx/04-parent-child
  - react/02-state-render/01-state
  - react/02-state-render/02-use-state
  - react/01-component-jsx/05-props
  - react/04-event-form/01-event
---

## ポイント

- state が変わる → そのコンポーネントの関数がもう一度実行される
- 親が再レンダリングされると、子も再レンダリングされる
- React は差分だけを実際の画面に反映する

## コード例

```tsx
function Counter() {
  const [count, setCount] = useState(0);
  console.log("描画"); // ボタンを押すたびに出る
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

## 注意

> ⚠️ 普通の変数（let）は再レンダリングのたびに初期値に戻る。残したい値は state に。
