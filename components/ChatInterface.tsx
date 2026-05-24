"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, MapPin, Send, ShieldCheck, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DocumentPreview } from "@/components/DocumentPreview";
import { HandoffAlert } from "@/components/HandoffAlert";
import { JurisdictionGate, stateName } from "@/components/JurisdictionGate";
import { MatterSelector } from "@/components/MatterSelector";
import { WilmaAvatar } from "@/components/WilmaAvatar";
import { getMatterConfig } from "@/lib/matters";
import { cn } from "@/lib/utils";
import type { ChatMessage, MatterId } from "@/types";

type ChatApiResponse = {
  message: string;
  handoffRequired: boolean;
  handoffReason?: string;
  documentReady?: boolean;
  collectedFacts?: Record<string, unknown>;
};

const starterMessages: ChatMessage[] = [
  {
    role: "assistant",
    content: "Hi, I'm Wilma. I can help you organize the information for this form, explain plain-English steps, and prepare a draft when the matter stays in self-help scope. What would you like to work on first?"
  }
];

export function ChatInterface({ matterId }: { matterId: MatterId }) {
  const matter = getMatterConfig(matterId);
  const [jurisdiction, setJurisdiction] = useState("IL");
  const [gateOpen, setGateOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [handoff, setHandoff] = useState<{ required: boolean; reason?: string }>({ required: false });
  const [documentReady, setDocumentReady] = useState(false);
  const [facts, setFacts] = useState<Record<string, unknown>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const storageKey = useMemo(() => `ask-wilma:${matterId}:${jurisdiction}`, [matterId, jurisdiction]);

  useEffect(() => {
    const storedState = localStorage.getItem("ask-wilma:jurisdiction");
    if (storedState) {
      setJurisdiction(storedState);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ask-wilma:jurisdiction", jurisdiction);
  }, [jurisdiction]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setMessages(saved ? JSON.parse(saved) as ChatMessage[] : starterMessages);
    setHandoff({ required: false });
    setDocumentReady(false);
    setFacts({});
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, storageKey]);

  useEffect(() => {
    if (matter?.jurisdictionType === "state" && !jurisdiction) {
      setGateOpen(true);
    }
  }, [matter?.jurisdictionType, jurisdiction]);

  if (!matter) {
    return <div className="p-8">Wilma does not recognize this matter yet.</div>;
  }

  async function sendMessage(explicitMessage?: string) {
    const content = (explicitMessage ?? input).trim();
    if (!content || pending) {
      return;
    }

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matter: matterId, jurisdiction, messages: nextMessages })
      });
      const data = await response.json() as ChatApiResponse & { error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "Wilma had trouble responding.");
      }
      setMessages([...nextMessages, { role: "assistant", content: data.message }]);
      setHandoff({ required: data.handoffRequired, reason: data.handoffReason });
      setDocumentReady(Boolean(data.documentReady));
      if (data.collectedFacts) {
        setFacts(data.collectedFacts);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Wilma had trouble responding.");
      setMessages(nextMessages);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="flex items-center justify-between gap-3 border-b border-grayWilma-200 bg-navy px-4 py-3 text-white md:px-6">
        <div className="flex items-center gap-3">
          <WilmaAvatar className="border border-teal/30 bg-white text-navy" />
          <div>
            <p className="font-display text-lg font-black italic leading-none text-white">Ask Wilma</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">by LegalEase</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-grayWilma-100 transition hover:bg-white/15"
            onClick={() => setGateOpen(true)}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {stateName(jurisdiction)}
          </button>
        </div>
      </header>

      <main className="grid flex-1 overflow-hidden border-x border-grayWilma-200 bg-white lg:grid-cols-[290px_minmax(0,1fr)_360px]">
        <aside className="max-h-72 overflow-auto border-b border-grayWilma-200 bg-grayWilma-100/70 p-3 lg:max-h-none lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-[0.16em] text-grayWilma-400">
            <Menu className="h-4 w-4" aria-hidden="true" />
            Matters
          </div>
          <MatterSelector selectedMatter={matterId} />
        </aside>

        <section className="flex min-h-0 flex-col bg-cream">
          <div className="border-b border-grayWilma-200 bg-white px-4 py-4 md:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", matter.jurisdictionType === "federal" ? "bg-wilmaBlue/10 text-wilmaBlue" : "bg-teal/10 text-teal")}>
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-black text-navy">{matter.label}</h1>
                  <p className="text-sm text-grayWilma-600">{matter.shortDescription}</p>
                </div>
              </div>
              <Badge tone={handoff.required ? "orange" : "teal"}>{handoff.required ? "Handoff suggested" : "In scope"}</Badge>
            </div>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
            {messages.map((message, index) => <MessageBubble key={`${message.role}-${index}`} message={message} />)}
            {pending ? <TypingBubble /> : null}
            {error ? (
              <div className="rounded-lg border border-danger/25 bg-danger/10 p-3 text-sm text-danger">
                {error}
              </div>
            ) : null}
            <div className="lg:hidden">
              <DocumentPreview matter={matterId} jurisdiction={jurisdiction} documentReady={documentReady} facts={facts} />
            </div>
          </div>

          {handoff.required ? <HandoffAlert reason={handoff.reason} /> : null}

          <form
            className="flex items-end gap-2 border-t border-grayWilma-200 bg-white p-3 md:p-4"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
          >
            <label className="sr-only" htmlFor="chat-input">Message Wilma</label>
            <textarea
              id="chat-input"
              rows={1}
              className="max-h-36 min-h-11 flex-1 resize-none rounded-lg border border-grayWilma-200 bg-grayWilma-100 px-3 py-2 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
              placeholder="Ask Wilma about this document..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void sendMessage();
                }
              }}
            />
            <Button className="h-11 w-11 px-0" disabled={pending || !input.trim()} aria-label="Send message">
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </section>

        <aside className="hidden min-h-0 overflow-y-auto border-l border-grayWilma-200 bg-grayWilma-100/70 p-4 lg:block">
          <div className="mb-3 px-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-grayWilma-400">Document</p>
            <p className="mt-1 text-sm text-grayWilma-600">{matter.documentLabel}</p>
          </div>
          <DocumentPreview matter={matterId} jurisdiction={jurisdiction} documentReady={documentReady} facts={facts} />
        </aside>
      </main>

      <JurisdictionGate
        value={jurisdiction}
        onChange={setJurisdiction}
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        required={matter.jurisdictionType === "state" && !jurisdiction}
      />
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}>
      {!isUser ? <WilmaAvatar className="h-8 w-8 text-sm" /> : null}
      <div className={cn("max-w-[82%] rounded-xl px-4 py-3 text-sm leading-6 shadow-sm", isUser ? "rounded-tr-sm bg-navy text-white" : "rounded-tl-sm border border-grayWilma-200 bg-white text-grayWilma-800")}>
        {message.content}
      </div>
      {isUser ? (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-grayWilma-200 bg-white text-grayWilma-600">
          <UserRound className="h-4 w-4" aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex items-center gap-3">
      <WilmaAvatar className="h-8 w-8 text-sm" />
      <div className="flex items-center gap-1 rounded-xl rounded-tl-sm border border-grayWilma-200 bg-white px-4 py-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-teal" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-teal [animation-delay:120ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-teal [animation-delay:240ms]" />
      </div>
    </div>
  );
}
