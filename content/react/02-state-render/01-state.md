---
title: state
description: コンポーネントが自分で持ち、変わると画面も変わる値。
tags: [react]
created: 2026-12-17
updated: 2026-12-26
related:
  - react/state-render/render
  - react/component-jsx/parent-child
  - react/state-render/use-state
  - react/state-render/re-render
  - react/component-jsx/props
  - react/component-jsx/component
  - react/event-form/event
  - react/display/conditional
  - react/component-jsx/fragment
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
