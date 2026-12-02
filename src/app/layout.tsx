import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import NavLinks from "@/components/NavLinks";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-next", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body-next", display: "swap" });

export const metadata: Metadata = {
  title: "CafeMatch – Rekomendasi Kafe Surabaya",
  description: "Rekomendasi kafe di Surabaya berdasarkan kategori, area, dan rentang harga (Content-Based Filtering).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="site-head">
          <div className="wrap">
            <Link className="brand" href="/">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
                <path d="M16 9.5h1.2a2.3 2.3 0 0 1 0 4.6H16" />
                <path d="M8 3.5v2M12 3.5v2" />
              </svg>
              CafeMatch
            </Link>
            <NavLinks />
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <span>CafeMatch: rekomendasi kafe Surabaya dengan Content-Based Filtering dan Cosine Similarity.</span>
            <span>Peta © kontributor OpenStreetMap</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
