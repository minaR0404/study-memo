---
title: コンポーネント
description: UIを部品に分けて組み立てる、Reactの基本単位。
tags: [react, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## コンポーネントとは

**UIの一部分を返す関数**のことです。ボタンやヘッダーなど、画面を小さな部品に分けて作り、それを組み合わせて画面全体を作ります。

```tsx
function Greeting() {
  return <h1>こんにちは！</h1>;
}

export default function App() {
  return (
    <main>
      <Greeting />
      <Greeting />
    </main>
  );
}
```

## ルール

- 名前は**大文字で始める**（`greeting` だとHTMLタグ扱いになる）
- 返せるルート要素は1つだけ。複数返したいときは `<>...</>`（Fragment）で包む
- 同じ入力（props / state）なら同じ見た目を返す、**純粋な関数**として書く

> 💡 「部品をどこで区切るか」に正解はありません。繰り返し出てくるもの、責務がはっきりしているものから切り出すのが目安です。
