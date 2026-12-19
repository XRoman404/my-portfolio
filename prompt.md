Build the frontend for a high-craft, dark-aesthetic personal portfolio for a Cyber Security Analyst & Penetration Tester using Next.js (App Router), React, TypeScript, Tailwind CSS, and Lucide React icons.

IMPORTANT SCOPE FOR THIS PHASE:
- Build ONLY the frontend UI, components, responsive layouts, and typed mock data in `src/data/portfolio.ts`.
- Do NOT integrate Supabase, backend APIs, or authentication yet. Keep the contact form interactive on the client with clean validation states and a simulated submission state.

VISUAL & AESTHETIC DIRECTION:
- Theme: Refined, minimalist dark luxury cybersecurity aesthetic (inspired by Linear, Raycast, and modern security research labs). NO cheesy hacker tropes, NO matrix falling code, NO neon rainbow clutter.
- Color System (define in CSS variables / Tailwind config):
  - Primary Background: `#090B0F`
  - Elevated Surface / Cards: `#11151C` with subtle `1px solid rgba(255, 255, 255, 0.08)` border and soft hover border glow
  - Primary Text: `#F3F5F8`
  - Secondary Text: `#94A3B8`
  - Accent Color: Restrained Emerald/Teal (`#10B981` primary accent, `#34D399` hover, subtle `rgba(16, 185, 129, 0.12)` badge tint)
- Typography:
  - Use `Inter` or `Plus Jakarta Sans` for clean headings and body copy.
  - Use `JetBrains Mono` strictly for metadata badges, severity tags, CVE/lab identifiers, ports/protocols, and subtle status pills.
- Motion & Polish:
  - Subtle grid/radial spotlight backdrop in the Hero section (very low opacity, tasteful).
  - Smooth CSS transitions on cards, buttons, and navigation links.
  - Crisp mobile-first responsiveness with centered alignment and zero horizontal overflow on small screens.

PAGES & SECTIONS TO BUILD:
1. `src/components/Navbar.tsx`:
   - Sticky glassmorphic top bar (`backdrop-blur-md`, subtle bottom border).
   - Left: Minimal monogram/logo + name placeholder (`[YOUR NAME]`).
   - Center/Right: Links (`Work`, `Capabilities`, `Workflow`, `Contact`) + a sleek status pill (`Available for Security Audits & Roles` with subtle emerald pulse dot) + responsive mobile menu drawer.

2. `src/app/page.tsx` (Main Landing Page):
   - **Hero Section:**
     - Eyebrow badge in monospace: `CYBER SECURITY ANALYST // PENETRATION TESTER`
     - Strong, authoritative headline + 2-line value proposition focused on offensive testing, vulnerability research, and defensive triage.
     - Two CTAs: Primary (`Explore Case Studies`) and Secondary (`Initiate Contact`).
     - Compact telemetry/credibility strip below hero (e.g., `Authorized Lab & CTF Writeups`, `Web & Network Pentesting`, `SOC Detection & Triage`, `AI-Assisted Security Tooling`).
   - **Featured Security Case Studies & Writeups Section (`#work`):**
     - Category filter tabs (`All`, `Web AppSec`, `Network & Infra`, `SOC / Blue Team`, `Tooling`).
     - Clean 2-column card grid powered by typed mock data (`src/data/portfolio.ts`) with 4 realistic, non-sensitive authorized lab/CTF/research entries.
     - Each card displays: Severity/Category pill, Title, Target Scope tag (e.g., `Authorized Lab`, `HTB Pro Lab`, `Internal Audit`), 2-line summary, key tools/tags in monospace, and a `Read Writeup ->` link to `/writeups/[slug]`.
   - **Offense & Defense Capabilities Matrix (`#capabilities`):**
     - Structured 2-column split or bento grid contrasting:
       - *Offensive Security & Pentesting* (Web/API recon, auth bypass testing, privilege escalation, reporting & remediation guidance)
       - *Security Analysis & Defense* (Log triage, threat hunting, alert tuning, vulnerability prioritization, hardening)
   - **Vibe Engineering & Security Workflow (`#workflow`):**
     - A crisp 4-step horizontal/vertical progression showing how AI-assisted development (Antigravity IDE, TypeScript, automation scripts) is combined with strict manual verification, code review, and threat modeling.
   - **Contact Section (`#contact`):**
     - Clean split layout: Left side with direct channels (Email, GitHub, LinkedIn, PGP/Security note) and scope disclaimer (`Authorized engagements & inquiries only`); Right side with a dark-styled inquiry form (Name, Email, Inquiry Type dropdown, Message, Submit button with loading/success feedback).

3. `src/app/writeups/[slug]/page.tsx`:
   - Dynamic detail page for any case study from `src/data/portfolio.ts`.
   - Includes a clean reading layout: Back link, metadata header (Date, Category, Severity, Scope), Executive Summary, Attack Surface & Methodology, Key Findings & Remediation, and Tools Used. (Keep all technical details educational, defensive, and lab-safe—no live exploit payloads).

4. `src/components/Footer.tsx`:
   - Minimal footer with copyright, quick links, and subtle security disclosure note.

TECHNICAL REQUIREMENTS:
- Strict TypeScript types in `src/types/portfolio.ts` so we can easily swap mock data for Supabase in Phase 2.
- Clean component modularity (`src/components/...`).
- Ensure `npm run build` passes cleanly with zero TypeScript or ESLint errors.