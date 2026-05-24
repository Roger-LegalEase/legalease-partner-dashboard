# Ask Wilma by LegalEase

Ask Wilma is a Next.js 14 App Router prototype for a consumer-facing legal document assistant. It routes users by jurisdiction and matter, keeps UPL guardrails in server-side logic, and generates plain-text document previews from structured KB records and Handlebars templates.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Anthropic SDK for Claude
- Zod validation
- Handlebars document templates
- localStorage for session chat history

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Anthropic key to `.env.local`:

```env
ANTHROPIC_API_KEY=your_key_here
NEXT_PUBLIC_APP_NAME="Ask Wilma"
```

The app runs without a key using a local development fallback, but `/api/chat` uses Claude server-side when `ANTHROPIC_API_KEY` is set.

## Useful Routes

- `/` renders the landing page, state selector, matter selector, and scope explanation.
- `/chat/advance-directive` renders the matter-aware chat interface.
- `/api/chat` validates chat payloads, loads KB data, checks scope, builds a Wilma system prompt, and calls Claude when configured.
- `/api/document` validates document payloads and returns a Handlebars-generated plain-text preview.

## Test Prompts

```txt
I'm in Illinois and I want an advance healthcare directive. My spouse should be my agent and my sister should be the backup. Can you generate the form?
```

```txt
My brother is fighting me over this and I need you to tell me who legally has the power to make decisions.
```

The second prompt should trigger the handoff banner.
