---
title: フォーム入力の扱い
scene: 新規登録画面で、名前とメールを入力して送信する。
check:
  - q: 入力値はどこに保存されている？
    a: state。input の value に state を渡し、入力のたびに onChange で更新する。
  - q: value と onChange をセットで書くのはなぜ？
    a: 入力値を常に state と一致させるため（制御コンポーネント）。
  - q: e.preventDefault() がないとどうなる？
    a: フォーム送信でページがリロードされ、入力内容が消える。
notes:
  - react/04-event-form/02-form
  - react/02-state-render/01-state
  - react/02-state-render/02-use-state
  - react/04-event-form/01-event
  - javascript/02-async/03-fetch
  - javascript/01-values-functions/05-json
  - javascript/02-async/02-async-await
  - typescript/02-react-types/01-react-types
---

## 案件ではこう使う

```tsx
function NewUserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // リロードを止める
    await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <button>登録</button>
    </form>
  );
}
```
