---
title: useEffect
description: 描画の後に、外部とやりとりする処理を書く。
tags: [react, hooks]
created: 2026-12-14
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - react/02-state-render/02-use-state
  - react/05-effect-data/02-fetch-data
---

## ポイント

- 描画が終わった**後**に実行される
- 第2引数（依存配列）で実行タイミングを決める
- `return` で後片付け（クリーンアップ）を書ける

| 依存配列 | 実行タイミング |
| --- | --- |
| `[]` | 最初の1回 |
| `[a]` | `a` が変わったとき |
| なし | 毎回 |

## コード例

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);
```

## 注意

> ⚠️ propsやstateから計算できる値に使わない。そのまま計算すればいい。
