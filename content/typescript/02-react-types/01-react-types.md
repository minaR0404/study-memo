---
title: Reactでよく見る型
description: コードを読むときに頻出する型の一覧。
tags: [typescript, react]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/component-jsx/props
  - react/event-form/event
  - react/event-form/form
  - typescript/writing-types/function-type
  - typescript/writing-types/generics
---

## ポイント

| 型 | 意味 |
| --- | --- |
| `React.ReactNode` | 表示できるもの全部（`children` によく使う） |
| `React.ChangeEvent<HTMLInputElement>` | inputの変更イベント |
| `React.FormEvent` | フォーム送信イベント |
| `() => void` | 引数なし・戻り値なしの関数 |

## コード例

```tsx
type Props = {
  children: React.ReactNode;
  onClose: () => void;
};
```

## 注意

> ⚠️ 型が分からないときは、エディタで変数にマウスを乗せると表示される。
