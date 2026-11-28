# HAMH website

Next.js + Sanity, deployed on Vercel. Updates are made by AI agents (and people) through pull requests. See [AGENTS.md](AGENTS.md).

- **Site:** production URL from Vercel
- **Studio:** `/studio` on any deployment (sign in with your Sanity account)

## How an update flows
1. Ask an agent for a change (e.g. Claude Code: "add a services section to the homepage").
2. The agent opens a PR on an `agent/*` branch.
3. Vercel builds a preview and links it on the PR.
4. Review the preview, then merge. `main` deploys to production.

Content edits (copy, posts) happen in Sanity Studio and go live on publish, with no deploy needed.

## Local development (optional)
```bash
cp .env.example .env.local   # fill in secrets from Vercel
npm install
npm run dev                  # http://localhost:3000, Studio at /studio
```
