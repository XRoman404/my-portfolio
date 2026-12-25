"use client";

import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "delivered" | "fallback" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [handoffHref, setHandoffHref] = useState("");

  function startMailtoHandoff(href: string) {
    setHandoffHref(href);
    setStatus("fallback");
    window.location.href = href;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const inquiryType = String(form.get("inquiryType") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const inquiry = { name, email, inquiryType, message };
    const nextErrors: Record<string, string> = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!inquiryType) nextErrors.inquiryType = "Please select an inquiry type.";
    if (message.length < 20) nextErrors.message = "Please provide at least 20 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    setHandoffHref("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
        signal: controller.signal,
      });
      const result: unknown = await response.json();

      if (
        typeof result === "object" &&
        result !== null &&
        "fallbackMailto" in result &&
        result.fallbackMailto === true
      ) {
        const mailtoUrl =
          "mailtoUrl" in result &&
          typeof result.mailtoUrl === "string" &&
          result.mailtoUrl.startsWith("mailto:crackaa404@gmail.com?")
            ? result.mailtoUrl
            : null;
        if (!mailtoUrl) {
          setStatus("error");
          return;
        }
        startMailtoHandoff(mailtoUrl);
        return;
      }

      if (
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "delivered" in result &&
        result.delivered === true
      ) {
        setStatus("delivered");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="cyber-card rounded-xl border border-emerald-500/20 bg-[#0F172A]/85 p-5 transition hover:border-[#16C784]/70 hover:shadow-[0_0_24px_rgba(22,199,132,0.14)] sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-[#C9D1DC]">
          Name
          <input name="name" type="text" maxLength={200} placeholder="Your name" className="form-control mt-2" />
          {errors.name && <span className="mt-2 block text-xs text-red-300">{errors.name}</span>}
        </label>
        <label className="text-sm text-[#C9D1DC]">
          Email
          <input name="email" type="email" maxLength={254} placeholder="you@company.com" className="form-control mt-2" />
          {errors.email && <span className="mt-2 block text-xs text-red-300">{errors.email}</span>}
        </label>
      </div>
      <label className="mt-5 block text-sm text-[#C9D1DC]">
        Inquiry Type
        <select name="inquiryType" className="form-control mt-2">
          <option>Security Assessment</option>
          <option>Pentesting Engagement</option>
          <option>Security Role</option>
          <option>Research Collaboration</option>
        </select>
        {errors.inquiryType && <span className="mt-2 block text-xs text-red-300">{errors.inquiryType}</span>}
      </label>
      <label className="mt-5 block text-sm text-[#C9D1DC]">
        Message
        <textarea name="message" rows={5} maxLength={8000} placeholder="Briefly describe the scope and objective..." className="form-control mt-2 resize-y" />
        {errors.message && <span className="mt-2 block text-xs text-red-300">{errors.message}</span>}
      </label>
      <button
        type="submit"
        disabled={status === "loading" || status === "delivered"}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 text-sm font-semibold text-[#07110D] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" && <><LoaderCircle size={16} className="animate-spin" /> Sending...</>}
        {status === "delivered" && <><CheckCircle2 size={16} /> Inquiry Received</>}
        {(status === "idle" || status === "fallback" || status === "error") && <><Send size={15} /> Send Secure Inquiry</>}
      </button>
      {status === "delivered" && (
        <div role="status" className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] p-4 text-center text-xs leading-5 text-emerald-200">
          <p>Inquiry received — Roman will reply shortly</p>
        </div>
      )}
      {status === "fallback" && (
        <div role="status" className="mt-3 rounded-lg border border-amber-400/20 bg-amber-400/[0.05] p-4 text-center text-xs leading-5 text-amber-200">
          <p>
            Direct email client opened — or email{" "}
            <a className="underline underline-offset-2" href={handoffHref}>crackaa404@gmail.com</a> directly.
          </p>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mt-3 rounded-lg border border-red-400/20 bg-red-400/[0.05] p-4 text-center text-xs leading-5 text-red-200">
          <p>
            We could not confirm delivery. Please email{" "}
            <a className="underline underline-offset-2" href="mailto:crackaa404@gmail.com">crackaa404@gmail.com</a> directly.
          </p>
        </div>
      )}
    </form>
  );
}
