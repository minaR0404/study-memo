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
  - web/01-network/01-url
  - web/01-network/02-ip-address
  - web/01-network/03-dns
  - web/01-network/04-tcp
  - web/01-network/05-tls
  - web/01-network/06-certificate
  - web/01-network/07-https
  - web/02-http/01-http
  - web/02-http/02-request-response
  - web/05-rendering/01-dom
  - web/05-rendering/02-css
  - web/05-rendering/03-browser-paint
---

## 流れ

| 順 | やること |
| --- | --- |
| 1 | **DNS** でドメインからサーバーのIPアドレスを調べる |
| 2 | サーバーと**通信**をつなぐ（TCP、HTTPS なら暗号化も） |
| 3 | ブラウザが**リクエスト**を送る |
| 4 | サーバーが**レスポンス**（HTML など）を返す |
| 5 | ブラウザが HTML を読んで**画面を描画**する |

## 案件ではこう使う

```bash
# どの段階で止まっているかを、上から順に確認する
nslookup example.com        # DNS：IPアドレスが返るか
curl -I https://example.com # 通信〜レスポンス：ステータスが返るか
# ここまで問題なければ、ブラウザの Console で描画や JS のエラーを見る
```
