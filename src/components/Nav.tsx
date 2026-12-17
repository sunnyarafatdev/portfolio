"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "/#services", label: "Services", match: "" },
  { href: "/portfolio", label: "Portfolio", match: "/portfolio" },
  { href: "/about", label: "About", match: "/about" },
  { href: "/contact", label: "Contact", match: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/90 backdrop-blur-md border-b border-white/10">
      <nav aria-label="Main" className="max-w-site mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Logo />

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => {
            const active = l.match && pathname.startsWith(l.match);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`transition-colors ${active ? "text-accent" : "text-white/80 hover:text-white"}`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link href="/contact" className="hidden md:inline-flex btn-accent !py-2.5 !px-5">
          Hire me
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 -mr-2 text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-white/10 bg-ink">
          <ul className="flex flex-col px-5 py-4 gap-1 text-base font-medium text-white">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-accent w-full">
                Hire me
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
