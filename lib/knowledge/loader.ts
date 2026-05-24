import { readFile } from "node:fs/promises";
import { resolveKBPath } from "@/lib/agent/jurisdiction-router";
import type { KBRecord, MatterId } from "@/types";

export async function loadKBRecord(args: {
  matterId: MatterId;
  jurisdiction: string;
}): Promise<KBRecord> {
  const resolved = await resolveKBPath(args);
  if (!resolved.supported || !resolved.filePath) {
    return {
      matterId: args.matterId,
      jurisdictionType: "state",
      jurisdiction: args.jurisdiction,
      title: "Unsupported matter",
      description: "No knowledge-base record exists for this matter and jurisdiction.",
      supported: false,
      documentTitle: "Unsupported document",
      plainEnglishSummary: "Wilma can help organize your information, but this document is not supported yet.",
      requiredFacts: [],
      executionRequirements: [],
      filingRequirements: [],
      scopeAllowed: ["Organize user-provided information.", "Explain that this matter is not supported yet."],
      scopeForbidden: ["Generate unsupported legal documents.", "Provide legal advice."],
      handoffTriggers: ["User asks for legal advice."],
      disclaimers: ["Wilma does not provide legal advice."],
      sourceNotes: []
    };
  }

  const raw = await readFile(resolved.filePath, "utf8");
  const parsed = JSON.parse(raw) as KBRecord;
  return { ...parsed, supported: parsed.supported && resolved.supported };
}
