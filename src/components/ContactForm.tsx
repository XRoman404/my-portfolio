"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const nextErrors: Record<string, string> = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (message.length < 20) nextErrors.message = "Please provide at least 20 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 900);
  }

  return (
    <form onSubmit={submit} noValidate className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-5 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)] sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-[#C9D1DC]">
          Name
          <input name="name" type="text" placeholder="Your name" className="form-control mt-2" />
          {errors.name && <span className="mt-2 block text-xs text-red-300">{errors.name}</span>}
        </label>
        <label className="text-sm text-[#C9D1DC]">
          Email
          <input name="email" type="email" placeholder="you@company.com" className="form-control mt-2" />
          {errors.email && <span className="mt-2 block text-xs text-red-300">{errors.email}</span>}
        </label>
      </div>
      <label className="mt-5 block text-sm text-[#C9D1DC]">
        Inquiry Type
        <select name="inquiry" className="form-control mt-2">
          <option>Security Assessment</option>
          <option>Pentesting Engagement</option>
          <option>Security Role</option>
          <option>Research Collaboration</option>
        </select>
      </label>
      <label className="mt-5 block text-sm text-[#C9D1DC]">
        Message
        <textarea name="message" rows={5} placeholder="Briefly describe the scope and objective..." className="form-control mt-2 resize-y" />
        {errors.message && <span className="mt-2 block text-xs text-red-300">{errors.message}</span>}
      </label>
      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 text-sm font-semibold text-[#07110D] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" && <><LoaderCircle size={16} className="animate-spin" /> Sending...</>}
        {status === "success" && <><CheckCircle2 size={16} /> Inquiry Received</>}
        {(status === "idle" || status === "error") && <><Send size={15} /> Send Secure Inquiry</>}
      </button>
      {status === "success" && (
        <p className="mt-3 text-center text-xs text-emerald-300">Your inquiry has been captured in this frontend demo.</p>
      )}
    </form>
  );
}
