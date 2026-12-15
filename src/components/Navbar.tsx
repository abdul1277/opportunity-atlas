"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/opportunities", label: "Explore" },
  { href: "/countries", label: "Countries" },
  { href: "/upcoming", label: "Upcoming" },
  { href: "/guides", label: "Guides" },
];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${scrolled ? "border-white/10 bg-brand-deep/95 shadow-lg backdrop-blur" : "border-transparent bg-brand-deep"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Link href="/" className="shrink-0 text-lg font-extrabold tracking-tight text-white sm:text-xl">
          Multi<span className="text-teal-300">Opportunities</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${active(l.href) ? "bg-white/15 text-white" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/opportunities" className="hidden rounded-lg bg-gold px-4 py-2 text-sm font-bold text-white transition hover:brightness-125 sm:inline-flex">Find Opportunities</Link>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="space-y-1 border-t border-white/10 bg-brand-deep px-4 py-3 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`block rounded-lg px-3 py-2 text-sm font-semibold ${active(l.href) ? "bg-white/15 text-white" : "text-blue-100"}`}>{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}