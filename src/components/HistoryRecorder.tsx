"use client";
import { useEffect } from "react";

export type HistoryItem = { t: number; category: string; area: string; price: number | null; top: string };

/** Menyimpan riwayat pencarian di localStorage browser. */
export default function HistoryRecorder({ item }: { item: Omit<HistoryItem, "t"> }) {
  useEffect(() => {
    try {
      const list: HistoryItem[] = JSON.parse(localStorage.getItem("cafematch-history") || "[]");
      list.unshift({ t: Date.now(), ...item });
      localStorage.setItem("cafematch-history", JSON.stringify(list.slice(0, 50)));
    } catch {}
  }, [item.category, item.area, item.price, item.top]);
  return null;
}
