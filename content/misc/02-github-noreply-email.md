---
title: GitHubのnoreplyメールアドレス
description: コミットに本物のメールアドレスを載せないための、GitHub専用アドレス。
tags: [github, git, セキュリティ]
created: 2026-12-14
updated: 2026-12-14
---

## 問題：コミットにはメールアドレスが残る

Gitのコミットには**作成者の名前とメールアドレス**が記録されます。公開リポジトリにpushすると、それを**誰でも見られる**状態になります。

```bash
git log --format="%an <%ae>"
# minaR0404 <本物のアドレス@example.com>
```

GitHub上でもコミットURLの末尾に `.patch` を付ければ確認できます。スパム業者に収集される原因になります。

## noreplyアドレスとは

GitHubがアカウントごとに発行する**コミット専用のアドレス**です。

```
12345678+ユーザー名@users.noreply.github.com
```

- 実在のメールボックスではないので、メールは届かない
- それでも**GitHubアカウントには紐づく**ので、アイコン表示や草（コントリビューション）にはちゃんと反映される

## 設定方法

### 1. GitHub側

Settings → Emails で次の2つをオンにします。

- **Keep my email addresses private** … noreplyアドレスもここで確認できる
- **Block command line pushes that expose my email** … 本物のアドレスが入ったコミットのpushを拒否してくれる

### 2. Git側

```bash
# 全リポジトリ共通にする場合
git config --global user.email "12345678+ユーザー名@users.noreply.github.com"

# このリポジトリだけの場合
git config user.email "12345678+ユーザー名@users.noreply.github.com"
```

## つまずきポイント

### 過去のコミットは変わらない

設定を変えても、**すでに作ったコミットのアドレスはそのまま**です。書き換えるには履歴の書き換え（rebase + force push）が必要です。

```bash
git rebase -r --root --exec "git commit --amend --no-edit --reset-author"
git push --force
```

### 書き換えても古いコミットが残ることがある

PRのタイムラインなどから古いコミットが参照されていると、GitHub上に残り続ける場合があります。**公開する前に設定しておく**のが一番安全です。

> 💡 非公開リポジトリに直接pushしているうちは表に出ないので、気づきにくいポイントです。
