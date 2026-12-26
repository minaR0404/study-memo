---
title: CSS
fullName: Cascading Style Sheets
description: HTML の要素に、色・大きさ・配置などの見た目を付ける言語。
tags: [web, browser, css]
created: 2026-12-26
updated: 2026-12-26
related:
  - web/05-rendering/01-dom
  - web/05-rendering/03-browser-paint
  - react/01-component-jsx/02-jsx
---

## ポイント

- **セレクタ**で要素を選び、**プロパティ**で見た目を決める
- 同じ要素に指定が重なったら、より**具体的な**セレクタが勝つ。同じ強さなら後に書いた方
- 文字の色やサイズなどは、親から子へ引き継がれる

## コード例

```css
/* class="card" の要素に当てる */
.card {
  padding: 16px;
  color: #333;
}
```

## 注意

> ⚠️ 見た目が変わらないときは、開発者ツールの Styles を見る。**取り消し線**の指定は、他の指定に負けている。
