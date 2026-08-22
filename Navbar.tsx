"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import WhatsAppButton from "./WhatsAppButton";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Our Story" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/delivery", label: "Delivery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-cream/85 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-sm border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-[1140px] mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="font-serif italic text-xl">
          Cakespath
        </Link>
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-coffeeSoft hover:text-coffee">
              {l.label}
            </Link>
          ))}
        </nav>
        <WhatsAppButton label="Order this weekend" className="hidden md:inline-flex" />
        <button
          className="md:hidden w-10 h-9 rounded-lg border border-line flex flex-col items-center justify-center gap-1"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="block w-4 h-[1.5px] bg-coffee" />
          <span className="block w-4 h-[1.5px] bg-coffee" />
          <span className="block w-4 h-[1.5px] bg-coffee" />
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col gap-1 px-5 pb-4 border-t border-line bg-creamSoft">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 border-b border-line text-[15.5px]"
            >
              {l.label}
            </Link>
          ))}
          <WhatsAppButton label="Order this weekend" className="w-full mt-2" />
        </div>
      )}
    </header>
  );
}
