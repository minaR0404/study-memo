---
title: state
description: コンポーネントが自分で持ち、変わると画面も変わる値。
tags: [react]
created: 2026-12-17
updated: 2026-12-17
related:
  - react/01-basics/07-render
  - react/01-basics/04-parent-child
  - react/02-hooks/01-use-state
  - react/01-basics/08-re-render
  - react/01-basics/05-props
  - react/01-basics/01-component
  - react/01-basics/09-event
  - react/01-basics/10-conditional
  - react/01-basics/03-fragment
---

## ポイント

- コンポーネントの**記憶**。入力値・開閉・取得したデータなど、時間とともに変わる値
- 更新すると**再レンダリング**され、画面に反映される
- props との違い

| | props | state |
| --- | --- | --- |
| 持ち主 | 親 | 自分 |
| 書き換え | できない | 更新関数で変える |

## コード例

```tsx
function Toggle() {
  const [open, setOpen] = useState(false); // open が state

  return (
    <>
      <button onClick={() => setOpen(!open)}>切り替え</button>
      {open && <p>中身</p>}
    </>
  );
}
```

## 注意

> ⚠️ 他の値から計算できるものは state にしない（例: 一覧と検索語があれば、絞り込み結果は毎回計算する）。
