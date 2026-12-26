---
title: パース
fullName: parse
description: 文字列を読み取って、プログラムで扱えるデータに変えること。
tags: [javascript]
created: 2026-12-26
updated: 2026-12-26
related:
  - javascript/values-functions/json
  - javascript/async/fetch
  - web/network/url
  - web/rendering/dom
---

## ポイント

- ただの文字列のままでは、中の値を取り出せない。**パースすると `user.name` のように使える**
- 逆に、データを文字列に戻すのは `JSON.stringify` など（シリアライズ）

| パースするもの | 結果 | 使うもの |
| --- | --- | --- |
| JSON | オブジェクト | `JSON.parse` / `res.json()` |
| URL | ドメインやパスなどの部品 | `new URL()` |
| HTML | DOM | ブラウザが自動で行う |

## コード例

```js
const text = '{"name":"Taro"}';
text.name; // undefined（まだ文字列）

const user = JSON.parse(text);
user.name; // "Taro"
```

## 注意

> ⚠️ 形が正しくないとエラーになる。`Unexpected token '<'` は、JSON のつもりで HTML（エラーページなど）をパースしたときによく出る。
