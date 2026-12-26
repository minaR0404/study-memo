---
title: 関数の型
description: 引数と戻り値の型を (引数) => 戻り値 で書く。
tags: [typescript]
created: 2026-12-16
updated: 2026-12-26
related:
  - typescript/01-writing-types/01-type-annotation
  - react/01-component-jsx/05-props
  - react/04-event-form/01-event
---

## ポイント

- `(id: number) => void`：number を受け取り、何も返さない関数
- `void` は「戻り値を使わない」という意味
- props でコールバック（onDelete など）を受け取るときによく見る

## コード例

```tsx
type Props = {
  onDelete: (id: number) => void;
};

function UserRow({ onDelete }: Props) {
  return <button onClick={() => onDelete(1)}>削除</button>;
}
```

## 注意

> ⚠️ 引数の名前（id）は説明用。呼ぶ側の変数名と一致しなくてよい。
