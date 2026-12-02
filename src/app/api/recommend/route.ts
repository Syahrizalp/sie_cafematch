import { NextRequest, NextResponse } from "next/server";
import { getCafes } from "@/lib/data";
import { recommend } from "@/lib/recommender";

/** GET /api/recommend?category=Kedai%20Kopi&area=Surabaya%20Barat&price=1&n=10 */
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const price = p.get("price");
  const n = Math.min(50, Math.max(1, Number(p.get("n")) || 12));
  const results = recommend(
    await getCafes(),
    { category: p.get("category") || undefined, area: p.get("area") || undefined, price: price !== null && price !== "" ? Number(price) : undefined },
    n
  );
  return NextResponse.json({ count: results.length, results });
}
