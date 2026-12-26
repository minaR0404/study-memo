---
title: npm run（スクリプト）
description: package.json に登録したコマンドを、短い名前で実行する。
tags: [npm, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/01-node/04-package-json
  - tools/01-node/01-nodejs
---

## ポイント

- `npm run dev` の正体は、`scripts` の `dev` に書かれたコマンド
- 開発は `dev`、公開用に組み立てるのは `build` が定番
- 初めてのプロジェクトは、まず `scripts` を見れば使えるコマンドがわかる

## コード例

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

## 注意

> ⚠️ `npm run dev` は動き続ける。止めるときは `Ctrl + C`。
