---
title: npm install と npm ci
description: どちらもパッケージを入れるコマンド。追加・更新か、そのまま再現かの違い。
tags: [npm, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/01-node/04-package-json
  - tools/01-node/03-npm
---

## ポイント

- `npm install`：追加や更新に使う。ロックファイルが**書き換わることがある**
- `npm ci`：ロックファイル**どおり**に入れる。書き換えない
- clone した直後は `npm ci` が確実

## コード例

```bash
git clone https://github.com/ユーザー名/my-app.git
cd my-app
npm ci
npm run dev
```

## 注意

> ⚠️ `npm ci` は `node_modules/` を一度消して入れ直す。ロックファイルがないとエラーになる。
