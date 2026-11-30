# Content

Every fact here comes from the brief (PROMPT.md section 1) or from a repo README/code that I read on 2026-11-30. Nothing is invented.

## Intro

**Miracle Mathew**

I build software for real problems, and I'm working toward forward deployed engineering: go into a business, find what's actually broken, and ship the fix.

I'm a software engineering student at Veritas University (200 level, graduating 2028). I write mostly Python, plus Go and TypeScript, and I'm happiest on the backend and systems side. I build tools for problems I actually have, and I orchestrate AI agents to build them instead of hand-typing every line.

Links: GitHub `miracledoescode` · LinkedIn `in/miraclesayscode` · X `@miraclesayscode`

## Selected work

### 01 corridor
- Meta: Go · Python · PostgreSQL · pgvector · Redis · Docker. Status: ingestion live, matching in progress.
- Link: https://github.com/miracledoescode/corridor
- Copy: Google Flights for prediction markets. The same real-world question trades at different odds on Polymarket and Kalshi, and nothing lines them up side by side. I built the data layer in Go: one supervised goroutine per venue (one venue failing never takes down the other), quotes written only when the price changes, and a Python matcher that pairs equivalent markets and demotes anything it isn't sure about instead of guessing.
- Fact from README (July 2026): 10,500+ markets ingested, ~4s lag. Not used on the page (see DECISIONS.md).

### 02 loopz
- Meta: TypeScript · React Native (Expo) · Firebase · Cloudflare Workers · Gemini
- Link: https://github.com/miracledoescode/loopz
- Copy: An AI focus coach for when everything feels urgent and nothing gets started. You brain-dump everything on your mind; Gemini hands back one ranked next action, split into 3–5 tiny steps, with a timer so you can start in one tap. I cut calendars, history and notifications from v1 so the core loop works first.

### 03 clavis
- Meta: Python · FastAPI · Next.js · Supabase · MetaApi
- Links: https://github.com/miracledoescode/clavis · demo https://clavis-taupe.vercel.app
- Copy: A no-code workspace where retail traders design, backtest and deploy AI trading agents on MetaTrader 5 through MetaApi. The agent only runs logic the trader wrote; it never makes up a trade on its own. The FastAPI engine and the Next.js frontend share one strategy contract, and every table in Postgres has row-level security from day one.

### 04 fairvalue
- Meta: TypeScript · Next.js · Chrome extension · Firebase · Groq (Llama 3.1)
- Link: https://github.com/miracledoescode/fairvalue
- Copy: Freelancers say yes to "one small thing" until they're working for free. FairValue sits in Gmail as a Chrome extension, checks each client request against the original scope of work, prices the out-of-scope part at your rate, and drafts a change order you can send.

### 05 chat
- Meta: JavaScript · Node.js · zero dependencies
- Link: https://github.com/miracledoescode/chat
- Copy: I wanted to test OpenAI-compatible APIs without installing an SDK or a desktop client. This is a minimal chat UI on plain Node with no dependencies. Point it at DeepSeek, OpenAI, Ollama or any compatible endpoint; settings stay in localStorage.

### 06 e-Barcs onboarding and KYC (case study, no code link)
- Meta: Aug–Sep 2026 · client work · code not public
- Copy: e-Barcs is a microfinance bank with no in-house tech team, and for two months I was its only software engineer. Account opening ran on paper, both in branch and in the field. I built a digital onboarding and KYC workflow to replace it, wrote internal tools and scripts for the staff, and advised the bank on its tech vendors.

### 07 Latch (case study, no code link)
- Meta: in progress · private repo
- Copy: My personal bookkeeping agent. I'm building it for my own books first, because it's a problem I actually have. The code is private for now.

## How I work
1. I build for problems I actually have, so I'm the first user who complains.
2. I orchestrate AI agents and review what they write, instead of hand-typing every line.
3. I start with the unglamorous parts: data, failure modes, what happens when a dependency goes down.
4. I'd rather ship one loop that works than five features that half work.

## Stack
- **Languages:** Python, Go, TypeScript, JavaScript, SQL
- **Backend:** FastAPI, PostgreSQL, Supabase, Firebase, Redis, Cloudflare Workers
- **Tools:** Git, Docker, Claude Code, Next.js, React Native (Expo)

## Contact
The fastest way to reach me is a DM on X or LinkedIn. My code is on GitHub.
- GitHub: https://github.com/miracledoescode
- LinkedIn: https://www.linkedin.com/in/miraclesayscode
- X: https://x.com/miraclesayscode

## Footer
Built in plain HTML, CSS and vanilla JavaScript. No framework, no build step. © 2026 Miracle Mathew.
