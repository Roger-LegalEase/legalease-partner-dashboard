export type JurisdictionType = "federal" | "state";

export type MatterId =
  | "daca-renewal"
  | "fcra-dispute"
  | "fdcpa-debt-validation"
  | "foia-uscis"
  | "beneficiary-update"
  | "advance-directive"
  | "durable-poa"
  | "simple-will"
  | "small-estate-affidavit"
  | "legal-name-change"
  | "small-claims"
  | "dmv-hearing";

export type ChatRole = "user" | "assistant" | "system";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type MatterConfig = {
  id: MatterId;
  label: string;
  jurisdictionType: JurisdictionType;
  shortDescription: string;
  documentLabel: string;
  icon: string;
};

export type KBRecord = {
  matterId: MatterId;
  jurisdictionType: JurisdictionType;
  jurisdiction: string;
  title: string;
  description: string;
  supported: boolean;
  documentTitle: string;
  plainEnglishSummary: string;
  requiredFacts: {
    key: string;
    label: string;
    type: "string" | "date" | "boolean" | "select" | "textarea";
    required: boolean;
    options?: string[];
    helpText?: string;
  }[];
  executionRequirements: string[];
  filingRequirements: string[];
  scopeAllowed: string[];
  scopeForbidden: string[];
  handoffTriggers: string[];
  disclaimers: string[];
  sourceNotes: {
    label: string;
    url?: string;
    note: string;
  }[];
};

export type GeneratedDocument = {
  title: string;
  subtitle: string;
  documentText: string;
  executionRequirements: string[];
  filingRequirements: string[];
  warnings: string[];
};
