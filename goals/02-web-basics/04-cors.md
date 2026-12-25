---
title: CORS
scene: 画面（localhost:3000）から別サーバーの API（localhost:8080）を呼んだら、ブラウザでエラーが出た。
check:
  - q: CORS エラーを出しているのは誰？
    a: ブラウザ。別オリジンのレスポンスを、許可なしに JS へ渡さないようにしている。
  - q: 直すのはフロントとサーバーのどちら？
    a: サーバー側。Access-Control-Allow-Origin ヘッダーで許可する。
  - q: localhost:3000 と localhost:8080 は同じオリジン？
    a: 違う。ポートが違えば別オリジンになる。
notes:
  - web/04-security/01-origin
  - web/04-security/02-cors
  - web/01-network/01-url
  - web/02-http/04-header
  - web/04-security/04-csrf
---

## 案件ではこう使う

```ts
// API サーバー側（localhost:8080）で、画面のオリジンを許可する
export async function GET() {
  const users = await getUsers();
  return Response.json(users, {
    headers: { "Access-Control-Allow-Origin": "http://localhost:3000" },
  });
}
```
