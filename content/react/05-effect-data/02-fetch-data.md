---
title: APIからデータ取得
description: useEffect + fetch でデータを取ってきて表示する。
tags: [react, api]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/05-effect-data/01-use-effect
  - react/02-state-render/02-use-state
  - javascript/02-async/03-fetch
  - javascript/02-async/01-promise
  - react/03-display/01-conditional
  - react/03-display/02-list-key
  - typescript/01-writing-types/06-generics
  - nextjs/03-server-client/01-server-client-components
---

## ポイント

- **useEffect** の中で `fetch` する
- 結果は **useState** に入れて表示
- 「読み込み中」「エラー」の状態も持つ

## コード例

```tsx
const [users, setUsers] = useState<User[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch("/api/users")
    .then((res) => res.json())
    .then((data) => setUsers(data))
    .finally(() => setLoading(false));
}, []);

if (loading) return <p>読み込み中…</p>;
return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
```

## 注意

> ⚠️ Next.jsならServer Componentで直接 `await fetch()` する方が簡単。
