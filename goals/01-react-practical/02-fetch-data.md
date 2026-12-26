---
title: useEffectとAPIからのデータ取得
scene: 画面を開いたら、ユーザー一覧をAPIから取ってきて表示する。
check:
  - q: 'useEffect の依存配列が [] だと、いつ実行される？'
    a: 最初の描画の後に1回だけ。
  - q: fetch した結果を、どうやって画面に出す？
    a: 結果を state に入れる。state が変わると再レンダリングされて表示される。
  - q: await は何を待っている？
    a: Promise（通信などの結果）が届くのを待っている。
notes:
  - react/effect-data/use-effect
  - react/effect-data/fetch-data
  - javascript/async/fetch
  - javascript/async/async-await
  - javascript/async/promise
  - react/state-render/state
  - react/state-render/use-state
  - react/state-render/render
  - react/display/conditional
  - typescript/writing-types/generics
---

## 案件ではこう使う

```tsx
function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // 最初の1回だけAPIを呼ぶ
  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/users");
      setUsers(await res.json());
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <p>読み込み中…</p>;
  return <UserList users={users} />;
}
```
