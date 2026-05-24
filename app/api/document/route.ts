import { NextResponse } from "next/server";
import { z } from "zod";
import { generateDocument } from "@/lib/documents/generator";

const matterSchema = z.enum([
  "daca-renewal",
  "fcra-dispute",
  "fdcpa-debt-validation",
  "foia-uscis",
  "beneficiary-update",
  "advance-directive",
  "durable-poa",
  "simple-will",
  "small-estate-affidavit",
  "legal-name-change",
  "small-claims",
  "dmv-hearing"
]);

const documentSchema = z.object({
  matter: matterSchema,
  jurisdiction: z.string().min(1),
  facts: z.record(z.unknown())
});

export async function POST(request: Request) {
  const parsed = documentSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid document request." }, { status: 400 });
  }

  try {
    const document = await generateDocument({
      matterId: parsed.data.matter,
      jurisdiction: parsed.data.jurisdiction,
      facts: parsed.data.facts
    });
    return NextResponse.json(document);
  } catch (caught) {
    return NextResponse.json(
      { error: caught instanceof Error ? caught.message : "Could not generate document." },
      { status: 400 }
    );
  }
}
