@AGENTS.md

# Study Map

個人用の技術学習マップ。ユーザーはブラウザで閲覧するだけで、記事の追加・編集は主にエージェントが行う。

- 起動: `npm run dev` → http://localhost:3000
- **ノート**（`content/`）: 知識の置き場所。トピックごとのツリー
- **ゴール**（`goals/`）: 今の学習目標のチェックリスト。各項目からノートへリンクする

## ノート（content/）

### トピック構成

| フォルダ | トピック |
| --- | --- |
| `web/` | Web基礎（HTML / CSS / ブラウザ） |
| `javascript/` | JavaScript |
| `typescript/` | TypeScript |
| `react/` | React |
| `nextjs/` | Next.js |
| `tools/` | 開発ツール（npm / Git / GitHub など） |
| `misc/` | その他（分類に迷うものの一時置き場） |

### フォルダ構成 = 階層

```
content/react/            ← トピック（_index.md の order で並ぶ）
  _index.md
  01-basics/              ← 章
    _index.md
    01-component.md       ← ページ
```

- フォルダ名・ファイル名は**半角英小文字とハイフン**（URLになる）。表示名は frontmatter の `title`
- 並び順はファイル名先頭の数字（`01-`）。トピックだけは `_index.md` の `order`
- 新しいフォルダには必ず `_index.md`（title）を置く
- トップレベルに `history` / `goals` / `api` という名前のフォルダは作らない（アプリのページと衝突する）

### ページのフォーマット（必ずこの型）

```markdown
---
title: useState
description: 一言で説明（1行。タイトルの下に表示される）
tags: [react, hooks]
created: YYYY-MM-DD   # 追加日。履歴ページに使う。変えない
updated: YYYY-MM-DD
---

## ポイント

- 3つまで

## コード例

（コードブロック1つ。最小限）

## 注意

> ⚠️ 1つだけ
```

### 文章のスタイル

- **短く・シンプルに**。重要なポイントだけ。長い説明は書かない
- 1ページ1概念。書くことが多くなったらページを分ける
- 必要なら表を使ってよい（ポイント内）
- description に `` ` `` を使わない（YAMLが壊れる）
- コードブロックには言語（`tsx`, `ts`, `js`, `bash`）を付ける
- 編集したら `updated` を更新。ユーザーが書き足した部分は消さない

## ゴール（goals/）

```markdown
---
title: 案件で通用するReact力
description: この5つを説明できればクリア。
created: YYYY-MM-DD
items:
  - title: フォーム入力の扱い
    done: false              # ブラウザのチェックボックスで切り替わる
    scene: 案件でどんな場面で使うか（1文）
    check:                   # 説明できるか確認する問い（3つまで）
      - 入力値はどこに保存されている？
    notes:
      - react/03-practice/02-form   # content/ からのパス（.md なし）
---
```

- 本文には「クリアのイメージ」（何が作れたらクリアか）を短く書く
- check に `:` や `"` を含むときはクォートで囲む（YAMLが壊れる）
- ゴールの項目に必要なノートがなければ、先にノートを作ってからリンクする
- ゴールが変わったら、ゴールファイルを書き換えるか新しく作る。ノートは消さない
