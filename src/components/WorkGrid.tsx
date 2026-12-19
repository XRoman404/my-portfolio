"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { caseStudies } from "@/data/portfolio";
import type { CaseStudyCategory } from "@/types/portfolio";

const filters = ["All", "Web AppSec", "Network & Infra", "SOC / Blue Team", "Tooling"] as const;
type Filter = (typeof filters)[number];

export function WorkGrid() {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? caseStudies : caseStudies.filter((item) => item.category === (active as CaseStudyCategory));

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`filter-tab shrink-0 rounded-md border px-4 py-2 text-xs font-medium transition ${
              active === filter
                ? "active-filter border-[#16C784]/70 bg-emerald-400/[0.10] text-emerald-300"
                : "border-emerald-500/20 text-[#94A3B8] hover:border-[#16C784]/70 hover:text-[#F3F5F8]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((item) => (
          <article key={item.slug} className="cyber-card group flex min-h-[290px] flex-col rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition duration-300 hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)] sm:p-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className={`mono-badge severity-${item.severity.toLowerCase()}`}>{item.severity}</span>
              <span className="mono-badge">{item.category}</span>
              <span className="ml-auto font-mono text-[10px] text-[#64748B]">{item.scope}</span>
            </div>
            <h3 className="max-w-md text-xl font-semibold leading-tight tracking-tight text-[#F3F5F8] sm:text-[22px]">{item.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#94A3B8]">{item.summary}</p>
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                {item.tools.map((tool) => (
                  <span key={tool} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-[#94A3B8]">{tool}</span>
                ))}
              </div>
              <Link href={`/writeups/${item.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition group-hover:text-emerald-200">
                Read Writeup <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
