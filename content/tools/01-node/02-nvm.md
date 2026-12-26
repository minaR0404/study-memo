---
title: nvm
fullName: Node Version Manager
description: Node.jsのバージョンを入れて、切り替える道具。
tags: [node, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/01-node/01-nodejs
---

## ポイント

- 案件ごとに必要なNode.jsの**バージョンが違う**ことがある
- nvm なら複数入れておいて、切り替えられる
- `.nvmrc` にバージョンを書いておくと、`nvm use` だけで揃う

## コード例

```bash
nvm install 24  # Node.js 24 を入れる
nvm use 24      # 24 に切り替える
nvm ls          # 入っているバージョンの一覧
```

## 注意

> ⚠️ `nvm use` は今のターミナルだけに効く。普段使うものは `nvm alias default 24` で決めておく。
