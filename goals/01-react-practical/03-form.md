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
  - react/event-form/form
  - react/state-render/state
  - react/state-render/use-state
  - react/event-form/event
  - javascript/async/fetch
  - javascript/values-functions/json
  - javascript/async/async-await
  - typescript/react-types/react-types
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
