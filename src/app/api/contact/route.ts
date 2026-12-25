import { NextResponse } from "next/server";

const CONTACT_EMAIL = "crackaa404@gmail.com";
const MAX_BODY_BYTES = 12_000;
const UPSTREAM_TIMEOUT_MS = 10_000;

type ContactInquiry = {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseInquiry(value: unknown): ContactInquiry | null {
  if (!isRecord(value)) return null;

  const { name, email, inquiryType, message } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof inquiryType !== "string" ||
    typeof message !== "string"
  ) {
    return null;
  }

  const inquiry = {
    name: name.trim(),
    email: email.trim(),
    inquiryType: inquiryType.trim(),
    message: message.trim(),
  };

  if (
    !inquiry.name ||
    inquiry.name.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) ||
    inquiry.email.length > 254 ||
    !inquiry.inquiryType ||
    inquiry.inquiryType.length > 100 ||
    !inquiry.message ||
    inquiry.message.length > 8_000
  ) {
    return null;
  }

  return inquiry;
}

function fallbackResponse(inquiry: ContactInquiry) {
  const subject = `[Roman-Sec Inquiry] ${inquiry.inquiryType} — ${inquiry.name}`;
  const body = `Inquiry Type: ${inquiry.inquiryType}\nSender Email: ${inquiry.email}\n\nMessage:\n${inquiry.message}`;
  const params = new URLSearchParams({ subject, body });

  return NextResponse.json({
    success: false,
    fallbackMailto: true,
    mailtoUrl: `mailto:${CONTACT_EMAIL}?${params.toString()}`,
  });
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "The request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const inquiry = parseInquiry(body);
  if (!inquiry) {
    return NextResponse.json(
      { error: "Please provide a valid name, email, inquiry type, and message." },
      { status: 400 },
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return fallbackResponse(inquiry);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        name: inquiry.name,
        email: inquiry.email,
        replyto: inquiry.email,
        subject: `[Roman-Sec Inquiry] ${inquiry.inquiryType} — ${inquiry.name}`,
        from_name: "Roman-Sec Portfolio",
        message: `Inquiry Type: ${inquiry.inquiryType}\nSender Email: ${inquiry.email}\n\nMessage:\n${inquiry.message}`,
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    const response: unknown = await upstream.json();

    if (!upstream.ok || !isRecord(response) || response.success !== true) {
      console.error("Web3Forms rejected a contact inquiry.", { status: upstream.status });
      return fallbackResponse(inquiry);
    }

    return NextResponse.json({ success: true, delivered: true });
  } catch (error) {
    console.error("Contact inquiry could not reach Web3Forms.", {
      cause: error instanceof Error ? error.name : "unknown",
    });
    return fallbackResponse(inquiry);
  } finally {
    clearTimeout(timeout);
  }
}
