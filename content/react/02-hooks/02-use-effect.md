---
title: useEffect
description: レンダリングの後に「外の世界」と同期する処理を書くフック。
tags: [react, hooks]
created: 2026-12-14
updated: 2026-12-14
---

## useEffectとは

レンダリングの**後**に実行したい処理（副作用）を書くフックです。タイマーの設定、イベントの登録、外部システムとの同期などに使います。

```tsx
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(id); // クリーンアップ
}, []);
```

## 依存配列

| 書き方 | 実行タイミング |
| --- | --- |
| `useEffect(fn)` | 毎回のレンダリング後 |
| `useEffect(fn, [])` | 最初の1回だけ |
| `useEffect(fn, [a, b])` | `a` か `b` が変わったとき |

## 使わなくていい場面

**propsやstateから計算できる値**のためにuseEffectを使う必要はありません。レンダリング中にそのまま計算すれば十分です。

```tsx
// ❌ 不要なEffect
const [fullName, setFullName] = useState("");
useEffect(() => setFullName(first + " " + last), [first, last]);

// ✅ そのまま計算
const fullName = first + " " + last;
```

> 💡 迷ったら「これは外部システムとの同期か？」と考えます。違うなら、Effectはたぶん要りません。
