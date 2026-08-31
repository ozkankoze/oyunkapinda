"use client";

import { MessageCircle, X, Send, Headphones } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  from: "agent" | "user";
  text: string;
}

const OPENING: Message[] = [
  {
    id: 1,
    from: "agent",
    text: `Merhaba 👋 ${BRAND.name} destek ekibinden Deniz. Size nasıl yardımcı olabilirim?`,
  },
];

const QUICK_REPLIES = [
  "Siparişim ne zaman teslim edilir?",
  "Hesap paylaşımı nasıl çalışıyor?",
  "Garanti kapsamı nedir?",
];

/**
 * Canlı destek widget'ı — şimdilik yalnızca frontend mock.
 * Gerçek entegrasyonda `send` fonksiyonu bir destek API'sine bağlanacak.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(OPENING);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { id: Date.now(), from: "user", text: trimmed }]);
    setDraft("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: Date.now() + 1,
          from: "agent",
          text: "Mesajınızı aldım, hemen bakıyorum. Sipariş numaranızı paylaşabilir misiniz?",
        },
      ]);
    }, 1300);
  }

  return (
    <>
      {/* Panel */}
      <div
        role="dialog"
        aria-label="Canlı destek"
        aria-hidden={!open}
        className={cn(
          "fixed bottom-20 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden",
          "rounded-2xl border border-line-strong bg-surface shadow-[var(--shadow-lift)]",
          "origin-bottom-right transition-all duration-300 ease-out sm:bottom-24 sm:right-6",
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
      >
        {/* Başlık */}
        <div className="flex items-center gap-3 border-b border-line bg-surface-2 p-3.5">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-gradient">
            <Headphones className="h-4 w-4 text-[#07121a]" aria-hidden="true" />
            <span className="pulse-ring absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface-2 bg-success" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-fg">Canlı destek</p>
            <p className="text-[11px] text-success">Çevrimiçi · ort. 12 dk yanıt</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Sohbeti kapat"
            className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-3 hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mesajlar */}
        <div ref={listRef} className="thin-scrollbar flex max-h-72 min-h-48 flex-col gap-2.5 overflow-y-auto p-3.5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                m.from === "agent"
                  ? "self-start rounded-bl-md bg-surface-2 text-fg-secondary"
                  : "self-end rounded-br-md bg-brand-gradient font-medium",
              )}
            >
              {m.text}
            </div>
          ))}
          {typing ? (
            <div className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                  style={{ animationDelay: `${i * 140}ms` }}
                />
              ))}
              <span className="sr-only">Temsilci yazıyor</span>
            </div>
          ) : null}
        </div>

        {/* Hızlı yanıtlar */}
        {messages.length <= 1 ? (
          <div className="flex flex-wrap gap-1.5 px-3.5 pb-2">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11px] text-fg-secondary transition-colors hover:border-primary/50 hover:text-primary"
              >
                {q}
              </button>
            ))}
          </div>
        ) : null}

        {/* Giriş */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
          className="flex items-center gap-2 border-t border-line p-2.5"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Mesajınızı yazın..."
            aria-label="Destek mesajı"
            className="h-9 min-w-0 flex-1 rounded-xl border border-line bg-surface-2 px-3 text-[13px] text-fg outline-none transition-colors placeholder:text-muted-dark focus:border-primary/60"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Gönder"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-gradient transition-opacity disabled:opacity-40"
          >
            <Send className="h-4 w-4 text-[#07121a]" />
          </button>
        </form>
      </div>

      {/* Açma butonu */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Canlı desteği kapat" : "Canlı destek sohbetini aç"}
        aria-expanded={open}
        className={cn(
          "fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full",
          "bg-brand-gradient shadow-[0_10px_36px_-8px_rgba(79,142,247,0.75)]",
          "transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6",
        )}
      >
        {open ? (
          <X className="h-6 w-6 text-[#07121a]" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6 text-[#07121a]" />
            <span className="pulse-ring absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-[#0b0a18] bg-success" />
          </>
        )}
      </button>
    </>
  );
}
