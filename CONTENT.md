# Content

Every fact here comes from Miracle's resume and brief, the redesign handoff (2026-12-18), or a repo README. Nothing is invented. The page renders projects from `src/content/projects.json`; this file is the source those entries were written from. Live data (recent commits, merged PRs, new repos, project status) comes from the GitHub API at build time and is not listed here.

## Hero line

backend engineer building systems and AI agents in python, typescript and go.

## About

**Miracle Mathew**

I build software for real problems: backend services, data pipelines and AI agents. I write mostly Python, plus Go and TypeScript, and I'm happiest on the backend and systems side. I'm working toward forward deployed engineering: go into a business, find what's actually broken, and ship the fix.

I build tools for problems I actually have, and I orchestrate AI agents to build them instead of hand-typing every line.

### Now
- Open to remote part-time work from January 2027, 10+ hours a week.

Links: GitHub `miracledoescode` · LinkedIn `in/miraclesayscode` · X `@miraclesayscode`

## Work (curated, in order)

### corridor
- Label: go. Status: paused.
- Link: https://github.com/miracledoescode/corridor
- Stack: Go · Python · PostgreSQL · pgvector · Redis · Docker
- Copy: Google Flights for prediction markets. The same real-world question trades at different odds on Polymarket and Kalshi, and nothing lines them up side by side. A Go daemon captured 46,220 markets and 111,589 price changes into Postgres; 124 exact cross-venue matches, all human-reviewed. Paused.

### deck
- Label: go. Built with a friend.
- Link: https://github.com/dev-dami/deck
- Stack: Go
- Copy: One terminal app that runs several coding agents side by side in shared threads. Built with a friend; I build and maintain the terminal interface and the developer-facing side.

### loopz
- Label: typescript
- Link: https://github.com/miracledoescode/loopz
- Stack: TypeScript · React Native (Expo) · Firebase · Cloudflare Workers · Gemini
- Copy: An AI focus coach for when everything feels urgent and nothing gets started. Brain-dump everything; get back one ranked next action, split into 3–5 tiny steps, with a timer so you can start in one tap.

### clavis
- Label: python
- Links: https://github.com/miracledoescode/clavis · demo https://clavis-taupe.vercel.app
- Stack: Python · FastAPI · Next.js · Supabase · MetaApi
- Copy: A no-code workspace where retail traders design, backtest and deploy AI trading agents on MetaTrader 5 through MetaApi. The agent only runs logic the trader wrote; it never makes up a trade on its own.

### fairvalue
- Label: typescript
- Link: https://github.com/miracledoescode/fairvalue
- Stack: TypeScript · Next.js · Chrome extension · Firebase · Groq (Llama 3.1)
- Copy: Sits in Gmail as a Chrome extension, checks each client request against the original scope of work, prices the out-of-scope part at your rate, and drafts a change order you can send.

### chat
- Label: javascript
- Link: https://github.com/miracledoescode/chat
- Stack: JavaScript · Node.js · zero dependencies
- Copy: A minimal chat UI on plain Node with no dependencies, for testing OpenAI-compatible APIs without an SDK. Point it at DeepSeek, OpenAI, Ollama or any compatible endpoint.

### e-Barcs onboarding and KYC (no code link)
- Label: client work. Status: Aug–Sep 2026.
- Copy: e-Barcs is a microfinance bank with no in-house tech team, and I was its only software engineer. Account opening ran on paper, both in branch and in the field. I built a digital onboarding and KYC workflow to replace it, wrote internal tools and scripts for the staff, and advised the bank on its tech vendors.

### Latch (no code link)
- Label: in progress. Private repo.
- Copy: My personal bookkeeping agent. I'm building it for my own books first, because it's a problem I actually have. The code is private for now.

## Header clock

Shows the current time in Lagos (WAT), as asked for in the v3 handoff. The daily rebuild also runs at 06:17 Lagos time.

## Contact
- GitHub: https://github.com/miracledoescode
- LinkedIn: https://www.linkedin.com/in/miraclesayscode
- X: https://x.com/miraclesayscode
- No email address is published.
