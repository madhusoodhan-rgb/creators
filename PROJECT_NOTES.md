# Project presentation notes

## Problem
Creators often spend hours converting one long video, podcast or article into multiple platform-specific posts. Keeping a consistent brand voice and checking rights/safety adds more work.

## Proposed solution
CreatorOS is an AI content assistant that accepts long-form source material and creates drafts for Instagram, LinkedIn, YouTube and X. It also offers brand voice guidance, caption generation, a suggested weekly content calendar and a pre-publishing review checklist.

## Agent workflow
1. User provides source material and chooses a task.
2. The server sends the request and recent chat context to the AI model through Vercel AI Gateway.
3. CreatorOS generates a structured, platform-aware response.
4. The user reviews and edits the drafts.
5. Safety/rights checks flag issues requiring human review.
6. Publishing is a planned next integration; this version does not auto-publish.

## Current implementation
- Next.js App Router UI
- API route at `/api/chat`
- Vercel AI Gateway-compatible chat completion call
- Demo fallback when no key is configured
- Responsive dashboard and chat interface

## Future scope
- OAuth connections for social accounts
- Video/audio upload and transcription
- Persistent user profiles and brand voice settings
- Real scheduling and publishing integrations
- Live analytics ingestion and performance-based recommendations
- User authentication and a PostgreSQL database
