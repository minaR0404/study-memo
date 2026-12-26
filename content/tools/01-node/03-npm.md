---
title: npm（パッケージマネージャー）
description: 他の人が作った部品（パッケージ）を入れて、管理する道具。
tags: [npm, ツール]
created: 2026-12-26
updated: 2026-12-26
related:
  - tools/01-node/01-nodejs
  - tools/01-node/04-package-json
  - tools/01-node/05-npm-install-ci
---

## ポイント

- ReactもNext.jsも**パッケージ**。npm で入れる
- **Node.jsに付いてくる**ので、別に入れなくていい
- 同じ役割の道具に **yarn** / **pnpm** がある

## コード例

```bash
npm install dayjs      # パッケージを追加
npm uninstall dayjs    # 削除
```

## 注意

> ⚠️ 1つのプロジェクトで npm と yarn などを混ぜない。`package-lock.json` があれば npm を使う。
