---
title: 配列メソッド
description: map / filter / find など、Reactで頻出する配列操作。
tags: [javascript, 基礎]
created: 2026-12-14
updated: 2026-12-14
---

## よく使うメソッド

```js
const nums = [1, 2, 3, 4];

nums.map((n) => n * 2); // [2, 4, 6, 8]  各要素を変換
nums.filter((n) => n % 2 === 0); // [2, 4]  条件に合うものだけ
nums.find((n) => n > 2); // 3  最初に見つかった1つ
nums.some((n) => n > 3); // true  1つでも条件を満たすか
nums.reduce((sum, n) => sum + n, 0); // 10  1つの値に集約
```

## Reactでの使い方

リスト表示には `map` を使います。各要素には**一意な `key`** が必要です。

```tsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.title}</li>
  ))}
</ul>
```

## 元の配列を変更しない

`map` や `filter` は**新しい配列を返す**ので、Reactの状態更新と相性が良いです。逆に `push` や `sort` は元の配列を書き換えるので注意しましょう。
