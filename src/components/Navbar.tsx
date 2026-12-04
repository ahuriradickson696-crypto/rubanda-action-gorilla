"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { org } from "@/lib/org";

const links = [
  { href: "/about",         label: "About" },
  { href: "/programmes",    label: "Programmes" },
  { href: "/projects",      label: "Projects" },
  { href: "/impact",        label: "Impact" },
  { href: "/governance",    label: "Governance" },
  { href: "/partnerships",  label: "Partnerships" },
  { href: "/news",          label: "News" },
  { href: "/contact",       label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"fixed top-0 inset-x-0 z-50 transition-all duration-300 " + (scrolled ? "bg-forest/95 backdrop-blur-md shadow-lg" : "bg-transparent")}>
      <div className="container-editorial flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald flex items-center justify-center text-ivory font-bold text-sm">RG</div>
          <div className="hidden md:block leading-tight">
            <p className="text-ivory text-xs tracking-wide font-medium">{org.shortName}</p>
            <p className="text-ivory/70 text-[10px] uppercase tracking-widest">{org.district}</p>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-ivory/90 hover:text-gold-light text-sm transition-colors">{l.label}</Link>
          ))}
        </nav>

        <Link href="/get-involved" className="btn-primary text-sm hidden lg:inline-flex">Get Involved</Link>

        <button onClick={() => setOpen(!open)} className="xl:hidden text-ivory text-2xl" aria-label="Menu">
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-forest px-6 pb-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-ivory/90 hover:text-gold-light border-b border-ivory/10">{l.label}</Link>
          ))}
          <Link href="/get-involved" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">Get Involved</Link>
        </div>
      )}
    </header>
  );
}