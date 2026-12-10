"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#challenge", label: "Challenge" },
  { href: "#ports", label: "Ports" },
  { href: "#routes", label: "Routes" },
  { href: "#refineries", label: "Refineries" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Over the hero video the bar is transparent with white text
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-line bg-bg/85 shadow-sm backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <a href="#top" className="flex shrink-0 items-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm" aria-label="HPCL Marine Logistics home">
          <Image src="/images/logo.png" alt="HPCL" width={404} height={73} priority className="h-7 w-auto sm:h-8" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  solid ? "text-muted hover:bg-brand-soft hover:text-fg" : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle onVideo={!solid} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              solid ? "border-line text-fg" : "border-white/35 bg-white/10 text-white"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-4 pb-4 pt-2 lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base font-medium text-fg hover:bg-brand-soft"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
