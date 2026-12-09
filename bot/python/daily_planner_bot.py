"""Daily Planner chat bot (python-telegram-bot).

A standalone alternative to the WebApp: add tasks and tick them off
directly in the Telegram chat with inline buttons. Tasks are kept in
memory, so they reset when the bot restarts.

Configuration comes from environment variables (see .env.example):
  BOT_TOKEN   bot token from @BotFather (required)
  WEBAPP_URL  optional; adds an "Open planner" WebApp button to the menu
"""
import os
import sys

try:  # optional: load a local .env file if python-dotenv is installed
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass

from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update, WebAppInfo
from telegram.ext import (
    ApplicationBuilder,
    CallbackQueryHandler,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

BOT_TOKEN = os.environ.get("BOT_TOKEN", "").strip()
WEBAPP_URL = os.environ.get("WEBAPP_URL", "").strip()

# chat_id -> list of [text, done]
tasks: dict[int, list[list]] = {}
# chat_id -> current state (e.g. "ADDING_TASK")
user_states: dict[int, str | None] = {}


def main_menu() -> InlineKeyboardMarkup:
    keyboard = [
        [InlineKeyboardButton("➕ Add task", callback_data="add_task")],
        [InlineKeyboardButton("📋 Show tasks", callback_data="show_tasks")],
    ]
    if WEBAPP_URL:
        keyboard.append(
            [InlineKeyboardButton("🗓 Open planner", web_app=WebAppInfo(url=WEBAPP_URL))]
        )
    return InlineKeyboardMarkup(keyboard)


def build_task_keyboard(chat_id: int) -> InlineKeyboardMarkup:
    keyboard = []
    for i, (task, done) in enumerate(tasks.get(chat_id, [])):
        label = ("☑ " if done else "☐ ") + task
        keyboard.append([InlineKeyboardButton(label, callback_data=f"toggle_{i}")])
    keyboard.append([InlineKeyboardButton("⬅️ Back", callback_data="back_to_menu")])
    return InlineKeyboardMarkup(keyboard)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "Hi! 👋 I'm the Daily Planner bot.\nPick an option below:",
        reply_markup=main_menu(),
    )


async def handle_buttons(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    await query.answer()
    chat_id = query.message.chat_id
    data = query.data

    if data == "add_task":
        user_states[chat_id] = "ADDING_TASK"
        await query.edit_message_text("✏️ Type the task you want to add:")

    elif data == "show_tasks":
        if not tasks.get(chat_id):
            await query.edit_message_text(
                "No tasks for today 👌",
                reply_markup=InlineKeyboardMarkup(
                    [[InlineKeyboardButton("⬅️ Back", callback_data="back_to_menu")]]
                ),
            )
        else:
            await query.edit_message_text(
                "🗓️ Your tasks for today:", reply_markup=build_task_keyboard(chat_id)
            )

    elif data.startswith("toggle_"):
        index = int(data.split("_")[1])
        if 0 <= index < len(tasks.get(chat_id, [])):
            tasks[chat_id][index][1] = not tasks[chat_id][index][1]
            await query.edit_message_reply_markup(reply_markup=build_task_keyboard(chat_id))

    elif data == "back_to_menu":
        user_states[chat_id] = None
        await query.edit_message_text("🏠 Main menu:", reply_markup=main_menu())


async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    chat_id = update.message.chat_id
    text = update.message.text.strip()

    if user_states.get(chat_id) == "ADDING_TASK":
        tasks.setdefault(chat_id, []).append([text, False])
        user_states[chat_id] = None
        await update.message.reply_text(f"✅ Task added: {text}", reply_markup=main_menu())
    else:
        await update.message.reply_text("Pick an option from the menu 👇", reply_markup=main_menu())


def main() -> None:
    if any(arg in ("-h", "--help") for arg in sys.argv[1:]):
        print(__doc__)
        return
    if not BOT_TOKEN:
        sys.exit(
            "❌ Missing environment variable BOT_TOKEN.\n"
            "   Copy .env.example to .env and fill it in (see README → Telegram bot)."
        )

    app = ApplicationBuilder().token(BOT_TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CallbackQueryHandler(handle_buttons))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

    print("🤖 Bot is running (long polling). Press Ctrl+C to stop.")
    app.run_polling()


if __name__ == "__main__":
    main()
