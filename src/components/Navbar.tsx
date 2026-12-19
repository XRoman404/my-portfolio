"use client";

import { Menu, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Methodology", href: "/#methodology" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#090B0F]/85 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 lg:px-8" aria-label="Primary navigation">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.08] font-mono text-xs font-bold text-emerald-300 transition group-hover:border-emerald-400/40">
            YN
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#F3F5F8] sm:block">[YOUR NAME]</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="nav-link text-sm text-[#94A3B8] transition hover:text-[#F3F5F8]">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2 text-xs text-[#CFE6DE] md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for Security Audits &amp; Roles
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.08] text-[#94A3B8] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.07] bg-[#090B0F] px-5 py-5 lg:hidden">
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
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-3 text-xs text-[#CFE6DE]">
              <ShieldCheck size={14} className="text-emerald-400" />
              Available for Security Audits &amp; Roles
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
