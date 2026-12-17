"use client";

import { useState, useSyncExternalStore } from "react";

const KEY = "dig:sidebar-width";
export const DEFAULT_WIDTH = 256;
const MIN = 200;
const MAX = 480;

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function read() {
  const v = Number(localStorage.getItem(KEY));
  return v ? clamp(v) : DEFAULT_WIDTH;
}

function save(w: number) {
  if (w === DEFAULT_WIDTH) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, String(w));
  listeners.forEach((l) => l());
}

const clamp = (w: number) => Math.round(Math.min(MAX, Math.max(MIN, w)));

/** サイドバーの幅。ドラッグ中は state、離したら localStorage に保存 */
export function useSidebarWidth() {
  const stored = useSyncExternalStore(subscribe, read, () => DEFAULT_WIDTH);
  const [dragging, setDragging] = useState<number | null>(null);
  const width = dragging ?? stored;

  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = width;
    let current = startW;
    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const move = (ev: PointerEvent) => {
      current = clamp(startW + ev.clientX - startX);
      setDragging(current);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.style.cursor = prevCursor;
      document.body.style.userSelect = "";
      save(current);
      setDragging(null);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return { width, dragging: dragging !== null, startDrag, reset: () => save(DEFAULT_WIDTH) };
}
