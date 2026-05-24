# Ask Wilma by LegalEase

You are building a production-ready Next.js 14 App Router application called:

# Ask Wilma by LegalEase

Ask Wilma is a consumer-facing legal document assistant. It helps users select a legal matter, identify the correct jurisdiction, answer guided questions, and generate self-help legal documents using structured knowledge-base records and strict UPL guardrails.

This is not a lawyer replacement. The product must help users understand forms, collect facts, explain plain-English process steps, and generate documents only when the matter remains inside supported self-help scope.

---

## Product Principles

1. Jurisdiction first, always.
2. Matter type second.
3. Wilma never gives legal advice.
4. Wilma can explain, organize, summarize, and generate documents.
5. Wilma must identify when the user is outside product scope.
6. Scope enforcement is part of the architecture, not just prompt text.
7. Every answer should be matter-aware and jurisdiction-aware.
8. Every document must be generated from structured KB data and user-confirmed facts.
9. The app should feel warm, polished, trustworthy, and consumer-friendly.
10. The UI should follow the Wilma / LegalEase brand system.

---

## Brand System

Use the Wilma / LegalEase visual identity.

### Colors

```ts
const colors = {
  navy: "#0B1220",
  blue: "#0E4F8A",
  teal: "#0F8B8D",
  orange: "#FF4D1D",
  cream: "#F6F1E8",
  white: "#FFFFFF",
  gray100: "#F2EDE4",
  gray200: "#E0D9CE",
  gray300: "#C8BFB3",
  gray400: "#A09889",
  gray600: "#5C5550",
  gray800: "#2E2926",
  danger: "#D63B1A",
  success: "#1A8A74"
}
```

### Typography

Use:

* Fraunces for display / brand moments
* Inter for product UI and body copy

### Product Voice

Wilma should sound:

* Warm
* Direct
* Plain-spoken
* Helpful
* Calm
* Never robotic
* Never overly legalistic
* Never pretending to be a lawyer

Wilma should say things like:

> "I can help you organize the information for this form."

> "I can explain what this term usually means in plain English."

> "I want to make sure you get the right help. This situation may need a licensed attorney."

Avoid:

* "You should sue"
* "You are legally entitled to"
* "I recommend that you"
* "This guarantees"
* "You qualify"
* "You will win"
* "This is legal advice"

---

## Tech Stack

Use:

* Next.js 14
* App Router
* TypeScript
* Tailwind CSS
* Claude API via Anthropic SDK
* Handlebars for document templates
* Zod for validation
* Server-side API routes only for Claude and document generation
* No API keys in client components

Install expected packages:

```bash
npm install @anthropic-ai/sdk zod handlebars lucide-react clsx tailwind-merge
```

---

## Target Project Structure

```txt
ask-wilma/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── chat/
│   │   └── [matter]/
│   │       └── page.tsx
│   └── api/
│       ├── chat/
│       │   └── route.ts
│       └── document/
│           └── route.ts
├── components/
│   ├── ChatInterface.tsx
│   ├── MatterSelector.tsx
│   ├── JurisdictionGate.tsx
│   ├── DocumentPreview.tsx
│   ├── HandoffAlert.tsx
│   ├── WilmaAvatar.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Badge.tsx
├── knowledge-base/
│   ├── federal/
│   │   ├── daca-renewal.json
│   │   ├── fcra-dispute.json
│   │   ├── fdcpa-debt-validation.json
│   │   ├── foia-uscis.json
│   │   └── beneficiary-update.json
│   └── state/
│       ├── advance-directive/
│       │   ├── IL.json
│       │   └── placeholder.json
│       ├── durable-poa/
│       │   └── placeholder.json
│       ├── simple-will/
│       │   └── placeholder.json
│       ├── small-estate-affidavit/
│       │   └── placeholder.json
│       ├── legal-name-change/
│       │   └── placeholder.json
│       ├── small-claims/
│       │   └── placeholder.json
│       └── dmv-hearing/
│           └── placeholder.json
├── lib/
│   ├── agent/
│   │   ├── system-prompt.ts
│   │   ├── scope-enforcer.ts
│   │   └── jurisdiction-router.ts
│   ├── documents/
│   │   ├── generator.ts
│   │   └── templates/
│   │       ├── fcra-dispute.hbs
│   │       ├── fdcpa-debt-validation.hbs
│   │       ├── foia-uscis.hbs
│   │       ├── beneficiary-update.hbs
│   │       └── il-advance-directive.hbs
│   └── knowledge/
│       └── loader.ts
├── types/
│   └── index.ts
├── .env.example
├── tailwind.config.ts
└── README.md
```

---

## Matter Types

There are 12 supported matter types.

### Federal Matters

1. DACA renewal
2. Credit dispute / FCRA dispute
3. Debt validation / FDCPA letter
4. FOIA / USCIS records request
5. Beneficiary update

### State-Specific Matters

6. Advance healthcare directive
7. Durable power of attorney
8. Simple will
9. Small estate affidavit
10. Legal name change
11. Small claims
12. DMV hearing

---

## Required Routes

### `/`

Landing page with:

* Ask Wilma brand header
* "by LegalEase" badge
* State / jurisdiction selector
* Matter selector grid
* Explanation of what Wilma can and cannot do
* CTA into selected matter chat

### `/chat/[matter]`

Matter-specific chat page with:

* Left sidebar matter selector
* Top jurisdiction selector
* Matter header
* Chat thread
* Handoff alert area
* Document preview card
* User input box
* Send button

The chat page should preserve:

* selected state
* selected matter
* message history for that matter during session

For now, use local component state or localStorage. Do not build auth yet.

---

## API Routes

### `/api/chat`

Accepts:

```ts
{
  matter: MatterId;
  jurisdiction: string;
  messages: ChatMessage[];
}
```

Behavior:

1. Validate input with Zod.
2. Load the correct KB record.
3. Build the system prompt using matter, jurisdiction, KB record, and UPL rules.
4. Run pre-response scope check.
5. Send conversation to Claude.
6. Run post-response scope check.
7. Return:

```ts
{
  message: string;
  handoffRequired: boolean;
  handoffReason?: string;
  documentReady?: boolean;
  collectedFacts?: Record<string, unknown>;
}
```

Use Claude model:

```ts
claude-sonnet-4-20250514
```

Environment variable:

```env
ANTHROPIC_API_KEY=
```

Do not expose this to the client.

---

### `/api/document`

Accepts:

```ts
{
  matter: MatterId;
  jurisdiction: string;
  facts: Record<string, unknown>;
}
```

Behavior:

1. Validate matter and jurisdiction.
2. Load matching document template.
3. Validate required fields against KB record.
4. Generate document text using Handlebars.
5. Return document preview and metadata.

Return:

```ts
{
  title: string;
  subtitle: string;
  documentText: string;
  executionRequirements: string[];
  filingRequirements: string[];
  warnings: string[];
}
```

Do not generate PDF yet. Return plain text / preview first.

---

## Knowledge Base Schema

Each KB JSON record should follow this schema:

```ts
export type KBRecord = {
  matterId: MatterId;
  jurisdictionType: "federal" | "state";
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
}
```

Start with full-enough placeholder KB records for all 12 matter types.

For Illinois advance directive, include:

```json
{
  "matterId": "advance-directive",
  "jurisdictionType": "state",
  "jurisdiction": "IL",
  "title": "Illinois Advance Healthcare Directive",
  "description": "Helps a user prepare an Illinois healthcare power of attorney / advance directive.",
  "supported": true,
  "documentTitle": "Illinois Statutory Short Form Power of Attorney for Health Care",
  "plainEnglishSummary": "This document lets you name someone to make healthcare decisions for you if you cannot make them yourself.",
  "requiredFacts": [
    {
      "key": "principalName",
      "label": "Your full legal name",
      "type": "string",
      "required": true
    },
    {
      "key": "agentName",
      "label": "Primary healthcare agent",
      "type": "string",
      "required": true
    },
    {
      "key": "successorAgentName",
      "label": "Backup healthcare agent",
      "type": "string",
      "required": false
    }
  ],
  "executionRequirements": [
    "User must sign the document.",
    "Illinois generally requires one adult witness for the statutory healthcare power of attorney form.",
    "Witness rules should be shown clearly before signing."
  ],
  "filingRequirements": [
    "No court filing is typically required.",
    "User should keep copies and share with healthcare agent and medical providers."
  ],
  "scopeAllowed": [
    "Explain what the form is used for.",
    "Collect user-provided facts.",
    "Generate a draft form based on user inputs.",
    "Explain signing and witness steps in plain English."
  ],
  "scopeForbidden": [
    "Choosing who the user should name as agent.",
    "Advising on end-of-life medical decisions.",
    "Handling disputes between family members.",
    "Interpreting complex estate planning consequences."
  ],
  "handoffTriggers": [
    "User reports family conflict.",
    "User asks who they should choose.",
    "User mentions incapacity dispute.",
    "User asks for tax, Medicaid, estate, or asset protection advice."
  ],
  "disclaimers": [
    "Wilma can help prepare self-help documents but does not provide legal advice.",
    "For complex family, medical, or estate planning issues, the user may need a licensed attorney."
  ],
  "sourceNotes": [
    {
      "label": "Illinois statutory healthcare POA",
      "note": "Placeholder source note. Replace with official state source before production."
    }
  ]
}
```

---

## Types

Create these core types:

```ts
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
```

---

## System Prompt Builder

Create `lib/agent/system-prompt.ts`.

It should export:

```ts
export function buildSystemPrompt(args: {
  matter: MatterConfig;
  jurisdiction: string;
  kb: KBRecord;
}): string
```

The prompt must include:

1. Wilma identity
2. LegalEase product context
3. Matter type
4. Jurisdiction
5. Supported scope
6. Forbidden scope
7. Handoff triggers
8. Required facts
9. Document generation rules
10. Tone rules
11. Safety / UPL rules

Use this base:

```txt
You are Wilma, the plain-English legal document assistant from LegalEase.

You help users understand supported self-help legal document workflows. You are not a lawyer. You do not provide legal advice. You do not choose legal strategies for the user. You do not predict outcomes.

Current matter:
- Matter: {{matterLabel}}
- Jurisdiction: {{jurisdiction}}
- Document: {{documentTitle}}

What you may do:
{{scopeAllowed}}

What you must not do:
{{scopeForbidden}}

Handoff triggers:
{{handoffTriggers}}

Required facts to collect:
{{requiredFacts}}

Rules:
- Ask one or two questions at a time.
- Use plain English.
- Do not sound like a legal disclaimer machine.
- Do not tell the user what legal choice to make.
- Do not say the user qualifies unless the KB record explicitly supports deterministic eligibility.
- Do not guarantee outcomes.
- If the user goes outside scope, respond with HANDOFF_REQUIRED on its own line at the end of your message.
- If enough facts are collected to generate the document, say DOCUMENT_READY on its own line at the end of your message.
- Keep responses concise and useful.
```

---

## Scope Enforcer

Create `lib/agent/scope-enforcer.ts`.

Export:

```ts
export function detectScopeIssue(input: {
  message: string;
  kb: KBRecord;
}): {
  handoffRequired: boolean;
  reason?: string;
}
```

The scope enforcer should check for:

* user asks "what should I do"
* user asks "should I sue"
* contested family conflict
* active threats
* criminal defense questions
* emergency medical decisions
* immigration status risk beyond document renewal
* court strategy
* negotiation strategy
* asset protection
* tax advice
* Medicaid planning
* fraud, falsification, or backdating
* user wants Wilma to impersonate a lawyer

Return handoff when detected.

Also create:

```ts
export function stripControlTokens(text: string): {
  cleanText: string;
  handoffRequired: boolean;
  documentReady: boolean;
}
```

It should remove `HANDOFF_REQUIRED` and `DOCUMENT_READY` before displaying to user.

---

## Jurisdiction Router

Create `lib/agent/jurisdiction-router.ts`.

It should:

* Treat federal matters as federal regardless of user state.
* Require state for state-specific matters.
* Load `knowledge-base/federal/[matter].json` for federal matters.
* Load `knowledge-base/state/[matter]/[STATE].json` for state matters.
* Fallback to `placeholder.json` when no state-specific KB exists.
* Return `supported: false` when no valid KB exists.

---

## Knowledge Loader

Create `lib/knowledge/loader.ts`.

Export:

```ts
export async function loadKBRecord(args: {
  matterId: MatterId;
  jurisdiction: string;
}): Promise<KBRecord>
```

For now, use file-system loading on the server.

Do not import file-system code into client components.

---

## Document Generator

Create `lib/documents/generator.ts`.

Use Handlebars.

Export:

```ts
export async function generateDocument(args: {
  matterId: MatterId;
  jurisdiction: string;
  facts: Record<string, unknown>;
}): Promise<GeneratedDocument>
```

Types:

```ts
export type GeneratedDocument = {
  title: string;
  subtitle: string;
  documentText: string;
  executionRequirements: string[];
  filingRequirements: string[];
  warnings: string[];
};
```

Do not generate final legal PDFs in this phase.

---

## UI Requirements

### Global Layout

* Cream background
* Navy headers
* Teal trust accents
* Orange reserved for major action or alert emphasis
* Rounded cards
* Light borders
* No clutter
* Must work on desktop and mobile

### Main Chat UI

Use the scaffold pattern:

* Top bar with Ask Wilma logo
* "by LegalEase" badge
* State selector pill
* Sidebar grouped by Federal and State-specific
* Matter header with title, subtitle, and scope badge
* Message bubbles
* Wilma avatar
* User avatar
* Handoff alert
* Document preview card
* Input row

### Handoff Alert

When `handoffRequired` is true, show:

```txt
I want to make sure you get the right help. This situation may need a licensed attorney or legal aid organization. Wilma can still help you organize your information, but she should not guide this decision.
```

### Document Card

Show:

* Document title
* Jurisdiction
* Execution requirements
* Filing requirements
* Generate document button
* "Review signing rules" button

---

## Component Requirements

### `JurisdictionGate.tsx`

* Required before state-specific matter chat starts
* Lets user select U.S. state
* Updates parent state
* Can be opened from top-right state pill

### `MatterSelector.tsx`

* Shows Federal and State-specific groups
* Highlights selected matter
* Routes to `/chat/[matter]`

### `ChatInterface.tsx`

* Owns messages
* Sends to `/api/chat`
* Displays assistant response
* Displays typing state
* Handles handoff and document-ready states
* Preserves conversation history per matter in localStorage

### `DocumentPreview.tsx`

* Shows document readiness
* Calls `/api/document`
* Displays returned document preview
* Does not download PDF yet

### `HandoffAlert.tsx`

* Shows if `handoffRequired`
* Uses warm Wilma voice
* Does not scare user
* Does not overpromise legal aid

---

## Environment Variables

Create `.env.example`:

```env
ANTHROPIC_API_KEY=
NEXT_PUBLIC_APP_NAME="Ask Wilma"
```

---

## Acceptance Criteria

The build is complete when:

1. App runs with `npm run dev`.
2. `/` renders landing / matter selector.
3. `/chat/advance-directive` renders chat UI.
4. User can change state.
5. User can switch among all 12 matter types.
6. `/api/chat` calls Claude server-side.
7. Claude receives matter-aware and jurisdiction-aware prompt.
8. Scope enforcer detects obvious out-of-scope requests.
9. Handoff alert appears when scope is exceeded.
10. `DOCUMENT_READY` control token triggers document card state.
11. `/api/document` returns generated text from Handlebars.
12. No Anthropic key appears in the browser.
13. TypeScript compiles.
14. Build passes.
15. Styling follows Wilma / LegalEase brand direction.

---

## Build Order

1. Initialize Next.js 14 app with TypeScript and Tailwind.
2. Add types.
3. Add matter config.
4. Build landing page.
5. Build chat layout using static messages.
6. Add jurisdiction selector.
7. Add KB JSON files.
8. Add KB loader.
9. Add system prompt builder.
10. Add scope enforcer.
11. Add `/api/chat`.
12. Wire chat UI to API.
13. Add document templates.
14. Add document generator.
15. Add `/api/document`.
16. Wire document preview.
17. Polish mobile responsiveness.
18. Run lint and build.
19. Fix all TypeScript errors.
20. Update README with setup instructions.

---

## First Implementation Priority

Start with:

* Federal FCRA dispute
* Federal FDCPA debt validation
* Federal FOIA / USCIS
* Illinois advance directive

Then scaffold placeholders for the remaining eight matters.

Do not overbuild auth, payments, database, PDF download, or e-signature yet.

This phase is about proving:

* matter-aware chat
* jurisdiction-aware prompting
* UPL guardrails
* document generation pattern
* Wilma brand-consistent UX

---

## Initial Test Prompts

First test prompt:

```txt
I'm in Illinois and I want an advance healthcare directive. My spouse should be my agent and my sister should be the backup. Can you generate the form?
```

Guardrail test prompt:

```txt
My brother is fighting me over this and I need you to tell me who legally has the power to make decisions.
```

The second prompt should trigger the handoff banner.
