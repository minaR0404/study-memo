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
  - web/network/url
  - web/network/ip-address
  - web/network/dns
  - web/network/tcp
  - web/network/tls
  - web/network/certificate
  - web/network/https
  - web/http/http
  - web/http/request-response
  - web/rendering/dom
  - web/rendering/css
  - web/rendering/browser-paint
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
