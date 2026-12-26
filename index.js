const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
app.use(express.json());

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true
});

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || "";

  if (text === "/start") {
    bot.sendMessage(chatId, "Salom! Men Jarvis. Sizga qanday yordam beray?");
  } else {
    bot.sendMessage(chatId, "Buyruqingizni qabul qildim. Men Jarvis!");
  }
});

app.get("/", (req, res) => {
  res.send("Jarvis ishlayapti!");
});

app.listen(process.env.PORT || 3000);
