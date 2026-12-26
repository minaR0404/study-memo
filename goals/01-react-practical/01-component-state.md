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
  - react/01-component-jsx/01-component
  - react/01-component-jsx/02-jsx
  - react/01-component-jsx/05-props
  - react/01-component-jsx/04-parent-child
  - react/02-state-render/01-state
  - react/02-state-render/02-use-state
  - react/02-state-render/03-render
  - react/02-state-render/04-re-render
  - react/04-event-form/01-event
  - react/03-display/02-list-key
  - javascript/01-values-functions/02-array-methods
  - javascript/01-values-functions/04-destructuring
  - javascript/01-values-functions/03-arrow-function
  - react/01-component-jsx/03-fragment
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
