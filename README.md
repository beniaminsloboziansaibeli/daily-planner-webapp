# Daily Planner — Telegram WebApp

Planificator zilnic care rulează ca **Telegram WebApp**: sarcini, obiective, stare de spirit și statistici, cu animații care te motivează să bifezi.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · i18next · Vitest

## Ce face
- Adăugare rapidă de sarcini dintr-o frază („mâine 9:00 sală”), editare, bifare cu confetti
- Vizualizări: agendă, calendar, obiective
- Jurnal de stare (emoții) și statistici săptămânale
- Temă întunecată, animații care respectă `prefers-reduced-motion`
- Interfață în română, rusă și engleză (detectare automată)
- Se integrează cu Telegram WebApp API (`expand`, `ready`); datele se păstrează în `localStorage`

## Pornire
```bash
npm install
npm run dev      # server local
npm test         # teste (Vitest)
npm run build    # build de producție în dist/
```

Pentru test în Telegram, pune URL-ul build-ului ca Web App URL la un bot.
