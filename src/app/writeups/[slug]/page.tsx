import { ArrowLeft, CheckCircle2, Search, Wrench } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/portfolio";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function WriteupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <main className="mx-auto min-h-[70vh] max-w-[900px] px-5 py-12 lg:px-8 lg:py-16">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-[#94A3B8] transition hover:text-[#F3F5F8]">
        <ArrowLeft size={15} /> Back to case studies
      </Link>
      <header className="mt-10 border-b border-white/[0.08] pb-9">
        <div className="flex flex-wrap gap-2">
          <span className="mono-badge">{study.category}</span>
          <span className={`mono-badge severity-${study.severity.toLowerCase()}`}>{study.severity}</span>
        </div>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#F3F5F8] sm:text-5xl">{study.title}</h1>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.06] pt-5 text-xs sm:grid-cols-3">
          <div><p className="font-mono text-[9px] uppercase text-[#64748B]">Date</p><p className="mt-1 text-[#C4CBD5]">{study.date}</p></div>
          <div><p className="font-mono text-[9px] uppercase text-[#64748B]">Scope</p><p className="mt-1 text-[#C4CBD5]">{study.scope}</p></div>
          <div><p className="font-mono text-[9px] uppercase text-[#64748B]">Severity</p><p className="mt-1 text-[#C4CBD5]">{study.severity}</p></div>
        </div>
      </header>

      <article className="py-10">
        <section>
          <p className="section-kicker">EXECUTIVE SUMMARY</p>
          <p className="mt-4 text-base leading-8 text-[#C4CBD5]">{study.executiveSummary}</p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)]">
            <div className="flex items-center gap-2 text-emerald-300"><Search size={16} /><h2 className="text-sm font-semibold text-[#F3F5F8]">Attack Surface</h2></div>
            <ul className="mt-5 space-y-3">
              {study.attackSurface.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-[#94A3B8]"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />{item}</li>)}
            </ul>
          </div>
          <div className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)]">
            <div className="flex items-center gap-2 text-emerald-300"><Wrench size={16} /><h2 className="text-sm font-semibold text-[#F3F5F8]">Methodology</h2></div>
            <ol className="mt-5 space-y-3">
              {study.methodology.map((item, index) => <li key={item} className="flex gap-3 text-sm leading-6 text-[#94A3B8]"><span className="font-mono text-[10px] text-emerald-300">0{index + 1}</span>{item}</li>)}
            </ol>
          </div>
        </section>

        <section className="mt-10">
          <p className="section-kicker">KEY FINDINGS &amp; REMEDIATION</p>
          <div className="mt-5 grid gap-3">
            {study.findings.map((finding, index) => (
              <div key={finding} className="cyber-card rounded-lg border border-emerald-500/20 bg-[#0F172A]/85 p-5 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)]">
                <div className="flex gap-3">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-sm font-medium text-[#F3F5F8]">{finding}</p>
                    {study.remediation[index] && <p className="mt-2 text-sm leading-6 text-[#94A3B8]"><span className="text-emerald-300">Remediation:</span> {study.remediation[index]}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 border-t border-white/[0.08] pt-8">
          <p className="section-kicker">TOOLS USED</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {study.tools.map((tool) => <span key={tool} className="mono-badge">{tool}</span>)}
          </div>
        </section>
      </article>
    </main>
  );
}
