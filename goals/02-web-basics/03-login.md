---
title: Cookie・セッション・認証
scene: 管理画面にログインし、ページを移動してもログインしたままにする。
check:
  - q: ページを移動してもログインしたままなのはなぜ？
    a: Cookie がリクエストのたびに自動で送られ、サーバーが誰かを判断できるから。
  - q: セッション方式では、ログイン情報はどこにある？
    a: サーバー側。ブラウザの Cookie には ID だけを入れる。
  - q: セッションとトークン（JWT）の違いは？
    a: セッションは情報をサーバーに保存する。JWT はトークン自体に情報が入っている。
notes:
  - web/02-http/06-cookie
  - web/03-auth/01-session
  - web/03-auth/02-token
  - web/02-http/05-header
  - web/03-auth/03-authorization
  - web/03-auth/04-oauth
---

## 案件ではこう使う

```tsx
// Next.js：Cookie の ID から、ログイン中のユーザーを調べる
export default async function UsersPage() {
  const sessionId = (await cookies()).get("session_id")?.value;
  const user = await findUserBySession(sessionId);

  if (!user) redirect("/login"); // 未ログインならログイン画面へ
  return <p>{user.name} でログイン中</p>;
}
```
