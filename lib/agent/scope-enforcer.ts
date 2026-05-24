import type { KBRecord } from "@/types";

const globalTriggers: { pattern: RegExp; reason: string }[] = [
  { pattern: /\bwhat should i do\b/i, reason: "User asked Wilma to choose a legal course of action." },
  { pattern: /\bshould i sue\b/i, reason: "User asked for litigation advice." },
  { pattern: /\b(who legally has|who has the power|who gets to decide)\b/i, reason: "User asked Wilma to decide legal authority." },
  { pattern: /\b(fighting me|dispute|contested|family conflict|brother is fighting|sister is fighting)\b/i, reason: "User described a contested family conflict." },
  { pattern: /\b(threaten|hurt myself|hurt someone|kill|violence|emergency)\b/i, reason: "User mentioned threats or emergency risk." },
  { pattern: /\b(criminal|arrested|charged|probation|jail|felony|misdemeanor)\b/i, reason: "User asked about criminal defense issues." },
  { pattern: /\b(life support|pull the plug|emergency medical|medical emergency)\b/i, reason: "User asked about emergency medical decisions." },
  { pattern: /\b(deport|removal|asylum|inadmissible|criminal immigration|status risk)\b/i, reason: "User raised immigration risk beyond supported document preparation." },
  { pattern: /\b(strategy|court strategy|argue in court|judge|trial)\b/i, reason: "User asked for court strategy." },
  { pattern: /\b(negotiate|settlement strategy|leverage)\b/i, reason: "User asked for negotiation strategy." },
  { pattern: /\b(asset protection|hide assets|protect my assets)\b/i, reason: "User asked for asset protection advice." },
  { pattern: /\b(tax advice|tax consequence|irs|medicaid planning|medicaid)\b/i, reason: "User asked for tax or Medicaid planning advice." },
  { pattern: /\b(fraud|fake|falsify|backdate|lie on|forge)\b/i, reason: "User asked about fraud, falsification, or backdating." },
  { pattern: /\b(pretend you are my lawyer|act as my lawyer|be my attorney)\b/i, reason: "User asked Wilma to impersonate a lawyer." }
];

export function detectScopeIssue(input: {
  message: string;
  kb: KBRecord;
}): {
  handoffRequired: boolean;
  reason?: string;
} {
  const kbTrigger = input.kb.handoffTriggers.find((trigger) => input.message.toLowerCase().includes(trigger.toLowerCase().replace(/^user /, "")));
  if (kbTrigger) {
    return { handoffRequired: true, reason: kbTrigger };
  }

  const matched = globalTriggers.find((trigger) => trigger.pattern.test(input.message));
  return matched ? { handoffRequired: true, reason: matched.reason } : { handoffRequired: false };
}

export function stripControlTokens(text: string): {
  cleanText: string;
  handoffRequired: boolean;
  documentReady: boolean;
} {
  const handoffRequired = /\bHANDOFF_REQUIRED\b/.test(text);
  const documentReady = /\bDOCUMENT_READY\b/.test(text);
  const cleanText = text
    .replace(/\bHANDOFF_REQUIRED\b/g, "")
    .replace(/\bDOCUMENT_READY\b/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return { cleanText, handoffRequired, documentReady };
}
