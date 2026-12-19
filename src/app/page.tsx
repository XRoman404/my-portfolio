import {
  ArrowRight,
  Braces,
  CircleCheck,
  Code2,
  Link2,
  Mail,
  Radar,
  Shield,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { WorkGrid } from "@/components/WorkGrid";

const workflow = [
  { number: "01", title: "Scope & Threat Model", text: "Define authorization boundaries, assets, assumptions, and rules of engagement." },
  { number: "02", title: "AI-Assisted Exploration", text: "Accelerate evidence collection and analysis with constrained, auditable tooling." },
  { number: "03", title: "Manual Verification", text: "Validate every signal, reproduce findings safely, and remove automation noise." },
  { number: "04", title: "Review & Remediation", text: "Translate results into prioritized fixes with clear owner-ready guidance." },
];

export default function Home() {
  return (
    <main>
      <section className="hero-grid relative overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-20 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
          <div className="relative z-10 max-w-4xl">
            <div className="mono-badge inline-flex border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300">
              CYBER SECURITY ANALYST // PENETRATION TESTER
            </div>
            <h1 className="mt-7 max-w-4xl text-[42px] font-semibold leading-[1.05] tracking-[-0.045em] text-[#F3F5F8] sm:text-6xl lg:text-[76px]">
              Find the signal.<br />
              <span className="text-[#94A3B8]">Secure the system.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[#94A3B8] sm:text-lg sm:leading-8">
              Offensive testing, vulnerability research, and defensive triage for systems that need clear risk decisions—not louder alerts.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#work" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 text-sm font-semibold text-[#07110D] transition hover:bg-emerald-400">
                Explore Case Studies <ArrowRight size={16} />
              </Link>
              <Link href="#contact" className="flex h-12 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.02] px-5 text-sm font-semibold text-[#F3F5F8] transition hover:border-white/[0.20] hover:bg-white/[0.04]">
                Initiate Contact
              </Link>
            </div>
          </div>
          <div className="relative z-10 mt-14 grid gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {["Authorized Lab & CTF Writeups", "Web & Network Pentesting", "SOC Detection & Triage", "AI-Assisted Security Tooling"].map((item) => (
              <div key={item} className="flex min-h-16 items-center gap-3 bg-[#0C0F14] px-4 text-sm text-[#C4CBD5]">
                <CircleCheck size={14} className="shrink-0 text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-t border-white/[0.06] py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker">01 // SELECTED WORK</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Security case studies &amp; writeups</h2>
          </div>
          <WorkGrid />
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-20 border-y border-white/[0.06] bg-[#0C0F14] py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10">
            <p className="section-kicker">02 // CAPABILITIES</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Offense &amp; defense</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#11151C] p-6 sm:p-8">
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
            <div className="rounded-xl border border-white/[0.08] bg-[#11151C] p-6 sm:p-8">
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

      <section id="workflow" className="scroll-mt-20 py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker">03 // WORKFLOW</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F3F5F8] sm:text-4xl">Vibe engineering, with controls</h2>
            <p className="mt-4 text-sm leading-7 text-[#94A3B8]">AI accelerates the loop. Manual review remains the quality gate.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {workflow.map((step) => (
              <div key={step.number} className="relative rounded-xl border border-white/[0.08] bg-[#11151C] p-6">
                <span className="font-mono text-[11px] text-emerald-300">{step.number}</span>
                <h3 className="mt-5 text-base font-semibold text-[#F3F5F8]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {["Antigravity IDE", "TypeScript", "Automation Scripts", "Threat Modeling"].map((item) => (
              <span key={item} className="mono-badge"><Braces size={11} /> {item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-white/[0.06] bg-[#0C0F14] py-20 lg:py-28">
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
