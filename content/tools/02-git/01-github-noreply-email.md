---
title: GitHubのnoreplyメール
description: コミットに本物のメールアドレスを載せないための専用アドレス。
tags: [github, git]
created: 2026-12-14
updated: 2026-12-14
---

## ポイント

- コミットにはメールアドレスが残り、**公開すると誰でも見られる**
- noreplyアドレスなら本物を隠せる（アカウントにはちゃんと紐づく）
- GitHubの Settings → Emails で確認・設定できる

## コード例

```bash
git config --global user.email "12345678+ユーザー名@users.noreply.github.com"
```

## 注意

> ⚠️ 過去のコミットは変わらない。**公開前に設定**しておくのが一番安全。
