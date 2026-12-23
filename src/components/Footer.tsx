"use client";

export function Footer() {
  return (
    <footer className="bg-[#090E17]">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between border-t border-emerald-500/15 px-5 py-5 lg:px-8">
        <span className="font-mono text-[11px] tracking-wider text-emerald-300/50">
          {"// END OF BRIEFING"}
        </span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-xs tracking-wider text-emerald-300/70 transition hover:text-emerald-300"
        >
          ↑ TOP
        </button>
      </div>
    </footer>
  );
}
