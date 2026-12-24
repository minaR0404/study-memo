@AGENTS.md

# dig.（学習マップ）

- デザインテーマ: 白地に墨色の文字。差し色は青緑（`accent`）、強調は黄色の蛍光マーカー（`mark`）を要所だけ。色は `src/app/globals.css` の変数で管理

個人用の技術学習マップ。ユーザーはブラウザで閲覧するだけで、記事の追加・編集は主にエージェントが行う。

- 起動: `npm run dev` → http://localhost:3000
- **ノート**（`content/`）: 知識の置き場所。トピックごとのツリー
- **ゴール**（`goals/`）: 今の学習目標のチェックリスト。各項目からノートへリンクする

## ノート（content/）

### トピック構成

| フォルダ | トピック |
| --- | --- |
| `web/` | Web基礎（表示の流れ / HTTP / 認証 / CORS / レンダリング方式） |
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
- 章の中は**学ぶ順**（前提になる概念が先。関連するページは隣に置く）。途中に入れるときは番号を振り直し、`related` / `notes` のパスも全部直す
- 新しいフォルダには必ず `_index.md`（title）を置く
- トップレベルに `history` / `goals` / `search` / `api` という名前のフォルダは作らない（アプリのページと衝突する）

### ページのフォーマット（必ずこの型）

```markdown
---
title: useState
description: 一言で説明（1行。タイトルの下に表示される）
tags: [react, hooks]
created: YYYY-MM-DD   # 追加日。履歴ページに使う。変えない
updated: YYYY-MM-DD
related:              # 本文に出てくる語句のノート（content/ からのパス、.md なし）。下に「分からなければ」として並ぶ
  - react/01-basics/08-re-render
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
- 本文に別のノートの語句が出てきたら `related` に追加する。ノートがなければ先に作る

## ゴール（goals/）

```
goals/01-react-practical/
  index.md                 ← ゴールのタイトル + 本文に「クリアのイメージ」
  01-component-state.md    ← 項目（1項目 = 1ページ。並び順はファイル名の数字）
```

### 項目ページのフォーマット

```markdown
---
title: フォーム入力の扱い
scene: 案件でどんな場面で使うか（1文）
check:                        # 説明できるか確認する問いと答え（3つまで）
  - q: 入力値はどこに保存されている？
    a: state。onChange で更新する。
notes:                        # 関連ノート（content/ からのパス、.md なし）
  - react/03-practice/02-form
---

## 案件ではこう使う

（ゴールの完成イメージの一部として、実際に書くコードを1つ）
```

- q / a に `:` や `"` を含むときはクォートで囲む（YAMLが壊れる）
- 必要なノートがなければ、先にノートを作ってからリンクする
- ゴールが変わったら、ゴールを書き換えるか新しく作る。ノートは消さない
