---
title: Node.js
description: JavaScriptを、ブラウザの外（PCやサーバー）で動かすためのソフト。
tags: [node, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/01-node/02-nvm
  - tools/01-node/03-npm
---

## ポイント

- もともとJSは**ブラウザの中**でしか動かなかった
- Next.jsの開発サーバーもJSなので、動かすのに**Node.jsが必要**
- `node ファイル名` でJSを実行できる

## コード例

```bash
node -v        # バージョンを確認
node hello.js  # JSファイルを実行
```

## 注意

> ⚠️ ブラウザの機能（`window` や `document`）は、Node.jsでは使えない。
