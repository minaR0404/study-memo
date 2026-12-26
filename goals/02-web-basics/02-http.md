---
title: HTTPの基本
scene: ユーザー登録の API がエラーになったとき、Network タブを見て原因の見当をつける。
check:
  - q: GET と POST の違いは？
    a: GET はデータの取得、POST は作成などデータの送信に使う。
  - q: 404 と 500 の違いは？
    a: 404 は指定した先が見つからない（送った側の問題）。500 はサーバーの中で起きたエラー。
  - q: Content-Type ヘッダーは何のため？
    a: ボディの種類（JSON など）を相手に伝えるため。
notes:
  - web/http/http
  - web/http/method
  - web/http/status-code
  - web/http/error-status
  - web/http/header
  - web/http/request-response
  - javascript/async/fetch
  - javascript/values-functions/json
  - web/http/rest
  - web/http/cache
---

## 案件ではこう使う

```ts
const res = await fetch("/api/users", {
  method: "POST", // メソッド：作成
  headers: { "Content-Type": "application/json" }, // ヘッダー：中身は JSON
  body: JSON.stringify({ name, email }),
});

if (res.status === 400) alert("入力内容を確認してください"); // 送った側の問題
if (res.status >= 500) alert("時間をおいて試してください"); // サーバー側の問題
```
