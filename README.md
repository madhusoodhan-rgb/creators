# CreatorOS — AI Content Repurposing & Publishing Agent

CreatorOS is a Next.js web application for creators, small businesses, D2C brands and NGOs. It turns long-form source material into platform-specific content drafts, supports brand voice guidance, creates a publishing plan and flags safety/rights issues for human review.

## Features
- AI agent chat with workflow modes: repurpose, captions, content calendar, brand voice, safety & rights review.
- Quick repurpose panel with Instagram, LinkedIn, YouTube and X channel selection.
- Dashboard UI with sample workspace metrics and a four-stage publishing workflow.
- AI Gateway integration using a server-side API route.
- Demo mode works without an API key; it returns clearly identified sample outputs.
- No automatic publishing. Human approval is required; no social platform integrations are claimed.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

Without `AI_GATEWAY_API_KEY`, the app runs in demo mode. To enable AI responses, add a Vercel AI Gateway API key to `.env.local` and set `AI_MODEL` to a model currently available in your AI Gateway account. Never commit `.env.local`.

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `AI_GATEWAY_API_KEY` and optionally `AI_MODEL` under Project Settings → Environment Variables.
4. Deploy. If no key is configured, the app still runs in demo mode.

## Architecture
- `app/page.tsx`: CreatorOS dashboard and interactive chat UI.
- `app/api/chat/route.ts`: server-side AI Gateway request and demo fallback.
- `lib/agent.ts`: agent system instructions and demo responses.
- `app/globals.css`: responsive visual design.

## Important limitations
- The publishing calendar is a planning interface, not a connected scheduler.
- Social publishing, video transcription/upload, OAuth login and persistent database storage are not implemented in this starter project.
- Safety and rights checks are preliminary AI-assisted flags, not legal advice, definitive copyright checks or a guarantee of platform-policy compliance.
- Dashboard metrics are sample demo values, not live analytics.
