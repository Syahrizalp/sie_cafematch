"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Rekomendasi" },
  { href: "/kafe", label: "Daftar kafe" },
  { href: "/riwayat", label: "Riwayat" },
];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Menu utama">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
