---
title: JSX
description: JavaScriptの中にHTMLのようなマークアップを書ける構文。
tags: [react, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## JSXとは

JavaScriptの中に**HTMLに似た見た目でUIを書ける構文**です。ビルド時に普通の関数呼び出しへ変換されます。

```tsx
const name = "Taro";
const element = <p className="greet">Hello, {name}</p>;
```

## HTMLとの違い

| HTML | JSX | 理由 |
| --- | --- | --- |
| `class` | `className` | `class` はJSの予約語のため |
| `for` | `htmlFor` | 同上 |
| `onclick` | `onClick` | イベント名はキャメルケース |
| `<img>` | `<img />` | タグは必ず閉じる |

## `{}` で式を埋め込む

`{}` の中には**値を返す式**なら何でも書けます。`if` 文は書けないので、三項演算子や `&&` を使います。

```tsx
<p>{isLoggedIn ? "ようこそ" : "ログインしてください"}</p>
{items.length > 0 && <List items={items} />}
```
