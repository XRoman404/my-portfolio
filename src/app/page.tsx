import {
  ArrowRight,
  Code2,
  Fingerprint,
  KeyRound,
  Link2,
  Mail,
  Radar,
  Shield,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { WorkGrid } from "@/components/WorkGrid";

const methodology = [
  { number: "01", title: "Recon & Attack Surface", text: "Asset enumeration, endpoint discovery, service fingerprinting, and trust-boundary mapping." },
  { number: "02", title: "Manual & Automated Testing", text: "Business logic analysis, auth/access-control checks, injection vectors, and configuration review." },
  { number: "03", title: "Triage & Risk Validation", text: "Eliminating false positives, analyzing telemetry/logs, and scoring real-world exploitability." },
  { number: "04", title: "Remediation & Re-Testing", text: "Clear developer-ready fix guidance, defensive hardening rules, and post-patch verification." },
];

export default function Home() {
  return (
    <main>
      <section id="about" className="hero-grid relative scroll-mt-20 overflow-hidden">
        <div className="mx-auto grid min-h-[680px] max-w-[1180px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
          <div className="relative z-10 max-w-3xl text-center lg:text-left">
            <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] text-[#16C784] shadow-[0_0_35px_rgba(22,199,132,0.12)] lg:mx-0">
              <KeyRound size={20} strokeWidth={1.6} />
            </div>
            <p className="mx-auto max-w-full break-words font-mono text-[15px] font-black uppercase tracking-[0.16em] text-[#F3F5F8] drop-shadow-[0_0_12px_rgba(22,199,132,0.35)] sm:text-[19px] lg:mx-0 lg:text-[22px]">
              <span className="text-[#16C784]">{"// "}</span>INAM UL HASSAN ROMAN
            </p>
            <h1 className="mt-5 text-[38px] font-black leading-[0.98] tracking-[-0.035em] sm:text-[58px] lg:text-[64px] xl:text-[72px]">
              <span className="cyber-outline block">OFFENSIVE &amp; DEFENSIVE</span>
              <span className="mt-2 block">
                <span className="cyber-outline mr-3">CYBER</span>
                <span className="text-[#16C784]">SECURITY</span>
              </span>
              <span className="mt-2 block text-[#F3F5F8]">ANALYST &amp; PENTESTER</span>
            </h1>
            <div className="relative mx-auto mt-7 max-w-2xl overflow-hidden rounded-xl border border-emerald-500/30 bg-[#070B0E]/90 p-5 text-left shadow-[0_0_40px_rgba(16,185,129,0.08)] sm:p-6 lg:mx-0">
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-emerald-400/70" />
              <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r border-t border-emerald-400/70" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b border-l border-emerald-400/70" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-emerald-400/70" />
              <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs text-emerald-400">root@roman-sec:~$ whoami --profile</span>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-1 font-mono text-[11px] tracking-wider text-emerald-300/90">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  OFFENSIVE &amp; DEFENSIVE OPS
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-200 md:text-lg">
                I’m <strong className="font-semibold text-white">Inam Ul Hassan Roman</strong>, a <strong className="font-semibold text-emerald-300">Certified Ethical Hacker (CEH)</strong>, <strong className="font-semibold text-emerald-300">Penetration Tester</strong>, and <strong className="font-semibold text-emerald-300">Security Analyst</strong> focused on <strong className="font-semibold text-white">authorized VAPT</strong>, web and API security, <strong className="font-semibold text-white">Active Directory hardening</strong>, and network defense. Combining CCNA-level networking, <strong className="font-semibold text-white">FortiGate firewall security</strong>, and <strong className="font-semibold text-emerald-300">Python/Agentic AI security automation</strong>, I turn complex attack surfaces into resilient systems.
              </p>
            </div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link href="#work" className="flex h-12 items-center justify-center gap-2 rounded-lg border border-[#16C784] bg-[#16C784] px-5 text-sm font-bold text-[#07110D] transition hover:bg-[#34D399] hover:shadow-[0_0_24px_rgba(22,199,132,0.25)]">
                Explore Writeups <ArrowRight size={16} />
              </Link>
              <Link href="#capabilities" className="flex h-12 items-center justify-center rounded-lg border border-[#16C784]/55 px-5 text-sm font-semibold text-[#16C784] transition hover:bg-[#16C784]/10 hover:shadow-[0_0_24px_rgba(22,199,132,0.18)]">
                Verify Capabilities
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto h-[360px] w-[360px] max-w-full sm:h-[430px] sm:w-[430px]"
          >
            <svg
              className="absolute inset-0 h-full w-full opacity-50"
              viewBox="0 0 430 430"
              fill="none"
            >
              <path d="M78 116C126 76 168 68 215 68" stroke="#16C784" strokeOpacity=".8" strokeDasharray="5 7" />
              <path d="M352 112C328 82 310 73 289 68" stroke="#16C784" strokeOpacity=".65" strokeDasharray="5 7" />
              <path d="M74 330C102 350 136 360 166 362" stroke="#16C784" strokeOpacity=".55" strokeDasharray="5 7" />
            </svg>
            <div className="cyber-orbit absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/35 sm:h-[340px] sm:w-[340px]" />
            <div className="absolute left-1/2 top-1/2 h-[305px] w-[305px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/20 sm:h-[375px] sm:w-[375px]" />
            <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-emerald-400/55 bg-[radial-gradient(circle,rgba(22,199,132,0.28)_0%,rgba(11,17,30,0.95)_75%)] shadow-[0_0_55px_rgba(22,199,132,0.12),inset_0_0_50px_rgba(22,199,132,0.08)] sm:h-[316px] sm:w-[316px]">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(22,199,132,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(22,199,132,.18) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <Fingerprint
                size={148}
                strokeWidth={0.45}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#16C784]/50"
              />
              <div className="pointer-events-none absolute inset-x-8 bottom-5 h-12 rounded-full bg-[radial-gradient(ellipse,rgba(7,11,14,0.78),transparent_72%)] blur-md" />
            </div>
            <div className="absolute left-1 top-12 grid h-16 w-16 place-items-center rounded-[20px] border border-emerald-400/35 bg-[#0D1723] text-[#16C784] shadow-[0_0_25px_rgba(22,199,132,0.10)] sm:left-4 sm:h-20 sm:w-20">
              <Shield size={29} strokeWidth={1.4} />
            </div>
            <div className="absolute right-0 top-16 grid h-16 w-16 place-items-center rounded-full border border-emerald-400/30 bg-[#0D1723] text-[#16C784] sm:right-3 sm:h-20 sm:w-20">
              <Radar size={31} strokeWidth={1.3} className="radar-pulse" />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section-surface scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10 max-w-2xl border-l-2 border-[#16C784] pl-4">
            <p className="section-kicker">01 // SELECTED WORK</p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#F3F5F8] sm:text-4xl">
              Security <span className="cyber-outline">Case Studies</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#94A3B8]">Lab-safe writeups covering authenticated testing, defensive triage, and reproducible remediation.</p>
          </div>
          <WorkGrid />
        </div>
      </section>

      <section id="capabilities" className="section-surface scroll-mt-20 border-y border-white/[0.06] py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10">
            <p className="section-kicker">02 // CAPABILITIES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Offense &amp; defense</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300"><Swords size={19} /></span>
                <h3 className="text-xl font-semibold text-[#F3F5F8]">Offensive Security &amp; Pentesting</h3>
              </div>
              <ul className="mt-7 space-y-4">
                {["Web & API recon", "Authentication and authorization testing", "Privilege escalation analysis", "Reporting & remediation guidance"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#94A3B8]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />{item}</li>
                ))}
              </ul>
            </div>
            <div className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300"><Shield size={19} /></span>
                <h3 className="text-xl font-semibold text-[#F3F5F8]">Security Analysis &amp; Defense</h3>
              </div>
              <ul className="mt-7 space-y-4">
                {["Log triage and investigation", "Threat hunting hypotheses", "Detection and alert tuning", "Vulnerability prioritization & hardening"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#94A3B8]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="methodology" className="section-surface scroll-mt-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker">03 // METHODOLOGY</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Structured testing, verified findings</h2>
            <p className="mt-4 text-sm leading-7 text-[#94A3B8]">Every engagement and lab assessment follows a disciplined loop—from attack-surface discovery to reproducible validation and actionable remediation.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {methodology.map((step) => (
              <div key={step.number} className="cyber-card relative rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-6 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)]">
                <span className="font-mono text-[11px] text-emerald-300">{step.number}{" // "}{step.title}</span>
                <p className="mt-5 text-sm leading-6 text-[#94A3B8]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-surface scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="section-kicker">04 // CONTACT</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Start with the right scope.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#94A3B8]">
              Share a high-level objective, target context, and preferred timeline. Sensitive details can be exchanged after authorization is confirmed.
            </p>
            <div className="mt-8 space-y-3">
              <a href="mailto:security@[yourdomain].com" className="channel-link"><Mail size={16} /> security@[yourdomain].com</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="channel-link"><Code2 size={16} /> GitHub Profile</a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="channel-link"><Link2 size={16} /> LinkedIn Profile</a>
              <div className="channel-link"><Radar size={16} /> PGP / Security Note available</div>
            </div>
            <div className="mt-7 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] px-4 py-3 text-xs leading-5 text-[#CFE6DE]">
              Authorized engagements &amp; inquiries only
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
