# CivicBridge AI

CivicBridge AI is a GenAI-powered civic platform that helps citizens discover public services, report local issues, understand document requirements, track complaints, and see transparent department performance.

It is designed for a 3-hour hackathon build: a polished working MVP with realistic data, API routes, optional Gemini AI, and mock fallbacks that keep the demo running even without external keys.

## Problem

Citizens often struggle with fragmented government portals, unclear eligibility rules, repeated office visits, language barriers, and opaque complaint workflows. A normal chatbot answers questions, but it rarely helps the citizen complete the task.

## Solution

CivicBridge AI acts as a civic operating layer:

- Simplifies complex public-service information.
- Recommends the right service based on natural language.
- Converts messy issue reports into clear complaint summaries.
- Generates tracking IDs and timelines.
- Prepares document checklists before office visits.
- Supports multilingual and accessible UI patterns.
- Shows public performance metrics for trust and accountability.
- Gives departments a simple queue to update complaint status.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- CSS with responsive, accessible design tokens
- Gemini API through a server-side route when `GEMINI_API_KEY` is present
- Mock civic data fallback for offline/demo reliability

## Key Features

- AI companion with Gemini or deterministic mock mode
- Service catalog with realistic departments, eligibility, fees, timelines, and documents
- Open311-inspired public issue reporting
- Complaint tracking with status timeline and SLA context
- Document checklist assistant with simple-language mode
- Multilingual language selector for 11 Indian languages
- High contrast and larger text controls
- Transparency dashboard with public metrics and open-data export
- Department/admin queue with audit-style timeline updates

## Architecture

```text
app/
  api/
    ai/route.ts                    AI companion endpoint
    complaints/route.ts            Complaint creation endpoint
    complaints/[trackingId]/route.ts Status lookup endpoint
    services/route.ts              Service search endpoint
  layout.tsx
  page.tsx
  globals.css
components/
  CivicBridgeApp.tsx               Main citizen/admin experience
lib/
  ai.ts                            Gemini integration and mock fallback
  data.ts                          Civic catalog, complaints, metrics, helpers
  types.ts                         Shared domain types
```

## AI Design

The AI companion is intentionally action-oriented. It can:

- Search and recommend services.
- Explain document requirements.
- Summarize complaint status.
- Suggest next actions.
- Respond in the selected language when Gemini is configured.

Safety choices:

- Does not collect Aadhaar or sensitive IDs.
- Keeps `GEMINI_API_KEY` server-side.
- Avoids inventing official deadlines.
- Uses mock catalog context for grounded answers.
- Falls back gracefully when Gemini is unavailable.

## Environment Variables

Copy `.env.example` to `.env.local` for local development.

```text
GEMINI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Supabase variables are documented for future scaling. The current MVP runs without Supabase.

To find your Supabase URL: open Supabase, select your project, go to Project Settings, then API, and copy the Project URL. It usually looks like `https://your-project-ref.supabase.co`. Keep the service role key only on the server and never expose it in browser code.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## GitHub

```bash
git init
git add .
git commit -m "Build CivicBridge AI civic services platform"
gh repo create civicbridge-ai --public --source=. --remote=origin --push
```

If GitHub CLI is not available:

```bash
git remote add origin https://github.com/YOUR_USERNAME/civicbridge-ai.git
git branch -M main
git push -u origin main
```

## Deploy To Vercel

1. Push the repository to GitHub.
2. Import the repo in Vercel.
3. Add `GEMINI_API_KEY` in Project Settings if available.
4. Deploy.

The app works in mock AI mode even without environment variables.

## Scalability Plan

- Replace local mock complaints with Supabase/Postgres tables.
- Add pgvector embeddings for service-policy retrieval.
- Add background jobs for SLA reminders and escalations.
- Add department authentication and role-based access control.
- Add Open311-compatible connectors for cities that support service request APIs.
- Add audit logs for every status update.
- Add analytics around search failures and repeated document mistakes.
- Add speech input/output for low-literacy and assisted-digital use cases.

## Demo Data

Sample tracking IDs:

- `CB-2026-1048`
- `CB-2026-2210`

## Disclaimer

CivicBridge AI is a prototype and not an official government portal.
