---
title: 案件で通用するReact力
description: この5つを説明できればクリア。
created: '2026-12-14'
items:
  - title: コンポーネント・props・state（useState）
    done: false
    scene: 一覧の1行を UserRow という部品に切り出し、user を props で渡す。検索欄の入力値は state で持つ。
    check:
      - コンポーネントとは何？
      - props と state の違いは？
      - state を更新すると何が起きる？
    notes:
      - react/01-basics/01-component
      - react/01-basics/03-props
      - react/02-hooks/01-use-state
  - title: useEffectとAPIからのデータ取得
    done: false
    scene: 画面を開いたら、ユーザー一覧をAPIから取ってきて表示する。取得中は「読み込み中」を出す。
    check:
      - useEffect の依存配列が [] だと、いつ実行される？
      - fetch した結果を、どうやって画面に出す？
      - await は何を待っている？
    notes:
      - react/02-hooks/02-use-effect
      - javascript/02-async/01-async-await
      - react/03-practice/01-fetch-data
  - title: フォーム入力の扱い
    done: false
    scene: 新規登録画面で、名前とメールを入力して送信する。
    check:
      - 入力値はどこに保存されている？
      - value と onChange をセットで書くのはなぜ？
      - e.preventDefault() がないとどうなる？
    notes:
      - react/03-practice/02-form
  - title: TypeScriptの型が読める
    done: false
    scene: 既存コードの type User や props の型を見て、何が渡ってくるのか分かる。
    check:
      - "email?: string の ? の意味は？"
      - useState<User[]>([]) の User[] は何？
      - '"idle" | "loading" | "error" は何を表す？'
    notes:
      - typescript/01-basics/01-type-annotation
      - typescript/01-basics/02-type-and-interface
      - typescript/01-basics/03-union-type
      - typescript/02-reading-types/01-generics
      - typescript/02-reading-types/02-react-types
  - title: Next.jsの基本構成
    done: false
    scene: /users と /users/123 のページを、どこにファイルを置けば作れるか分かる。
    check:
      - /users/123 を表示するのはどのファイル？
      - page.tsx と layout.tsx の違いは？
      - '"use client" はいつ付ける？'
    notes:
      - nextjs/01-basics/01-project-structure
      - nextjs/01-basics/02-routing
      - nextjs/01-basics/03-server-client-components
---

## クリアのイメージ

案件でよくある**ユーザー管理画面**を、ノートを見ながら自力で作れる状態。

| 画面 | やること | 使う知識 |
| --- | --- | --- |
| /users | APIから一覧を取得して表示 | useEffect / fetch |
| /users | 検索欄で一覧を絞り込む | state / filter |
| /users/123 | 一覧から詳細ページへ | Next.js ルーティング |
| /users/new | 名前・メールを登録 | フォーム |
| 全体 | データの形を型で定義 | TypeScript |
