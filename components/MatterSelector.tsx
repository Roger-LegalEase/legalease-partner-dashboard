"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeCheck, Car, CreditCard, FileSearch, HeartPulse, Landmark, PenLine, ReceiptText, Scale, ScrollText, ShieldCheck, UsersRound } from "lucide-react";
import { federalMatters, stateMatters } from "@/lib/matters";
import type { MatterConfig, MatterId } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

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

function MatterLink({ matter, selected }: { matter: MatterConfig; selected?: boolean }) {
  const Icon = iconMap[matter.icon as keyof typeof iconMap] ?? ScrollText;
  return (
    <Link
      href={`/chat/${matter.id}`}
      className={cn(
        "flex min-h-12 items-center gap-3 rounded-md px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
        selected ? "bg-teal/10 text-navy" : "text-grayWilma-600 hover:bg-grayWilma-100"
      )}
    >
      <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md", matter.jurisdictionType === "federal" ? "bg-wilmaBlue/10 text-wilmaBlue" : "bg-teal/10 text-teal")}>
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold leading-5">{matter.label}</span>
        <span className="block truncate text-xs text-grayWilma-600">{matter.documentLabel}</span>
      </span>
      <Badge tone={matter.jurisdictionType === "federal" ? "blue" : "teal"}>{matter.jurisdictionType === "federal" ? "Fed" : "State"}</Badge>
    </Link>
  );
}

export function MatterSelector({ selectedMatter }: { selectedMatter?: MatterId }) {
  const pathname = usePathname();
  const selected = selectedMatter ?? pathname.split("/").pop();

  return (
    <nav aria-label="Matter selector" className="space-y-5">
      <div>
        <h2 className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.16em] text-grayWilma-400">Federal</h2>
        <div className="space-y-1">
          {federalMatters.map((matter) => (
            <MatterLink key={matter.id} matter={matter} selected={selected === matter.id} />
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.16em] text-grayWilma-400">State-specific</h2>
        <div className="space-y-1">
          {stateMatters.map((matter) => (
            <MatterLink key={matter.id} matter={matter} selected={selected === matter.id} />
          ))}
        </div>
      </div>
    </nav>
  );
}
