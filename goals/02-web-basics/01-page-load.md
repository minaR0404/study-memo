---
title: URLを開いてから表示されるまで
scene: 「ページが表示されない」と言われたとき、どの段階で止まっているかを切り分ける。
check:
  - q: URLを開いてから表示されるまでの流れは？
    a: DNS → 通信 → リクエスト → レスポンス → 画面描画。
  - q: DNS は何をしている？
    a: ドメイン名から、サーバーのIPアドレスを調べている。
  - q: HTML を受け取った後、ブラウザは何をする？
    a: HTML から DOM を作り、CSS を当てて画面に描画する。
notes:
  - web/01-flow/01-overview
  - web/01-flow/02-url
  - web/01-flow/03-dns
  - web/01-flow/04-request-response
  - web/01-flow/05-browser-paint
---

## 案件ではこう使う

```bash
# どの段階で止まっているかを、上から順に確認する
nslookup example.com        # DNS：IPアドレスが返るか
curl -I https://example.com # 通信〜レスポンス：ステータスが返るか
# ここまで問題なければ、ブラウザの Console で描画や JS のエラーを見る
```
