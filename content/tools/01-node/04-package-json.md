---
title: package.json とロックファイル
description: プロジェクトに必要なパッケージと、コマンドの一覧。
tags: [npm, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/node/npm
  - tools/node/npm-install-ci
  - tools/node/npm-scripts
---

## ポイント

| 名前 | 中身 |
| --- | --- |
| `package.json` | 必要なパッケージと、バージョンの**範囲** |
| `package-lock.json` | 実際に入れた**正確な**バージョン |
| `node_modules/` | 入れたパッケージの本体 |

## コード例

```json
{
  "scripts": { "dev": "next dev" },
  "dependencies": { "react": "^19.0.0" },
  "devDependencies": { "typescript": "^5" }
}
```

## 注意

> ⚠️ `node_modules/` はGitに入れない。`package-lock.json` は入れる。
