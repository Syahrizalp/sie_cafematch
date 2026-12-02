/**
 * Content-Based Filtering + Cosine Similarity.
 * Vektor kafe (11 dimensi): kategori (2, one-hot) + area (5, one-hot) + harga (4 interval).
 * Vektor preferensi dibuat dengan format sama, hanya pada kriteria yang dipilih.
 */
import type { Cafe, Preference, Result } from "./types";

export const CATS = ["Kedai Kopi", "Kafe"];
export const AREAS = ["Surabaya Barat", "Surabaya Pusat", "Surabaya Selatan", "Surabaya Timur", "Surabaya Utara"];
export const PRICE_LABELS = ["≤ Rp25.000", "Rp25.000–Rp50.000", "Rp50.000–Rp100.000", "> Rp100.000"];

export function cafeVector(c: Cafe): number[] {
  return [
    ...CATS.map((k) => (c.category === k ? 1 : 0)),
    ...AREAS.map((k) => (c.area === k ? 1 : 0)),
    ...c.priceVec,
  ];
}

export function userVector(p: Preference): { mask: boolean[]; vec: number[] } {
  const mask = new Array(11).fill(false);
  const vec = new Array(11).fill(0);
  if (p.category && CATS.includes(p.category)) {
    for (let i = 0; i < 2; i++) mask[i] = true;
    vec[CATS.indexOf(p.category)] = 1;
  }
  if (p.area && AREAS.includes(p.area)) {
    for (let i = 2; i < 7; i++) mask[i] = true;
    vec[2 + AREAS.indexOf(p.area)] = 1;
  }
  if (p.price !== undefined && p.price >= 0 && p.price <= 3) {
    for (let i = 7; i < 11; i++) mask[i] = true;
    vec[7 + p.price] = 1;
  }
  return { mask, vec };
}

export function cosine(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

export function recommend(cafes: Cafe[], pref: Preference, topN = 12): Result[] {
  const { mask, vec } = userVector(pref);
  const active = mask.some(Boolean);
  const u = vec.filter((_, i) => mask[i]);

  const scored = cafes.map((c): Result => {
    const v = cafeVector(c);
    const score = active ? cosine(u, v.filter((_, i) => mask[i])) : 1;
    const top = c.priceVec.indexOf(Math.max(...c.priceVec));
    return {
      ...c,
      score,
      scorePct: Math.round(score * 100),
      catMatch: !!pref.category && c.category === pref.category,
      areaMatch: !!pref.area && c.area === pref.area,
      priceMatch: pref.price !== undefined && !c.priceImputed && top === pref.price,
    };
  });

  scored.sort((a, b) => {
    const d = Math.round(b.score * 1e6) - Math.round(a.score * 1e6);
    return d !== 0 ? d : b.ratingBayes - a.ratingBayes;
  });
  return scored.slice(0, topN);
}
