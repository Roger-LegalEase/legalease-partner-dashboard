import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { buildSystemPrompt } from "@/lib/agent/system-prompt";
import { detectScopeIssue, stripControlTokens } from "@/lib/agent/scope-enforcer";
import { getMatterConfig } from "@/lib/matters";
import { loadKBRecord } from "@/lib/knowledge/loader";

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

const chatSchema = z.object({
  matter: matterSchema,
  jurisdiction: z.string().min(1),
  messages: z.array(z.object({
    role: z.enum(["user", "assistant", "system"]),
    content: z.string().min(1)
  })).min(1)
});

export async function POST(request: Request) {
  const parsed = chatSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid chat request." }, { status: 400 });
  }

  const { matter: matterId, jurisdiction, messages } = parsed.data;
  const matter = getMatterConfig(matterId);
  if (!matter) {
    return NextResponse.json({ error: "Unknown matter." }, { status: 400 });
  }

  const kb = await loadKBRecord({ matterId, jurisdiction });
  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
  const preCheck = detectScopeIssue({ message: latestUserMessage, kb });
  if (preCheck.handoffRequired) {
    return NextResponse.json({
      message: "I want to make sure you get the right help. I can help you organize the facts, but this question may need a licensed attorney or legal aid organization.",
      handoffRequired: true,
      handoffReason: preCheck.reason,
      documentReady: false,
      collectedFacts: extractFacts(messages)
    });
  }

  const system = buildSystemPrompt({ matter, jurisdiction: matter.jurisdictionType === "federal" ? "federal" : jurisdiction, kb });
  const apiKey = process.env.ANTHROPIC_API_KEY;
  let rawMessage = "";

  if (apiKey) {
    const anthropic = new Anthropic({ apiKey });
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 700,
      system,
      messages: messages
        .filter((message) => message.role !== "system")
        .map((message) => ({ role: message.role === "assistant" ? "assistant" as const : "user" as const, content: message.content }))
    });
    rawMessage = response.content
      .map((block) => ("text" in block ? block.text : ""))
      .join("\n")
      .trim();
  } else {
    rawMessage = buildLocalAssistantMessage({ latestUserMessage, kb });
  }

  const stripped = stripControlTokens(rawMessage);
  const postCheck = detectScopeIssue({ message: stripped.cleanText, kb });

  return NextResponse.json({
    message: stripped.cleanText,
    handoffRequired: stripped.handoffRequired || postCheck.handoffRequired,
    handoffReason: postCheck.reason,
    documentReady: stripped.documentReady,
    collectedFacts: extractFacts(messages)
  });
}

function buildLocalAssistantMessage({ latestUserMessage, kb }: { latestUserMessage: string; kb: Awaited<ReturnType<typeof loadKBRecord>> }) {
  const facts = extractFacts([{ role: "user", content: latestUserMessage }]);
  const missing = kb.requiredFacts.filter((fact) => fact.required && !facts[fact.key]);
  if (!kb.supported) {
    return `I can help you organize the information for ${kb.title}, but this jurisdiction-specific document is not supported yet. I should not generate a form until the official rules are added.`;
  }
  if (missing.length) {
    const next = missing.slice(0, 2).map((fact) => fact.label.toLowerCase()).join(" and ");
    return `I can help organize this for ${kb.title}. Before I generate a draft, I need ${next}.`;
  }
  return `I have the required basics for ${kb.title}. I can generate a plain-text preview from your confirmed facts.\nDOCUMENT_READY`;
}

function extractFacts(messages: { role: string; content: string }[]) {
  const text = messages.filter((message) => message.role === "user").map((message) => message.content).join("\n");
  const facts: Record<string, unknown> = {};
  const nameMatch = text.match(/\b(?:my name is|i am|i'm)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3})/);
  if (nameMatch) {
    facts.principalName = nameMatch[1];
    facts.consumerName = nameMatch[1];
    facts.requesterName = nameMatch[1];
    facts.ownerName = nameMatch[1];
  }
  if (/\bspouse\b/i.test(text)) {
    facts.agentName = "My spouse";
  }
  if (/\bsister\b/i.test(text)) {
    facts.successorAgentName = "My sister";
  }
  if (/\bbrother\b/i.test(text) && !facts.successorAgentName) {
    facts.successorAgentName = "My brother";
  }
  return facts;
}
