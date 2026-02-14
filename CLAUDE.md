# Valentine's Day NYT Games

A custom NYT Games-inspired web app as a Valentine's Day gift built with Next.js. Each game features relationship-themed answers and personal inside jokes.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom Valentine's Day theme
- **Animations:** Framer Motion (tile flips, reveals, transitions)
- **Deployment:** Vercel (one-click deploy from GitHub)
- **State Management:** React useState/useReducer (no external state library needed)
- **Storage:** localStorage for tracking game completion across sessions

## Commands

```bash
npm run dev        # Start dev server (localhost:3000)
npm run build      # Production build
npm run start      # Serve production build locally
npm run lint       # ESLint check
```

## Deployment

- Deploy to Vercel by connecting the GitHub repo (auto-deploys on push to main)
- No environment variables needed — all data is hardcoded
- Add OG metadata in root layout.tsx for polished link previews when shared via text
