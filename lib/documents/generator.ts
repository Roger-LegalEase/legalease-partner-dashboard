import { readFile } from "node:fs/promises";
import path from "node:path";
import Handlebars from "handlebars";
import { loadKBRecord } from "@/lib/knowledge/loader";
import type { GeneratedDocument, MatterId } from "@/types";

const templateMap: Partial<Record<MatterId, string>> = {
  "fcra-dispute": "fcra-dispute.hbs",
  "fdcpa-debt-validation": "fdcpa-debt-validation.hbs",
  "foia-uscis": "foia-uscis.hbs",
  "beneficiary-update": "beneficiary-update.hbs",
  "advance-directive": "il-advance-directive.hbs"
};

export async function generateDocument(args: {
  matterId: MatterId;
  jurisdiction: string;
  facts: Record<string, unknown>;
}): Promise<GeneratedDocument> {
  const kb = await loadKBRecord({ matterId: args.matterId, jurisdiction: args.jurisdiction });
  if (!kb.supported) {
    throw new Error("This matter is not supported for document generation yet.");
  }

  const missing = kb.requiredFacts.filter((fact) => fact.required && !args.facts[fact.key]);
  if (missing.length) {
    throw new Error(`Missing required facts: ${missing.map((fact) => fact.label).join(", ")}`);
  }

  const templateName = templateMap[args.matterId];
  if (!templateName) {
    throw new Error("No document template exists for this matter yet.");
  }

  const filePath = path.join(process.cwd(), "lib", "documents", "templates", templateName);
  const source = await readFile(filePath, "utf8");
  const template = Handlebars.compile(source);
  const documentText = template({
    ...args.facts,
    jurisdiction: kb.jurisdiction,
    documentTitle: kb.documentTitle,
    generatedDate: new Date().toLocaleDateString("en-US")
  });

  return {
    title: kb.documentTitle,
    subtitle: `${kb.jurisdiction} · ${kb.title}`,
    documentText,
    executionRequirements: kb.executionRequirements,
    filingRequirements: kb.filingRequirements,
    warnings: kb.disclaimers
  };
}
