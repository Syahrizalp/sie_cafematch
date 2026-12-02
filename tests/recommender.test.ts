import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../src/lib/recommender.ts";

const base = { address: "", rating: 4.5, reviewCount: 10, lat: -7.3, lng: 112.7, hours: "", priceRange: "", priceImputed: false, mapsUrl: "" };
const cafes = [
  { ...base, id: 1, name: "A", category: "Kedai Kopi", area: "Surabaya Barat", ratingBayes: 4.5, priceVec: [0, 1, 0, 0] },
  { ...base, id: 2, name: "B", category: "Kedai Kopi", area: "Surabaya Barat", ratingBayes: 4.9, priceVec: [0, 0, 0, 1] },
  { ...base, id: 3, name: "C", category: "Kafe", area: "Surabaya Utara", ratingBayes: 4.9, priceVec: [1, 0, 0, 0] },
];

test("kecocokan penuh di urutan pertama", () => {
  const r = recommend(cafes, { category: "Kedai Kopi", area: "Surabaya Barat", price: 1 });
  assert.equal(r[0].name, "A");
  assert.equal(r[0].scorePct, 100);
});

test("kecocokan sebagian lebih tinggi dari tidak cocok", () => {
  const r = recommend(cafes, { category: "Kedai Kopi", area: "Surabaya Barat", price: 1 });
  assert.deepEqual(r.map((x) => x.name), ["A", "B", "C"]);
});

test("tanpa filter semua 100%", () => {
  assert.equal(recommend(cafes, {})[0].scorePct, 100);
});
