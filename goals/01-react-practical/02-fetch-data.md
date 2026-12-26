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
  - react/05-effect-data/01-use-effect
  - react/05-effect-data/02-fetch-data
  - javascript/02-async/03-fetch
  - javascript/02-async/02-async-await
  - javascript/02-async/01-promise
  - react/02-state-render/01-state
  - react/02-state-render/02-use-state
  - react/02-state-render/03-render
  - react/03-display/01-conditional
  - typescript/01-writing-types/06-generics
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
