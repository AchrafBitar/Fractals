# Fractal

**A self-discovery app where an AI mirror reflects what you can't see.**

*The truth will mess you up.*

---

## About

Fractal is a web app built around a single idea: most people go their entire life without truly seeing themselves. An AI "mirror" engages users in deep conversation, catching contradictions, surfacing patterns, and reflecting blind spots back with increasing directness as trust deepens.

The fractal metaphor is literal — zoom into yourself and you'll find infinite complexity. Discovered insights form a living, interactive fractal tree that grows with every session.

## Features

- **AI Mirror Sessions** — Conversational AI that adapts its tone based on your depth level (exploratory at surface, surgically direct at depth 10)
- **Dramatic Onboarding** — Cinematic intro with typewriter effects and a generative fractal bloom animation
- **Fractal Explorer** — Canvas-rendered fractal art with interactive SVG insight nodes in a force-directed layout
- **Depth System** — Weighted score (0-10) calculated from sessions, messages, insights, and contradictions
- **Insight Extraction** — AI responses are parsed for insights, contradictions, and reflection prompts in real-time
- **Tier Gating** — Free tier for surface exploration, premium unlocks full depth and pattern detection
- **Dark Aesthetic** — Deep blues, purples, and gold accents throughout

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript + Vite 7 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Backend | Supabase (Auth + PostgreSQL) |
| AI | OpenAI API (GPT-4) |
| Client State | Zustand |
| Server State | TanStack React Query |
| Visualization | HTML Canvas + SVG |

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- (Optional) A [Supabase](https://supabase.com) project
- (Optional) An [OpenAI](https://platform.openai.com) API key

### Installation

```bash
git clone https://github.com/your-username/fractal.git
cd fractal
npm install
```

### Environment Variables

Copy the example env file and fill in your keys:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_OPENAI_API_KEY=your_openai_api_key
```

### Run

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Dev Mode

The app works without Supabase configured. When the environment variables are missing or invalid, it automatically falls back to dev mode:

- Mock authentication with a pre-configured user
- Local state only (no database persistence)
- All features accessible for testing

This makes it easy to explore the UI, onboarding flow, and mirror sessions without any backend setup.

## Project Structure

```
src/
├── components/
│   ├── layout/       # AppShell, Sidebar
│   ├── shared/       # ProtectedRoute, TierGate
│   └── ui/           # Button, Card, Input, GlowText, FractalBorder
├── config/           # Supabase client, constants, routes
├── features/
│   ├── auth/         # Login, Signup pages
│   ├── explore/      # Fractal explorer with Canvas + SVG
│   ├── mirror/       # AI chat session UI
│   ├── onboarding/   # Dramatic intro + conversational onboarding
│   └── profile/      # User profile + depth stats
├── hooks/            # useAIMirror
├── lib/
│   ├── ai/           # System prompt builder, insight extractor, depth calculator
│   ├── fractal/      # Canvas renderer, force-directed layout, colors
│   └── utils/        # cn (clsx + tailwind-merge)
├── stores/           # Zustand stores (auth, chat, onboarding, insight)
├── styles/           # Global CSS + fractal effects
└── types/            # TypeScript types (database, chat, insight, user)
```

## Supabase Setup

If you want full persistence, create a Supabase project and run the migrations in order:

```
supabase/migrations/
├── 00001_create_profiles.sql
├── 00002_create_sessions.sql
├── 00003_create_messages.sql
├── 00004_create_insights.sql
├── 00005_create_contradictions.sql
└── 00006_create_subscriptions.sql
```

All tables include Row-Level Security policies so users can only access their own data. The `get_insight_tree()` recursive CTE function powers fractal tree queries.

## Build

```bash
npm run build
```

## License

MIT
