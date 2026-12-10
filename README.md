# Daily Planner — Telegram WebApp

A daily planner that runs as a **Telegram WebApp**: tasks, goals, mood and statistics, with animations that make ticking things off feel rewarding. A small Telegram bot opens it from any chat.

<p align="center">
  <img src="docs/screenshots/screens.webp" alt="Three phone screens of the planner in dark theme: the task list with quick add, time and priority, the month calendar with mood emojis and one priority dot per task, and analytics with tasks done, completion rate and a 7-day bar chart" width="760">
</p>

*Local build with demo data, 390 px wide.*

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · i18next · Vitest · Node.js bot (node-telegram-bot-api) · optional Python bot (python-telegram-bot)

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

## Telegram bot

The `bot/` folder holds the bot that launches the planner inside Telegram.

| | What it does |
|---|---|
| `bot/` (Node.js) | Replies to `/start` with an **Open planner** button and sets the chat menu button, both opening the WebApp. This is the main bot. |
| `bot/python/` (Python) | Optional, standalone chat version: add tasks and tick them off with inline buttons right in the chat (kept in memory). If `WEBAPP_URL` is set, its menu also links to the WebApp. |

### 1. Create the bot with @BotFather
1. In Telegram, open [@BotFather](https://t.me/BotFather) and send `/newbot`.
2. Choose a name and a username; BotFather replies with the **bot token**.
3. Keep the token private: it goes only into your local `.env` file, which git ignores.

### 2. Deploy the WebApp and set its URL
Telegram opens WebApps only over **HTTPS**. Run `npm run build` and host `dist/` on any static host (Vercel, Netlify, GitHub Pages…), or for local testing expose `npm run dev` through a tunnel such as ngrok. Use that HTTPS address as `WEBAPP_URL`.

Optionally, in @BotFather use `/mybots` → your bot → *Bot Settings* → *Configure Mini App* to register the same URL there as well.

### 3. Run the bot
```bash
cd bot
cp .env.example .env     # then fill in BOT_TOKEN and WEBAPP_URL
npm install
npm start
```
Send `/start` to your bot and tap **Open planner**. Without `BOT_TOKEN` or `WEBAPP_URL` the bot exits with a message saying what is missing.

Python variant (Python 3.10+):
```bash
cd bot/python
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env     # fill in BOT_TOKEN (WEBAPP_URL is optional)
python daily_planner_bot.py
```

Both bots use long polling, so they need no public server of their own; run only one of them per token at a time.

## License

Code: MIT, see [LICENSE](LICENSE).
