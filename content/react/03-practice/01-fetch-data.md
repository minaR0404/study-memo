---
title: APIからデータ取得
description: useEffect + fetch でデータを取ってきて表示する。
tags: [react, api]
created: 2026-12-14
updated: 2026-12-16
related:
  - react/02-hooks/02-use-effect
  - react/02-hooks/01-use-state
  - javascript/02-async/03-fetch
  - javascript/02-async/02-promise
  - react/01-basics/06-conditional
  - react/01-basics/04-list-key
  - typescript/02-reading-types/01-generics
  - nextjs/01-basics/03-server-client-components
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
