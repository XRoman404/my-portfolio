"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Writeups", href: "/#work" },
  { label: "Methodology", href: "/#methodology" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-400/[0.08] bg-[#090E17]/90 backdrop-blur-md">
      <nav className="mx-auto grid h-[72px] max-w-[1180px] grid-cols-[1fr_auto_72px] items-center px-5 lg:grid-cols-[1fr_auto_1fr_72px] lg:px-8" aria-label="Primary navigation">
        <div className="hidden items-center justify-center gap-7 lg:col-start-2 lg:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="nav-link text-sm text-[#94A3B8] transition hover:text-[#F3F5F8]">
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/#contact" className="hidden h-10 items-center justify-self-end rounded-lg border border-[#16C784]/45 px-4 text-sm font-semibold text-[#16C784] transition hover:border-[#16C784] hover:bg-[#16C784]/10 hover:shadow-[0_0_24px_rgba(22,199,132,0.18)] md:flex lg:col-start-3">
          Let&apos;s Talk
        </Link>

        <button
          type="button"
          className="col-start-2 grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] text-[#94A3B8] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-emerald-400/[0.07] bg-[#090E17] px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-3 text-sm text-[#94A3B8] transition hover:bg-white/[0.04] hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" className="mt-3 flex h-11 items-center justify-center rounded-lg border border-[#16C784]/45 text-sm font-semibold text-[#16C784] md:hidden" onClick={() => setOpen(false)}>
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
