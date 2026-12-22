"use client";

import { Send, X } from "lucide-react";
import { FormEvent, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const WELCOME_NOTE =
  "Hello! Welcome to Inam Ul Hassan Roman's portfolio. What would you like to know about him?";

const MAX_MESSAGES = 8;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_OUTBOUND_MESSAGE_LENGTH = 900;

function RobotMark({
  size = 24,
  wave = false,
}: {
  size?: number;
  wave?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M24 8V5.5m-8 3.8 1.2-2m13.6 0 1.2 2"
        stroke="#22D3EE"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="4" r="1.6" fill="#22D3EE" />
      <path
        d="M18 29v3m12-3v3"
        stroke="#16C784"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15 32h18a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4Z"
        stroke="#E2E8F0"
        strokeWidth="1.7"
      />
      <path
        d="M19 46v-1m10 1v-1m-18-8-3 2v3m25-6 2.5 2"
        stroke="#E2E8F0"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="11"
        y="10"
        width="26"
        height="19"
        rx="7"
        stroke="#E2E8F0"
        strokeWidth="1.8"
      />
      <path
        d="M16 18.5h16"
        stroke="#22D3EE"
        strokeWidth="1"
        strokeLinecap="round"
        opacity=".45"
      />
      <circle className="robot-eye" cx="19" cy="19" r="1.8" fill="#22D3EE" />
      <circle className="robot-eye" cx="29" cy="19" r="1.8" fill="#22D3EE" />
      <path
        d="M21 24h6"
        stroke="#16C784"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g
        className={
          wave
            ? "robot-wave-arm group-hover:animate-[robot-wave_1.1s_ease-in-out_infinite]"
            : undefined
        }
        style={{ transformOrigin: "8% 93%", transformBox: "fill-box" }}
      >
        <path
          d="m34 26 4-4.3 1-5.3"
          stroke="#E2E8F0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="38" cy="21.7" r="1.4" fill="#16C784" />
        <path
          d="M39 17v-4.5c0-1 1.5-1 1.5 0V16v-5c0-1 1.5-1 1.5 0v5-4c0-1 1.5-1 1.5 0v4-2.8c0-1 1.5-1 1.5 0V18c0 3-2.1 5-5.1 5h-2c-2 0-3.5-1.2-4.2-3.1l-.9-2.2c-.4-1.1 1-1.8 1.6-.7l1.5 2"
          stroke="#E2E8F0"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH || isSending) return;

    const userMessage: ChatMessage = { role: "user", content };
    const conversation = [...messages, userMessage]
      .filter(
        (message): message is ChatMessage =>
          (message.role === "user" || message.role === "assistant") &&
          typeof message.content === "string" &&
          message.content.trim().length > 0,
      )
      .map((message) => ({
        role: message.role,
        content: message.content.trim().slice(0, MAX_OUTBOUND_MESSAGE_LENGTH).trimEnd(),
      }))
      .filter((message) => message.content.length > 0)
      .slice(-MAX_MESSAGES);

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error(`Chat API returned an invalid response (HTTP ${response.status}).`);
      }

      if (!response.ok) {
        const detail =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error.slice(0, 500)
            : `Chat API request failed (HTTP ${response.status}).`;
        throw new Error(detail);
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("reply" in result) ||
        typeof result.reply !== "string"
      ) {
        throw new Error("The chat service returned an invalid response.");
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: result.reply,
      };
      setMessages((current) =>
        [...current, assistantMessage].slice(-20),
      );
    } catch (sendError) {
      console.error("Portfolio chatbot request failed.", sendError);
      const detail =
        sendError instanceof Error
          ? sendError.message
          : "Unable to reach the chat service. Please try again.";
      const errorMessage: ChatMessage = {
        role: "assistant",
        content: `Sorry, I couldn't get a reply: ${detail}`,
      };
      setMessages((current) =>
        [...current, errorMessage].slice(-20),
      );
    } finally {
      setIsSending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <>
      {isOpen && (
        <section
          aria-label="Roman Assistant"
          className="chatbot-panel fixed top-36 right-4 z-50 flex h-[min(620px,72vh)] max-h-[72vh] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B111E]/95 shadow-2xl backdrop-blur-md sm:top-36 sm:right-8"
        >
          <header className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="robot-badge grid h-9 w-9 place-items-center rounded-xl">
                <RobotMark size={24} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#F3F5F8]">
                  Roman Assistant
                </h2>
                <p className="flex items-center gap-1.5 text-[10px] text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16C784]" />
                  Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="grid h-9 w-9 place-items-center rounded-lg text-[#94A3B8] transition hover:bg-white/[0.06] hover:text-white"
            >
              <X size={18} />
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            <div className="max-w-[95%] rounded-xl border border-[#16C784]/15 bg-[#16C784]/[0.06] px-3 py-2.5 text-sm leading-6 text-[#D1D9E3]">
              {WELCOME_NOTE}
            </div>

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] rounded-xl px-3 py-2.5 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto bg-emerald-400/[0.12] text-[#DDF8EB]"
                    : "border border-white/[0.07] bg-white/[0.03] text-[#D1D9E3]"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
              </div>
            ))}

            {isSending && (
              <p className="text-xs text-[#94A3B8]" role="status">
                Preparing a concise answer...
              </p>
            )}
          </div>

          <form onSubmit={submit} className="border-t border-white/[0.08] p-3">
            <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-[#0F172A] p-2 focus-within:border-[#16C784]/60">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                maxLength={MAX_MESSAGE_LENGTH}
                rows={1}
                aria-label="Your message"
                placeholder="Ask something about Roman..."
                className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-1 py-2 text-sm leading-5 text-[#F3F5F8] outline-none placeholder:text-[#687789]"
              />
              <button
                type="submit"
                disabled={!input.trim() || input.length > MAX_MESSAGE_LENGTH || isSending}
                aria-label="Send message"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#16C784] text-[#07110D] transition hover:bg-[#34D399] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Roman Assistant is open" : "Open Roman Assistant"}
        aria-expanded={isOpen}
        className="chatbot-launcher group fixed top-20 right-4 z-50 grid h-14 w-14 place-items-center rounded-full border border-transparent text-[#16C784] shadow-[0_0_24px_rgba(22,199,132,0.25)] transition sm:top-20 sm:right-8"
      >
        <RobotMark size={34} wave />
      </button>
    </>
  );
}
