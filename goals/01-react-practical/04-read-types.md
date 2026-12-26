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
  - typescript/01-writing-types/01-type-annotation
  - typescript/01-writing-types/02-type-and-interface
  - typescript/01-writing-types/04-optional
  - typescript/01-writing-types/03-union-type
  - typescript/01-writing-types/05-function-type
  - typescript/01-writing-types/06-generics
  - typescript/02-react-types/01-react-types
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
