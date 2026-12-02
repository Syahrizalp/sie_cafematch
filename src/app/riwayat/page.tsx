"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HistoryItem } from "@/components/HistoryRecorder";

const PRICE = ["≤ Rp25rb", "Rp25–50rb", "Rp50–100rb", "> Rp100rb"];

function repeatHref(h: HistoryItem) {
  const u = new URLSearchParams();
  if (h.category) u.set("category", h.category);
  if (h.area) u.set("area", h.area);
  if (h.price !== null) u.set("price", String(h.price));
  u.set("go", "1");
  return `/?${u}`;
}

export default function History() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("cafematch-history") || "[]")); } catch {}
  }, []);

  const clear = () => {
    try { localStorage.removeItem("cafematch-history"); } catch {}
    setItems([]);
  };

  return (
    <>
      <div className="page-head compact hist-head">
        <h1 className="page-title">Riwayat pencarian</h1>
        {items.length > 0 && <button className="btn ghost small" onClick={clear}>Hapus riwayat</button>}
      </div>

      {items.length ? (
        <ul className="hist-list">
          {items.map((h) => (
            <li key={h.t} className="hist">
              <div>
                <time dateTime={new Date(h.t).toISOString()}>{new Date(h.t).toLocaleString("id-ID")}</time>
                <ul className="tags">
                  <li className="tag">{h.category || "Semua jenis"}</li>
                  <li className="tag">{h.area || "Semua area"}</li>
                  <li className="tag">{h.price === null ? "Semua harga" : PRICE[h.price]}</li>
                </ul>
                {h.top && <p className="top">Teratas: <b>{h.top}</b></p>}
              </div>
              <Link className="btn ghost small" href={repeatHref(h)}>Cari lagi</Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <h2>Belum ada riwayat</h2>
          <p>Pencarianmu akan muncul di sini. Riwayat hanya tersimpan di browser ini.</p>
          <Link className="btn small" href="/">Cari kafe</Link>
        </div>
      )}
    </>
  );
}
