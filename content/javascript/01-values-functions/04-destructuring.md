---
title: 分割代入
description: オブジェクトや配列から、中身を取り出して変数にする書き方。
tags: [javascript]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/component-jsx/props
  - react/state-render/use-state
---

## ポイント

- `{ }` でオブジェクトのプロパティを取り出す
- `[ ]` で配列の要素を順番に取り出す
- props の受け取りや `useState` で毎回使う

## コード例

```tsx
const { name, email } = user; // user.name, user.email
const [count, setCount] = useState(0); // 配列の1つ目と2つ目

function UserRow({ user }: { user: User }) {} // props から user だけ取り出す
```

## 注意

> ⚠️ 存在しないプロパティを取り出すと `undefined` になる（エラーにはならない）。
