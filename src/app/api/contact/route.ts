import { NextResponse } from "next/server";

const CONTACT_EMAIL = "crackaa404@gmail.com";
const MAX_BODY_BYTES = 12_000;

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
    console.error("Contact form delivery is unavailable because WEB3FORMS_ACCESS_KEY is missing.");
    return NextResponse.json(
      { error: "Contact form delivery is not configured." },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        to: CONTACT_EMAIL,
        name: inquiry.name,
        email: inquiry.email,
        inquiryType: inquiry.inquiryType,
        subject: `[Roman Sec Inquiry] ${inquiry.inquiryType} from ${inquiry.name}`,
        replyto: inquiry.email,
        message: inquiry.message,
      }),
      cache: "no-store",
    });

    let response: unknown;
    try {
      response = await upstream.json();
    } catch {
      console.error("Web3Forms returned an invalid response.");
      return NextResponse.json(
        { error: "The inquiry could not be delivered. Please use the email fallback." },
        { status: 502 },
      );
    }

    if (!upstream.ok || !isRecord(response) || response.success !== true) {
      console.error("Web3Forms rejected a contact inquiry.", { status: upstream.status });
      return NextResponse.json(
        { error: "The inquiry could not be delivered. Please use the email fallback." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact inquiry could not reach Web3Forms.", {
      cause: error instanceof Error ? error.name : "unknown",
    });
    return NextResponse.json(
      { error: "The inquiry could not be delivered. Please use the email fallback." },
      { status: 502 },
    );
  }
}
