# Daily Planner — Telegram WebApp

A daily planner that runs as a **Telegram WebApp**: tasks, goals, mood and statistics, with animations that make ticking things off feel rewarding.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · i18next · Vitest

## Features
- Quick add from a sentence (“tomorrow 9:00 gym”), editing, completion with confetti
- Views: agenda, calendar, goals
- Mood journal and weekly statistics
- Dark theme; animations respect `prefers-reduced-motion`
- Interface in Romanian, Russian and English (auto-detected)
- Integrates with the Telegram WebApp API (`expand`, `ready`); data is stored in `localStorage`

## Getting started
```bash
npm install
npm run dev      # local dev server
npm test         # tests (Vitest)
npm run build    # production build in dist/
```

To test inside Telegram, set the build URL as the Web App URL of a bot.
