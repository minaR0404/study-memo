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
  - react/component-jsx/component
  - react/component-jsx/jsx
  - react/component-jsx/props
  - react/component-jsx/parent-child
  - react/state-render/state
  - react/state-render/use-state
  - react/state-render/render
  - react/state-render/re-render
  - react/event-form/event
  - react/display/list-key
  - javascript/values-functions/array-methods
  - javascript/values-functions/destructuring
  - javascript/values-functions/arrow-function
  - react/component-jsx/fragment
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
