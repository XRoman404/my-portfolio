"use client";

import { AtSign, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

const CONTACT_EMAIL = "crackaa404@gmail.com";

export function ContactChannels() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="mt-8 space-y-3">
      <div className="flex items-center gap-2">
        <a href={`mailto:${CONTACT_EMAIL}`} className="channel-link min-w-0 flex-1">
          <Mail size={16} />
          <span className="truncate">{CONTACT_EMAIL}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 text-xs text-[#94A3B8] transition hover:border-emerald-400/30 hover:text-[#F3F5F8]"
        >
          {copyState === "copied" ? <Check size={15} /> : <Copy size={15} />}
          {copyState === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      {copyState === "error" && (
        <p role="status" className="text-xs text-red-300">Could not copy the address. Please copy it from the email link.</p>
      )}
      <a
        href="https://instagram.com/roman_xsec"
        target="_blank"
        rel="noreferrer"
        className="channel-link"
      >
        <AtSign size={16} /> @roman_xsec
      </a>
    </div>
  );
}
