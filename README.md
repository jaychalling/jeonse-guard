# JeonseGuard (전세가드)

AI-powered jeonse fraud detection platform that analyzes Korean property registry documents (등기부등본) using Claude Vision API.

## Features

- 📄 Document upload (JPG, PNG, PDF) with mobile camera support
- 🤖 AI-powered analysis using Claude Sonnet 4 Vision
- 📊 Risk scoring (0-100) with detailed breakdown
- 🔍 Extract property info, ownership, and mortgage data
- 🎯 Transparent risk/safety factor calculation
- 🔊 TTS voice guide in formal Korean (존댓말)
- 💳 Toss Payments integration
- 📱 KakaoTalk sharing functionality
- 🔒 Redis caching for cost optimization
- 🛡️ Watermark verification for tamper detection

## Tech Stack

- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui (new-york)
- **Database**: Supabase (PostgreSQL + Storage + Auth)
- **AI**: Claude Sonnet 4 Vision + Gemini 2.0 Flash (fallback)
- **Payments**: Toss Payments
- **TTS**: Google Cloud Text-to-Speech
- **Caching**: Redis
- **Deployment**: Vercel

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your credentials.

### 3. Set up Supabase

1. Create a new Supabase project at https://supabase.com
2. Run the migration in `supabase/migrations/001_initial_schema.sql`
3. Create Storage Buckets: `documents` and `audio` (both private)

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Risk Scoring Algorithm

**Baseline**: 50 points

### Risk Factors (Deductions)
- 압류/가압류 (Seizures): -30 points
- 경매 진행 중 (Auction): -40 points
- 개인 근저당 (Personal Mortgages): -25 points
- 다중 근저당 (3+ Mortgages): -20 points
- 최근 소유권 변경 (< 1 year): -15 points

### Safety Factors (Additions)
- 은행 근저당만 (Bank mortgages only): +10 points
- 전세권 설정 (Lease rights): +15 points
- 장기 소유 (3+ years): +10 points

### Risk Levels
- 🟢 0-30: 안전 (Safe)
- 🟡 31-60: 주의 (Caution)
- 🔴 61-100: 위험 (Dangerous)

## Pricing

- **Free Trial**: 1 free analysis per user
- **Single**: ₩4,900 (1 analysis)
- **3-Pack**: ₩12,900 (3 analyses, 12% discount)
- **10-Pack**: ₩39,000 (10 analyses, 20% discount)

## Deployment to Vercel

### Prerequisites

1. Create accounts:
   - Vercel account (https://vercel.com)
   - Supabase project (https://supabase.com)
   - Anthropic API key (https://console.anthropic.com)
   - Google AI API key (https://ai.google.dev)
   - Toss Payments account (https://www.tosspayments.com)

2. Set up Supabase:
   - Create a new project
   - Run migration from `supabase/migrations/001_initial_schema.sql`
   - Create storage buckets: `documents` and `audio` (private)
   - Copy connection details

### Deploy Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Configure environment variables (see below)

3. **Environment Variables**

   Add these in Vercel project settings:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   ANTHROPIC_API_KEY=your_anthropic_api_key
   GOOGLE_AI_API_KEY=your_google_ai_api_key

   NEXT_PUBLIC_TOSS_CLIENT_KEY=your_toss_client_key
   TOSS_SECRET_KEY=your_toss_secret_key

   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your deployed site

### Post-Deployment Checklist

- [ ] Test authentication (Magic Link)
- [ ] Test file upload and analysis
- [ ] Verify Supabase connection
- [ ] Test payment flow (use test mode)
- [ ] Check error handling
- [ ] Verify rate limiting
- [ ] Test on mobile devices
- [ ] Configure custom domain (optional)

### Monitoring

- Use Vercel Analytics for performance monitoring
- Check Supabase dashboard for database queries
- Monitor API usage:
  - Anthropic Console for Claude API
  - Google AI Studio for Gemini API
  - Toss Payments dashboard for transactions

## License

Proprietary - All rights reserved
