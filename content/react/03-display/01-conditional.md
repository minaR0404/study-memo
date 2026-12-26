---
title: 条件付き表示
description: 状態によって表示を切り替える。
tags: [react]
created: 2026-12-16
updated: 2026-12-26
related:
  - react/01-component-jsx/02-jsx
  - react/05-effect-data/02-fetch-data
---

## ポイント

- 早めに `return` すると、それ以降を表示しない
- JSX の中では三項演算子 `? :` か `&&`
- 「読み込み中」「エラー」の表示でよく使う

## コード例

```tsx
if (loading) return <p>読み込み中…</p>;

return (
  <div>
    {error && <p>エラーが起きました</p>}
    {users.length > 0 ? <UserList users={users} /> : <p>0件</p>}
  </div>
);
```

## 注意

> ⚠️ `{count && ...}` は count が 0 のとき「0」が表示される。`count > 0 &&` と書く。
