---
title: フォーム入力
description: 入力値をstateで持ち、送信時に使う。
tags: [react, form]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/02-state-render/02-use-state
  - react/04-event-form/01-event
  - typescript/02-react-types/01-react-types
---

## ポイント

- `value` と `onChange` で入力値をstateと同期（**制御コンポーネント**）
- 送信は `<form onSubmit>` で受ける
- `e.preventDefault()` でページのリロードを止める

## コード例

```tsx
const [name, setName] = useState("");

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  console.log(name);
};

<form onSubmit={handleSubmit}>
  <input value={name} onChange={(e) => setName(e.target.value)} />
  <button>送信</button>
</form>;
```

## 注意

> ⚠️ 項目が多いときは React Hook Form などのライブラリを使うのが一般的。
