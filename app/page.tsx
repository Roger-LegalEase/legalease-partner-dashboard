"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Car,
  Check,
  CreditCard,
  FileSearch,
  HeartPulse,
  Landmark,
  MapPin,
  PenLine,
  ReceiptText,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  UsersRound
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { JurisdictionGate, stateName } from "@/components/JurisdictionGate";
import { WilmaAvatar } from "@/components/WilmaAvatar";
import { getMatterConfig, matterConfigs } from "@/lib/matters";
import { cn } from "@/lib/utils";
import type { MatterConfig, MatterId } from "@/types";

const iconMap = {
  BadgeCheck,
  Car,
  CreditCard,
  FileSearch,
  HeartPulse,
  Landmark,
  PenLine,
  ReceiptText,
  Scale,
  ScrollText,
  ShieldCheck,
  UsersRound
};

export default function Home() {
  const [jurisdiction, setJurisdiction] = useState("IL");
  const [gateOpen, setGateOpen] = useState(false);
  const [selectedMatter, setSelectedMatter] = useState<MatterId>("advance-directive");
  const matter = getMatterConfig(selectedMatter) ?? matterConfigs[0];

  return (
    <main className="min-h-screen bg-cream text-navy">
      <header className="border-b border-grayWilma-200 bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <WilmaAvatar className="border border-teal/30 bg-white text-navy" />
            <div>
              <p className="font-display text-xl font-black italic leading-none text-white">Ask Wilma</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">by LegalEase</p>
            </div>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-grayWilma-100 transition hover:bg-white/15"
            onClick={() => setGateOpen(true)}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {stateName(jurisdiction)}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-0 border-x border-grayWilma-200 bg-white md:grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)_330px]">
        <aside className="border-b border-grayWilma-200 bg-grayWilma-100/70 md:min-h-[calc(100vh-65px)] md:border-b-0 md:border-r">
          <div className="border-b border-grayWilma-200 px-4 py-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-grayWilma-400">Start here</p>
            <h1 className="mt-2 font-display text-3xl font-black leading-tight text-navy">Choose the document path.</h1>
          </div>
          <div className="max-h-[420px] overflow-auto p-3 md:max-h-none">
            <MatterGroup
              title="Federal"
              matters={matterConfigs.filter((item) => item.jurisdictionType === "federal")}
              selectedMatter={selectedMatter}
              onSelect={setSelectedMatter}
            />
            <MatterGroup
              title="State-specific"
              matters={matterConfigs.filter((item) => item.jurisdictionType === "state")}
              selectedMatter={selectedMatter}
              onSelect={setSelectedMatter}
            />
          </div>
        </aside>

        <section className="min-h-[calc(100vh-65px)] bg-white">
          <div className="border-b border-grayWilma-200 px-5 py-5 md:px-7 md:py-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <Badge tone={matter.jurisdictionType === "federal" ? "blue" : "teal"}>
                  {matter.jurisdictionType === "federal" ? "Federal workflow" : `${stateName(jurisdiction)} workflow`}
                </Badge>
                <h2 className="mt-4 font-display text-4xl font-black leading-tight text-navy md:text-5xl">
                  {matter.label}
                </h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-grayWilma-600">
                  {matter.shortDescription}
                </p>
              </div>
              <Link
                href={`/chat/${selectedMatter}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-orange px-4 py-2 text-sm font-bold text-white transition hover:bg-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
              >
                Open chat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-0 md:grid-cols-3">
            <InfoStrip label="Jurisdiction" value={matter.jurisdictionType === "federal" ? "Federal" : stateName(jurisdiction)} />
            <InfoStrip label="Document" value={matter.documentLabel} />
            <InfoStrip label="Scope" value="Self-help only" />
          </div>

          <div className="px-5 py-6 md:px-7">
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-grayWilma-200 bg-cream p-5">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-teal">Wilma can help with</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-grayWilma-800">
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" /> Plain-English explanations of supported forms and terms.</li>
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" /> Guided fact collection tied to matter and jurisdiction.</li>
                  <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" /> Draft document previews from structured records.</li>
                </ul>
              </div>
              <div className="rounded-lg border border-orange/30 bg-orange/10 p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-orange">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  Guardrails
                </h3>
                <p className="mt-4 text-sm leading-6 text-grayWilma-800">
                  Wilma does not choose legal strategy, predict outcomes, decide contested authority, or tell someone what legal choice to make.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-grayWilma-200 bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-grayWilma-200 px-4 py-3">
                <p className="text-sm font-bold text-navy">First test prompt</p>
                <Badge tone="neutral">Illinois</Badge>
              </div>
              <p className="px-4 py-4 text-sm leading-6 text-grayWilma-600">
                I&apos;m in Illinois and I want an advance healthcare directive. My spouse should be my agent and my sister should be the backup. Can you generate the form?
              </p>
            </div>
          </div>
        </section>

        <aside className="border-t border-grayWilma-200 bg-grayWilma-100/70 p-4 lg:border-l lg:border-t-0">
          <div className="rounded-lg border border-grayWilma-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <WilmaAvatar className="h-10 w-10 text-sm" />
              <div>
                <p className="font-bold text-navy">Wilma is ready</p>
                <p className="text-xs text-grayWilma-600">Matter-aware and jurisdiction-aware</p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-grayWilma-600">
              <StatusRow label="State selected" value={stateName(jurisdiction)} />
              <StatusRow label="Matter selected" value={matter.label} />
              <StatusRow label="Document" value={matter.documentLabel} />
            </div>
            <Button className="mt-5 w-full" onClick={() => setGateOpen(true)} variant="secondary">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Change state
            </Button>
          </div>
        </aside>
      </div>

      <JurisdictionGate value={jurisdiction} onChange={setJurisdiction} open={gateOpen} onClose={() => setGateOpen(false)} />
    </main>
  );
}

function MatterGroup({
  title,
  matters,
  selectedMatter,
  onSelect
}: {
  title: string;
  matters: MatterConfig[];
  selectedMatter: MatterId;
  onSelect: (matter: MatterId) => void;
}) {
  return (
    <div className="mb-5">
      <h2 className="mb-2 px-2 text-xs font-bold uppercase tracking-[0.16em] text-grayWilma-400">{title}</h2>
      <div className="space-y-1">
        {matters.map((matter) => {
          const Icon = iconMap[matter.icon as keyof typeof iconMap] ?? ScrollText;
          const selected = matter.id === selectedMatter;
          return (
            <button
              key={matter.id}
              className={cn(
                "flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
                selected ? "border-teal bg-white shadow-sm" : "border-transparent hover:border-grayWilma-200 hover:bg-white"
              )}
              onClick={() => onSelect(matter.id)}
            >
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md", matter.jurisdictionType === "federal" ? "bg-wilmaBlue/10 text-wilmaBlue" : "bg-teal/10 text-teal")}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-navy">{matter.label}</span>
                <span className="block truncate text-xs text-grayWilma-600">{matter.documentLabel}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function InfoStrip({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-r border-grayWilma-200 px-5 py-4 last:border-r-0">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-grayWilma-400">{label}</p>
      <p className="mt-1 truncate text-sm font-bold text-navy">{value}</p>
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-t border-grayWilma-200 pt-3 first:border-t-0 first:pt-0">
      <span>{label}</span>
      <span className="max-w-36 text-right font-semibold text-navy">{value}</span>
    </div>
  );
}
