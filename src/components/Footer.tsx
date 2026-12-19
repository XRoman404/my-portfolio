import { Shield } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] font-mono text-[10px] text-emerald-300">YN</span>
          <p className="text-sm text-[#94A3B8]">© 2026 [YOUR NAME]</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link className="text-[#94A3B8] transition hover:text-white" href="/#work">Work</Link>
          <Link className="text-[#94A3B8] transition hover:text-white" href="/#capabilities">Capabilities</Link>
          <Link className="text-[#94A3B8] transition hover:text-white" href="/#contact">Contact</Link>
        </div>
        <p className="flex items-center gap-2 text-xs text-[#94A3B8]">
          <Shield size={13} className="text-emerald-400" />
          Authorized engagements only
        </p>
      </div>
    </footer>
  );
}
