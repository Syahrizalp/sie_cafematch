import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";
import type { Cafe } from "./types";

let cache: Cafe[] | null = null;

async function fromMysql(): Promise<Cafe[]> {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "cafematch",
  });
  try {
    const [rows] = await conn.query("SELECT * FROM cafes ORDER BY name");
    return (rows as Record<string, any>[]).map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      area: r.area,
      address: r.address ?? "",
      rating: Number(r.rating),
      reviewCount: r.review_count,
      ratingBayes: Number(r.rating_bayes),
      lat: Number(r.latitude),
      lng: Number(r.longitude),
      hours: r.opening_hours ?? "",
      priceRange: r.price_range ?? "",
      priceVec: [r.price_vec1, r.price_vec2, r.price_vec3, r.price_vec4].map(Number),
      priceImputed: !!r.price_imputed,
      mapsUrl: r.maps_url ?? "",
    }));
  } finally {
    await conn.end();
  }
}

/** MySQL bila DB_HOST diisi, jika tidak memakai data/cafes.json. */
export async function getCafes(): Promise<Cafe[]> {
  if (cache) return cache;
  if (process.env.DB_HOST) {
    cache = await fromMysql();
  } else {
    cache = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "cafes.json"), "utf8"));
  }
  return cache!;
}
