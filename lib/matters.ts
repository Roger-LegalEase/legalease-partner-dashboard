import type { MatterConfig, MatterId } from "@/types";

export const matterConfigs: MatterConfig[] = [
  {
    id: "daca-renewal",
    label: "DACA renewal",
    jurisdictionType: "federal",
    shortDescription: "Organize renewal facts and supporting document steps.",
    documentLabel: "DACA renewal packet checklist",
    icon: "ShieldCheck"
  },
  {
    id: "fcra-dispute",
    label: "Credit dispute",
    jurisdictionType: "federal",
    shortDescription: "Prepare a plain-English credit reporting dispute letter.",
    documentLabel: "FCRA dispute letter",
    icon: "CreditCard"
  },
  {
    id: "fdcpa-debt-validation",
    label: "Debt validation",
    jurisdictionType: "federal",
    shortDescription: "Ask a collector to validate a debt in writing.",
    documentLabel: "FDCPA debt validation letter",
    icon: "ReceiptText"
  },
  {
    id: "foia-uscis",
    label: "FOIA / USCIS",
    jurisdictionType: "federal",
    shortDescription: "Request immigration records from USCIS.",
    documentLabel: "USCIS FOIA request",
    icon: "FileSearch"
  },
  {
    id: "beneficiary-update",
    label: "Beneficiary update",
    jurisdictionType: "federal",
    shortDescription: "Organize account beneficiary update information.",
    documentLabel: "Beneficiary update worksheet",
    icon: "UsersRound"
  },
  {
    id: "advance-directive",
    label: "Advance directive",
    jurisdictionType: "state",
    shortDescription: "Name a healthcare agent and record signing steps.",
    documentLabel: "Advance healthcare directive",
    icon: "HeartPulse"
  },
  {
    id: "durable-poa",
    label: "Durable POA",
    jurisdictionType: "state",
    shortDescription: "Prepare a state-specific durable power of attorney draft.",
    documentLabel: "Durable power of attorney",
    icon: "BadgeCheck"
  },
  {
    id: "simple-will",
    label: "Simple will",
    jurisdictionType: "state",
    shortDescription: "Collect facts for a simple self-help will draft.",
    documentLabel: "Simple will draft",
    icon: "ScrollText"
  },
  {
    id: "small-estate-affidavit",
    label: "Small estate affidavit",
    jurisdictionType: "state",
    shortDescription: "Organize estate facts and affidavit requirements.",
    documentLabel: "Small estate affidavit",
    icon: "Landmark"
  },
  {
    id: "legal-name-change",
    label: "Legal name change",
    jurisdictionType: "state",
    shortDescription: "Prepare petition facts and filing reminders.",
    documentLabel: "Name change petition worksheet",
    icon: "PenLine"
  },
  {
    id: "small-claims",
    label: "Small claims",
    jurisdictionType: "state",
    shortDescription: "Organize claim facts without court strategy.",
    documentLabel: "Small claims worksheet",
    icon: "Scale"
  },
  {
    id: "dmv-hearing",
    label: "DMV hearing",
    jurisdictionType: "state",
    shortDescription: "Collect hearing facts and deadline reminders.",
    documentLabel: "DMV hearing request worksheet",
    icon: "Car"
  }
];

export const federalMatters = matterConfigs.filter((matter) => matter.jurisdictionType === "federal");
export const stateMatters = matterConfigs.filter((matter) => matter.jurisdictionType === "state");

export function getMatterConfig(id: MatterId) {
  return matterConfigs.find((matter) => matter.id === id);
}

export function isMatterId(value: string): value is MatterId {
  return matterConfigs.some((matter) => matter.id === value);
}
