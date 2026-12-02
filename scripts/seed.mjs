// Impor data/cafes.json ke MySQL: npm run seed
import fs from "node:fs";
import mysql from "mysql2/promise";
import { loadEnvFile } from "node:process";

try { loadEnvFile(".env"); } catch {}

const cafes = JSON.parse(fs.readFileSync("data/cafes.json", "utf8"));
const conn = await mysql.createConnection({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  multipleStatements: true,
});
await conn.query(fs.readFileSync("scripts/schema.sql", "utf8"));
await conn.query("TRUNCATE TABLE cafes");
const rows = cafes.map((c) => [
  c.name, c.category, c.area, c.address, c.rating, c.reviewCount, c.ratingBayes, c.lat, c.lng,
  c.hours, c.priceRange, ...c.priceVec, c.priceImputed ? 1 : 0, c.mapsUrl,
]);
await conn.query(
  `INSERT INTO cafes (name, category, area, address, rating, review_count, rating_bayes, latitude, longitude,
    opening_hours, price_range, price_vec1, price_vec2, price_vec3, price_vec4, price_imputed, maps_url) VALUES ?`,
  [rows]
);
console.log(`${rows.length} kafe berhasil diimpor ke MySQL.`);
await conn.end();
