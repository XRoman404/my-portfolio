"use client";

import {
  Bot,
  Check,
  Copy,
  LoaderCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const QUICK_PROMPTS = [
  "Why hire Roman?",
  "VAPT & Security Skills",
  "Get Roman's Email",
  "AI & Python SecOps",
];
const MAX_MESSAGE_LENGTH = 2_000;
const LINK_PATTERN =
  /(https?:\/\/[^\s<]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|@roman_xsec)/gi;

function renderLinkedText(text: string) {
  return text.split(LINK_PATTERN).map((part, index) => {
    if (!part) return null;

    if (/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(part)) {
      return (
        <a
          key={index}
          href={`mailto:${part}`}
          className="text-emerald-300 underline decoration-emerald-500/40 underline-offset-2 hover:text-emerald-200"
        >
          {part}
        </a>
      );
    }

    if (part.toLowerCase() === "@roman_xsec") {
      return (
        <a
          key={index}
          href="https://instagram.com/roman_xsec"
          target="_blank"
          rel="noreferrer"
          className="text-emerald-300 underline decoration-emerald-500/40 underline-offset-2 hover:text-emerald-200"
        >
          {part}
        </a>
      );
    }

    if (/^https?:\/\//i.test(part)) {
      const url = part.replace(/[.,!?;:)\]]+$/, "");
      const punctuation = part.slice(url.length);
      return (
        <span key={index}>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="break-all text-emerald-300 underline decoration-emerald-500/40 underline-offset-2 hover:text-emerald-200"
          >
            {url}
          </a>
          {punctuation}
        </span>
      );
    }

    return part;
  });
}

export function RomanAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copyError, setCopyError] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, error, isSending, isOpen]);

  async function sendMessage(text: string, retry = false) {
    const content = text.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH || isSending) return;

    const conversation = retry
      ? messages
      : [...messages, { role: "user" as const, content }];
    if (!retry) {
      setMessages(conversation);
      setInput("");
    }
    setError(null);
    setIsSending(true);

    try {
      const request = () =>
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: conversation.slice(-6) }),
        });
      let response: Response;
      try {
        response = await request();
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 500));
        try {
          response = await request();
        } catch (sendError) {
          throw new Error("Unable to reach the assistant. Please try again.", {
            cause: sendError,
          });
        }
      }

      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error(`The assistant returned an invalid response (HTTP ${response.status}).`);
      }

      if (!response.ok) {
        const detail =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : typeof result === "object" &&
                result !== null &&
                "reply" in result &&
                typeof result.reply === "string"
              ? result.reply
            : `The request failed (HTTP ${response.status}).`;
        throw new Error(detail);
      }

      const assistantReply =
        typeof result === "object" && result !== null && "reply" in result
          ? result.reply
          : null;
      if (
        typeof assistantReply !== "string" ||
        !assistantReply.trim()
      ) {
        throw new Error("The assistant returned an invalid reply.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: assistantReply },
      ]);
    } catch (sendError) {
      console.error("Roman Assistant request failed.", sendError);
      setError(
        sendError instanceof Error
          ? sendError.message
          : "Unable to reach the assistant. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  async function copyMessage(content: string, index: number) {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  const lastUserMessage = [...messages].reverse().find(({ role }) => role === "user");

  return (
    <>
      {isOpen && (
        <section
          aria-label="Roman Assistant"
          className="assistant-panel fixed top-32 right-4 z-50 flex h-[min(620px,75vh)] max-h-[min(75vh,calc(100dvh-10rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#070B0E]/95 shadow-[0_0_48px_rgba(16,185,129,0.12)] backdrop-blur-xl md:top-36 md:right-6"
        >
          <header className="flex items-center justify-between border-b border-emerald-500/20 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                <Bot size={21} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Roman Assistant</h2>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
                  <ShieldCheck size={12} />
                  Authorized security scope
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Roman Assistant"
              className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <X size={18} />
            </button>
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="max-w-[95%] rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2.5 text-sm leading-6 text-slate-200">
              Hi, I’m Roman Assistant—Roman’s tactical portfolio concierge. Ask about his security work, experience, or ways to connect.
            </div>

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex items-end gap-2 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="max-w-[90%] rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-sm leading-6 text-slate-200">
                    <p className="whitespace-pre-wrap break-words">
                      {renderLinkedText(message.content)}
                    </p>
                  </div>
                )}
                {message.role === "user" && (
                  <div className="max-w-[90%] rounded-xl bg-emerald-500/15 px-3 py-2.5 text-sm leading-6 text-emerald-50">
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                  </div>
                )}
                {message.role === "assistant" && (
                  <button
                    type="button"
                    onClick={() => void copyMessage(message.content, index)}
                    aria-label={copiedIndex === index ? "Response copied" : "Copy response"}
                    title={copiedIndex === index ? "Copied" : "Copy response"}
                    className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-md text-slate-500 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    {copiedIndex === index ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                )}
              </div>
            ))}

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    disabled={isSending}
                    className="rounded-full border border-emerald-500/25 px-3 py-1.5 text-xs text-emerald-200 transition hover:border-emerald-400/60 hover:bg-emerald-500/10 disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isSending && (
              <p className="flex items-center gap-2 text-xs text-slate-400" role="status">
                <LoaderCircle size={14} className="animate-spin text-emerald-400" />
                Roman is thinking…
              </p>
            )}

            {error && (
              <div className="rounded-xl border border-red-400/20 bg-red-400/[0.06] p-3 text-sm text-red-200" role="alert">
                <p>{error}</p>
                {lastUserMessage && (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastUserMessage.content, true)}
                    disabled={isSending}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-100 underline underline-offset-2 disabled:opacity-50"
                  >
                    <RotateCcw size={12} />
                    Retry
                  </button>
                )}
              </div>
            )}
            {copyError && (
              <p className="text-xs text-slate-400" role="status">
                Clipboard access is unavailable. Select the response to copy it.
              </p>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          <form onSubmit={submit} className="border-t border-emerald-500/20 p-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1114] p-2 transition focus-within:border-emerald-500/50">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={MAX_MESSAGE_LENGTH}
                aria-label="Message Roman Assistant"
                placeholder="Ask Roman Assistant…"
                className="h-9 min-w-0 flex-1 bg-transparent px-1 text-sm text-slate-100 outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSending}
                aria-label="Send message"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500 text-[#07110D] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
            <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-wider text-slate-500">
              Portfolio guidance · authorized testing only
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close Roman Assistant" : "Open Roman Assistant"}
        aria-expanded={isOpen}
        className="fixed top-16 right-4 z-50 grid h-14 w-14 place-items-center rounded-full border border-emerald-500/30 bg-[#070B0E] text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,0.2)] transition hover:border-emerald-400/70 hover:bg-[#0B1114] hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 md:top-20 md:right-6"
      >
        {isOpen ? <X size={23} /> : <Bot className="assistant-bot-idle" size={25} />}
      </button>
    </>
  );
}
