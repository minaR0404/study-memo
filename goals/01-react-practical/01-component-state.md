---
title: コンポーネント・props・state
scene: 一覧の1行を部品に切り出し、検索欄の入力値を state で持つ。
check:
  - q: コンポーネントとは何？
    a: JSXを返す関数。画面を部品に分けて、組み合わせて作る。
  - q: props と state の違いは？
    a: props は親から受け取る値（読み取り専用）。state は自分で持って更新する値。
  - q: state を更新すると何が起きる？
    a: コンポーネントが再レンダリングされ、画面が新しい値で描き直される。
notes:
  - react/01-basics/01-component
  - react/01-basics/02-jsx
  - react/01-basics/03-props
  - react/01-basics/10-parent-child
  - react/01-basics/09-state
  - react/02-hooks/01-use-state
  - react/01-basics/11-render
  - react/01-basics/07-rendering
  - react/01-basics/05-event
  - react/01-basics/04-list-key
  - javascript/01-basics/02-array-methods
  - javascript/01-basics/04-destructuring
  - javascript/01-basics/03-arrow-function
  - react/01-basics/08-fragment
---

## 案件ではこう使う

```tsx
// 1行分の部品。user は親から props で受け取る
function UserRow({ user }: { user: User }) {
  return <li>{user.name}</li>;
}

function UserList({ users }: { users: User[] }) {
  // 検索欄の入力値は state で持つ
  const [keyword, setKeyword] = useState("");
  const filtered = users.filter((u) => u.name.includes(keyword));

  return (
    <>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <ul>
        {filtered.map((u) => <UserRow key={u.id} user={u} />)}
      </ul>
    </>
  );
}
```
