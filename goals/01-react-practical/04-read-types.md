---
title: TypeScriptの型が読める
scene: 既存コードの型を見て、何が渡ってくるのか分かる。
check:
  - q: "email?: string の ? の意味は？"
    a: 省略してもいい（undefined の可能性がある）という意味。
  - q: useState<User[]>([]) の User[] は何？
    a: この state の型。User の配列を入れる、という指定。
  - q: '"idle" | "loading" | "error" は何を表す？'
    a: この3つの文字列のどれか1つだけ入る、という型（ユニオン型）。
notes:
  - typescript/writing-types/type-annotation
  - typescript/writing-types/type-and-interface
  - typescript/writing-types/optional
  - typescript/writing-types/union-type
  - typescript/writing-types/function-type
  - typescript/writing-types/generics
  - typescript/react-types/react-types
---

## 案件ではこう使う

```ts
// APIから返ってくるユーザーの形
type User = {
  id: number;
  name: string;
  email?: string; // ない場合もある
};

// 画面の状態
type Status = "idle" | "loading" | "error";

// props の型
type Props = {
  user: User;
  onDelete: (id: number) => void; // id を受け取る関数
};
```
