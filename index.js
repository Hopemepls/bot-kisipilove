import TelegramApi from 'node-telegram-bot-api';
import { Love } from './Love.js';

const token = '8477050135:AAGEeUB1RVw45WW_CHnoyGzO_j5onlwQX1k';

const bot = new TelegramApi(token, { polling: true });

bot.on('message', (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if (text && ['и я тебя люблю','я люблю тебя','люблю тебя', 'люблю'].includes(text.toLowerCase())) {

        const randomIndex = Math.floor(Math.random() * Love.length);
        const randomLove = Love[randomIndex];

        bot.sendMessage(chatId, randomLove);
        return;
    }

    bot.sendMessage(chatId, `Ты написал мне "${text}", я могу ответить тебе на это то, что я люблю киссипилоу :З`);
});
