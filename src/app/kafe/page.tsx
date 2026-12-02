import Link from "next/link";
import { getCafes } from "@/lib/data";
import { AREAS, CATS } from "@/lib/recommender";

export const dynamic = "force-dynamic";
const PER = 20;

export default async function CafeList({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const q = (sp.q || "").toLowerCase();
  const category = sp.category || "";
  const area = sp.area || "";
  const page = Math.max(1, Number(sp.page) || 1);

  const all = (await getCafes()).filter(
    (c) => (!q || c.name.toLowerCase().includes(q)) && (!category || c.category === category) && (!area || c.area === area)
  );
  const pages = Math.max(1, Math.ceil(all.length / PER));
  const rows = all.slice((page - 1) * PER, page * PER);
  const href = (p: number) => {
    const u = new URLSearchParams();
    if (sp.q) u.set("q", sp.q);
    if (category) u.set("category", category);
    if (area) u.set("area", area);
    u.set("page", String(p));
    return `/kafe?${u}`;
  };

  return (
    <>
      <div className="page-head compact">
        <h1 className="page-title">
          Daftar kafe<span className="count">{all.length.toLocaleString("id-ID")} kafe</span>
        </h1>
      </div>

      <form method="get" className="filters" role="search">
        <input className="field" name="q" defaultValue={sp.q || ""} placeholder="Cari nama kafe" aria-label="Cari nama kafe" />
        <select className="field" name="category" defaultValue={category} aria-label="Kategori">
          <option value="">Semua kategori</option>
          {CATS.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="field" name="area" defaultValue={area} aria-label="Area">
          <option value="">Semua area</option>
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
        <button className="btn">Terapkan</button>
      </form>

      {rows.length ? (
        <ul className="cafe-grid">
          {rows.map((c) => (
            <li key={c.id} className="cafe">
              <h2>{c.name}</h2>
              <p className="addr">{c.address || "Alamat tidak tersedia"}</p>
              <ul className="tags">
                <li className="tag">{c.category}</li>
                <li className="tag">{c.area}</li>
                {c.priceRange && <li className="tag">{c.priceRange}</li>}
              </ul>
              <div className="meta">
                <span className="rating">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
                  </svg>
                  <b>{c.rating}</b>
                </span>
                {c.hours && <span>{c.hours}</span>}
                {c.mapsUrl && <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer">Lihat di peta</a>}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <h2>Tidak ada kafe yang cocok</h2>
          <p>Coba kata kunci lain, atau hapus filter kategori dan area.</p>
          <Link className="btn small" href="/kafe">Hapus semua filter</Link>
        </div>
      )}

      {rows.length > 0 && (
        <nav className="pager" aria-label="Halaman">
          <Link className="btn ghost small" href={href(page - 1)} aria-disabled={page <= 1} tabIndex={page <= 1 ? -1 : undefined}>Sebelumnya</Link>
          <span>Halaman {page} dari {pages}</span>
          <Link className="btn ghost small" href={href(page + 1)} aria-disabled={page >= pages} tabIndex={page >= pages ? -1 : undefined}>Berikutnya</Link>
        </nav>
      )}
    </>
  );
}
