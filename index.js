const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Jarvis ishlayapti!");
});

if (!process.env.BOT_TOKEN) {
  console.error("BOT_TOKEN topilmadi!");
} else {
  const bot = new TelegramBot(process.env.BOT_TOKEN, {
    polling: true
  });

  bot.on("message", (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text || "";

    if (text === "/start") {
      bot.sendMessage(chatId, "Salom! Men Jarvis. Sizga qanday yordam beray?");
    } else {
      bot.sendMessage(chatId, "Xabaringizni qabul qildim. Men Jarvis!");
    }
  });

  bot.on("polling_error", (error) => {
    console.log("Telegram xatosi:", error.message);
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log("Jarvis server ishga tushdi:", PORT);
});
