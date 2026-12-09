// Telegram bot that opens the Daily Planner WebApp.
// Configuration comes from environment variables (see .env.example).
import "dotenv/config";
import TelegramBot from "node-telegram-bot-api";

const { BOT_TOKEN, WEBAPP_URL } = process.env;

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(`Usage: npm start

Environment variables:
  BOT_TOKEN   Bot token from @BotFather (required)
  WEBAPP_URL  HTTPS URL where the planner WebApp is hosted (required)`);
  process.exit(0);
}

const missing = ["BOT_TOKEN", "WEBAPP_URL"].filter((k) => !process.env[k]);
if (missing.length) {
  console.error(
    `❌ Missing environment variable(s): ${missing.join(", ")}.\n` +
      "   Copy .env.example to .env and fill it in (see README → Telegram bot)."
  );
  process.exit(1);
}
if (!WEBAPP_URL.startsWith("https://")) {
  console.error("❌ WEBAPP_URL must be an https:// URL — Telegram only opens WebApps over HTTPS.");
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });
const openButton = { text: "🗓 Open planner", web_app: { url: WEBAPP_URL } };

// Show an "Open planner" button next to the message input in every chat.
bot
  .setChatMenuButton({ menu_button: JSON.stringify({ type: "web_app", ...openButton }) })
  .catch((err) => console.warn("Could not set the menu button:", err.message));

bot.onText(/^\/start\b/, (msg) => {
  bot.sendMessage(msg.chat.id, "👋 Hi! Open your daily planner:", {
    reply_markup: { inline_keyboard: [[openButton]] },
  });
});

bot.on("polling_error", (err) => console.error("Polling error:", err.message));

const shutdown = () => bot.stopPolling().finally(() => process.exit(0));
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

console.log("✅ Bot is running (long polling). Press Ctrl+C to stop.");
