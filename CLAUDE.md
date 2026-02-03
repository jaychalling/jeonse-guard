# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

JeonseGuard is an AI-powered Korean jeonse (전세) fraud detection platform. It analyzes property registry documents (등기부등본) using Claude Vision API to identify fraud risks.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
```

## Architecture

### Core Analysis Pipeline

```
Document Upload → Base64 Conversion → Claude Vision API → Risk Scoring → Results Display
                                      ↓ (fallback)
                               Gemini 2.0 Flash
```

**Entry Point**: `src/app/api/analyze/route.ts`
- Handles file upload to Supabase Storage
- Calls `analyzeDocumentWithClaude()` with Gemini fallback
- Saves results to database, deducts credits
- Rate limited: 10 requests/hour/user

### AI Providers (`src/lib/ai/`)

- `claude.ts` - Primary: Claude Sonnet 4 Vision (`claude-sonnet-4-20250514`)
- `gemini.ts` - Fallback: Gemini 2.0 Flash (`gemini-2.0-flash-exp`)
- `prompt.ts` - Shared Korean prompts for document parsing

Both providers return structured JSON with property info, ownership history, mortgages, seizure/auction flags.

### Risk Scoring System (`src/utils/scoring.ts`)

**Baseline**: 50 points, clamped to 0-100

Risk Factors (deductions):
- 경매 진행 중 (Auction): -40
- 압류/가압류 (Seizure): -30
- 개인 근저당 (Personal mortgage): -25
- 전세권+근저당 중복: -25
- 다중 근저당 (3+): -20
- 최근 소유권 변경 (<1년): -15

Safety Factors (additions):
- 전세권 설정: +15
- 깨끗한 소유권: +15
- 은행 근저당만: +10
- 장기 소유 (3년+): +10

Risk Levels:
- 0-30: 안전 (safe)
- 31-60: 주의 (caution)
- 61-100: 위험 (dangerous)

### Database Schema

Tables: `users`, `analyses`, `payments`, `tts_audio`

All tables use RLS. User profiles auto-created via trigger on `auth.users` insert.

**Migration**: `supabase/migrations/001_initial_schema.sql`

### Supabase Clients (`src/lib/supabase/`)

- `server.ts` - Server components use `createClient()` (cookie-based auth)
- `server.ts` - Admin operations use `createServiceClient()` (service role key)
- `client.ts` - Browser use only

### Payment Flow (`src/lib/payment/toss.ts`)

Toss Payments SDK integration:
1. Client calls `requestTossPayment()` → redirects to Toss
2. Success redirect to `/payment/success` with payment params
3. Server verifies via `verifyPayment()` → updates user credits

Packages: single (₩4,900/1), 3pack (₩12,900/3), 10pack (₩39,000/10)

### Route Structure

```
/                    Landing page
/login               Magic link auth
/analyze             Upload & analyze document
/results/[id]        View analysis results
/dashboard           User history
/payment             Purchase credits
/payment/success     Payment callback
/payment/fail        Payment error
```

## Key Files

| Path | Purpose |
|------|---------|
| `src/app/api/analyze/route.ts` | Main analysis endpoint |
| `src/utils/scoring.ts` | Risk calculation logic |
| `src/lib/ai/prompt.ts` | Korean prompts for AI |
| `src/types/analysis.ts` | Core type definitions |
| `src/types/database.ts` | Supabase table types |

## Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `ANTHROPIC_API_KEY`
- `GOOGLE_AI_API_KEY`
- `NEXT_PUBLIC_TOSS_CLIENT_KEY`, `TOSS_SECRET_KEY`
- `NEXT_PUBLIC_APP_URL`

## Tech Stack

- Next.js 16 (App Router) + TypeScript strict
- Tailwind CSS 4 + shadcn/ui (new-york style)
- Supabase (PostgreSQL + Storage + Auth)
- React 19.2
