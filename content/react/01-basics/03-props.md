---
title: props
description: 親コンポーネントから子コンポーネントへ値を渡す仕組み。
tags: [react, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## propsとは

**親から子へ渡す引数**のことです。子コンポーネントは受け取った値を使って表示を変えます。

```tsx
type Props = { name: string; age?: number };

function Profile({ name, age = 20 }: Props) {
  return <p>{name}（{age}歳）</p>;
}

<Profile name="Hanako" age={25} />;
```

## ポイント

- propsは**読み取り専用**。子の側で書き換えてはいけない
- 文字列以外の値は `{}` で渡す（`age={25}`）
- タグの間に書いた要素は `children` という名前のpropsで受け取れる

```tsx
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}
```
