# Versus Darts

The modern darts scoring platform.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Auth & Database**: Supabase
- **Monorepo**: Turborepo
- **Package Manager**: npm
- **Testing**: Vitest + React Testing Library + Playwright

## Getting Started

### Prerequisites

- Node.js 18+
- npm 10+

### Installation

```bash
# Install dependencies
npm install

# Copy environment file and add your Supabase credentials
cp apps/web/.env.example apps/web/.env.local

# Start development server
npm run dev
```

### Environment Variables

Create `apps/web/.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Project Structure

```
versus/
├── apps/
│   └── web/                    # Next.js app
│       ├── app/
│       │   ├── (auth)/         # Login, signup
│       │   ├── (platform)/     # Authenticated shell
│       │   │   ├── 501/        # 501 game
│       │   │   ├── cricket/    # Cricket game
│       │   │   ├── profile/    # User profile
│       │   │   └── friends/    # Friends list
│       │   └── layout.tsx
│       ├── components/
│       │   ├── ui/             # Design system
│       │   ├── game/           # Shared game components
│       │   └── platform/       # Nav, player cards
│       ├── lib/
│       │   └── supabase/       # Supabase clients
│       └── styles/
│           └── globals.css     # Design tokens
├── packages/
│   └── game-logic/             # Pure game logic
│       └── src/
│           └── 501/            # 501 scoring rules
├── package.json
├── turbo.json
└── DESIGN_DECISIONS.md         # UX decisions
```

## Commands

```bash
# Development
npm run dev           # Start all apps in development mode

# Building
npm run build         # Build all apps

# Testing
npm run test          # Run unit tests
npm run test:e2e      # Run E2E tests (Playwright)

# Code Quality
npm run lint          # Lint all code
npm run format        # Format with Prettier
npm run format:check  # Check formatting
```

## Design System

See `apps/web/tailwind.config.ts` for the full design token reference.

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | #0095FF | Active states, primary buttons |
| `primary-dark` | #0077CC | Hover states |
| `surface-base` | #0A0A0A | Page background |
| `surface-elevated` | #111111 | Cards, modals |
| `surface-overlay` | #1A1A1A | Hover states |
| `text-primary` | #F5F5F5 | Main text |
| `text-secondary` | #999999 | Secondary text |
| `text-muted` | #666666 | Disabled, hints |
| `error` | #E53935 | Errors only |

### Typography

- **Display**: Bebas Neue (scores, headings)
- **Body**: Inter (UI text)
- All text uppercase with tracking

### Touch Targets

- Minimum: 44px
- Standard: 56px
- Large (keypad): 72px

## License

Private - All rights reserved.
