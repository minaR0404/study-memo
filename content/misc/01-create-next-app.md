---
title: create-next-app
description: Next.jsプロジェクトの雛形を一発で作る公式ツール。
tags: [nextjs, ツール]
created: 2026-12-14
updated: 2026-12-14
---

## 何をするツールか

**Next.jsの新規プロジェクトを作る公式のCLIツール**です。次のことをまとめてやってくれます。

- フォルダ構成と設定ファイルの作成（TypeScript / Tailwind / ESLint など）
- 必要なパッケージのインストール
- `git init` と最初のコミット（`Initial commit from Create Next App`）

```bash
npx create-next-app@latest my-app
```

## 最初のコミットについて

GitHubにpushしたときに入っている最初のコミットは、GitHubが作ったものではなく、**このツールが自動で作ったもの**です。

- すでにGitリポジトリの中で実行した場合は `git init` をしないので、コミットは作られない
- 「フレームワークの優先順位」があるわけではなく、**最初に `git init` したツールのコミットが残るだけ**

## 似たようなツール

| ツール | 用途 |
| --- | --- |
| `npx create-next-app` | Next.js |
| `npm create vite@latest` | Vite（React / Vue など） |
| `npm create astro@latest` | Astro |

> 💡 こういう雛形生成ツールは「スキャフォールディング（scaffolding）ツール」と呼ばれます。
