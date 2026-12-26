---
title: state
description: コンポーネントが自分で持ち、変わると画面も変わる値。
tags: [react]
created: 2026-12-17
updated: 2026-12-26
related:
  - react/02-state-render/03-render
  - react/01-component-jsx/04-parent-child
  - react/02-state-render/02-use-state
  - react/02-state-render/04-re-render
  - react/01-component-jsx/05-props
  - react/01-component-jsx/01-component
  - react/04-event-form/01-event
  - react/03-display/01-conditional
  - react/01-component-jsx/03-fragment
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
