# Copilot prompt: verify, push to GitHub and deploy CreatorOS to Vercel

Act as a careful senior full-stack engineer. Work inside this existing CreatorOS project; do not recreate it or overwrite working features.

## Goal
Prepare this Next.js application for production, push it to my GitHub repository, and deploy it to Vercel.

## Rules
- First inspect the entire project, current Git status, remotes, package manager and installed versions.
- Do not delete user files, reset branches, force-push, expose secrets, or commit `.env`, `.env.local`, API keys, tokens, or credentials.
- Do not invent a GitHub username, repository name, remote URL, Vercel project, domain, or secret. Ask me only for details that are genuinely missing.
- Preserve the current UI and functionality unless a fix is required.
- Use the current Next.js and TypeScript conventions. Verify package/API compatibility instead of assuming.
- Run `npm install`, then run the production build (`npm run build`) and fix all errors before deployment.
- Check responsive layout, API error handling, empty input, and demo mode with no API key.
- Confirm the AI Gateway request uses a server-side secret and that no secret is exposed to client code.
- Make sure `.gitignore` excludes `.env`, `.env.local`, `.next`, `node_modules`, and `.vercel`.

## GitHub steps
1. Inspect `git status` and `git remote -v`.
2. If there is no remote, ask me for the GitHub repository URL or create a new repository only if GitHub CLI is authenticated and I explicitly approve the repository name/visibility.
3. Stage only intended source files. Review `git diff --cached` and `git diff --cached --check`.
4. Commit with message: `Build CreatorOS AI content repurposing agent`.
5. Push the current branch to the correct GitHub remote. Never force-push. If authentication or permissions fail, stop and explain the exact action I need to take.
6. Confirm the pushed commit and repository URL.

## Vercel deployment steps
1. Check whether Vercel CLI is installed and authenticated (`vercel whoami`).
2. If not linked, ask me to authenticate or link the correct Vercel project. Do not link to an unrelated project.
3. Verify project framework is Next.js and build settings use the project defaults.
4. Ask me to add `AI_GATEWAY_API_KEY` as a Vercel environment variable through the secure dashboard/CLI prompt. Never print or commit its value. `AI_MODEL` is optional and must be a model currently available in my AI Gateway account.
5. Deploy to a preview first, inspect build logs, test the deployed URL, and only then deploy to production after my approval.
6. Test the homepage, responsive UI, `/api/chat` demo behavior (if no key), and AI response (if key is configured). Do not claim that social posts are actually published or scheduled; those integrations are not implemented.
7. Report the GitHub repository URL, commit hash, Vercel preview URL, production URL (if approved), environment variables configured by name only, and any remaining limitations.

Start by inspecting the repository and reporting the current state. Do not push or deploy until checks pass and any required approvals are obtained.
