import { getCafes } from "@/lib/data";
import { AREAS, CATS, PRICE_LABELS, recommend } from "@/lib/recommender";
import MapLoader from "@/components/MapLoader";
import HistoryRecorder from "@/components/HistoryRecorder";

export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | undefined>>;

const QUICK = [
  { label: "Kedai kopi murah", note: "Surabaya Timur, sampai Rp25.000", q: { category: "Kedai Kopi", area: "Surabaya Timur", price: "0" } },
  { label: "Kafe untuk nongkrong", note: "Surabaya Pusat, Rp25.000–Rp50.000", q: { category: "Kafe", area: "Surabaya Pusat", price: "1" } },
  { label: "Kafe untuk kerja atau kumpul", note: "Surabaya Barat, Rp50.000–Rp100.000", q: { category: "Kafe", area: "Surabaya Barat", price: "2" } },
];

const quickHref = (q: Record<string, string>) => `/?${new URLSearchParams({ ...q, go: "1" })}`;

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Chip({ name, value, label, checked }: { name: string; value: string; label: string; checked: boolean }) {
  const id = `${name}-${value || "all"}`;
  return (
    <span className="chip">
      <input type="radio" name={name} id={id} value={value} defaultChecked={checked} />
      <label htmlFor={id}>{label}</label>
    </span>
  );
}

export default async function Home({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const category = sp.category || "";
  const area = sp.area || "";
  const priceRaw = sp.price ?? "";
  const price = ["0", "1", "2", "3"].includes(priceRaw) ? Number(priceRaw) : undefined;
  const searched = sp.go !== undefined;

  const results = searched
    ? recommend(await getCafes(), { category: category || undefined, area: area || undefined, price }, 12)
    : [];
  const pins = results.map((r, i) => ({ n: i + 1, name: r.name, lat: r.lat, lng: r.lng, pct: r.scorePct }));
  const chosen = [category, area, price !== undefined ? PRICE_LABELS[price] : ""].filter(Boolean);

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Kafe mana di Surabaya yang cocok untukmu?</h1>
        <p className="page-lead">Pilih jenis tempat, area, dan rentang harga. Kafe diurutkan dari yang paling sesuai dengan pilihanmu.</p>
      </div>

      <form method="get" className="picker">
        <fieldset>
          <legend>Jenis tempat</legend>
          <div className="chips">
            <Chip name="category" value="" label="Semua" checked={category === ""} />
            {CATS.map((c) => <Chip key={c} name="category" value={c} label={c} checked={category === c} />)}
          </div>
        </fieldset>
        <fieldset>
          <legend>Area</legend>
          <div className="chips">
            <Chip name="area" value="" label="Semua" checked={area === ""} />
            {AREAS.map((a) => <Chip key={a} name="area" value={a} label={a.replace("Surabaya ", "")} checked={area === a} />)}
          </div>
        </fieldset>
        <fieldset>
          <legend>Rentang harga</legend>
          <div className="chips">
            <Chip name="price" value="" label="Semua" checked={priceRaw === ""} />
            {PRICE_LABELS.map((l, i) => <Chip key={l} name="price" value={String(i)} label={l} checked={priceRaw === String(i)} />)}
          </div>
        </fieldset>
        <div className="picker-foot">
          <button className="btn" name="go" value="1">Tampilkan rekomendasi</button>
          <details className="how">
            <summary>Bagaimana skor kecocokan dihitung?</summary>
            <p>Setiap kafe dan pilihanmu diubah menjadi vektor berisi kategori, area, dan rentang harga. Skor adalah Cosine Similarity antara keduanya. Bila skor sama, kafe dengan rating lebih tinggi ditampilkan lebih dulu.</p>
          </details>
        </div>
      </form>

      {!searched && (
        <section className="quick" aria-labelledby="quick-title">
          <h2 id="quick-title">Belum tahu mau pilih apa? Coba salah satu ini</h2>
          <ul className="quick-list">
            {QUICK.map((s) => (
              <li key={s.label}>
                <a href={quickHref(s.q)}>
                  {s.label}
                  <small>{s.note}</small>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {searched && (
        <>
          <div className="results-head">
            <h2>{results.length} kafe paling cocok</h2>
            <p>{chosen.length ? chosen.join(", ") : "Tanpa filter: diurutkan berdasarkan rating"}</p>
          </div>
          <div className="results">
            <ol className="res-list">
              {results.map((r, i) => (
                <li key={r.id} className={`res${i === 0 ? " first" : ""}`}>
                  <div className="rank" aria-label={`Peringkat ${i + 1}`}>{i + 1}</div>
                  <div>
                    <h3>{r.name}</h3>
                    <p className="addr">{r.address || "Alamat tidak tersedia"}</p>
                    <ul className="tags">
                      <li className={`tag${r.catMatch ? " on" : ""}`}>{r.catMatch && <Check />}{r.category}</li>
                      <li className={`tag${r.areaMatch ? " on" : ""}`}>{r.areaMatch && <Check />}{r.area}</li>
                      <li className={`tag${r.priceMatch ? " on" : ""}`}>
                        {r.priceMatch && <Check />}
                        {r.priceRange || "Harga tidak tersedia"}{r.priceImputed ? " (estimasi)" : ""}
                      </li>
                    </ul>
                    <div className="meta">
                      <span className="rating"><Star /><b>{r.rating}</b> ({r.reviewCount.toLocaleString("id-ID")} ulasan)</span>
                      {r.hours && <span>{r.hours}</span>}
                    </div>
                    {r.mapsUrl && (
                      <p className="res-link">
                        <a href={r.mapsUrl} target="_blank" rel="noopener noreferrer">Buka di Google Maps</a>
                      </p>
                    )}
                  </div>
                  <div className="score">
                    <div className="bar" role="presentation"><i style={{ "--w": `${r.scorePct}%` } as React.CSSProperties} /></div>
                    <div className="score-num">{r.scorePct}%<small>cocok</small></div>
                  </div>
                </li>
              ))}
            </ol>
            <MapLoader pins={pins} />
          </div>
          <HistoryRecorder item={{ category, area, price: price ?? null, top: results[0]?.name ?? "" }} />
        </>
      )}
    </>
  );
}
