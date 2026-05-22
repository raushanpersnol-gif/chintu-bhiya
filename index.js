const mineflayer = require('mineflayer');
const express = require('express'); 
const app = express();
const PORT = process.env.PORT || 3000;

// Render ke liye dummy web server (Taaki bot 24/7 online rahe)
app.get('/', (req, res) => {
  res.send('AFK Bot is running 24/7 with Auto-Login!');
});
app.listen(PORT, () => {
  console.log(`Web server running on port ${PORT}`);
});

// 🛠️ CONFIGURATION (Yahan apni nayi details daal dena)
const botOptions = {
  host: 'play.blacknetwork.fun',      // 👈 Apne naye server ka IP yahan dalein
  port: 6767,               // 👈 Apne naye server ka Port yahan dalein
  username: 'AFKBOT',         // Bot ka game me naam
  version: '1.20.1'           // Server ka version [cite: 1]
};

const BOT_PASSWORD = 'MeraPassword123'; // 👈 Bot ka login password jo aap rakhna chahein

function startBot() {
  const bot = mineflayer.createBot(botOptions);

  // 🔓 Auto-Register aur Auto-Login System
  bot.once('spawn', () => {
    console.log('✅ AFKBOT has joined the server.'); [cite: 2]
    
    // Server me aane ke 4 second baad commands bhejega taaki crash na ho
    setTimeout(() => {
      // Agar server me register maang raha hai
      bot.chat(`/register ${BOT_PASSWORD} ${BOT_PASSWORD}`);
      
      // Agar server me pehle se registered hai toh login karega
      bot.chat(`/login ${BOT_PASSWORD}`);
      
      console.log('🔒 Login/Register command automatically bhej di gayi hai!');
    }, 4000);
  });

  // Server chat ko console me dikhane ke liye
  bot.on('message', (message) => {
    console.log('[Server]', message.toString()); [cite: 3]
  });

  // 🔁 Auto-Reconnect System (Agar server restart ho ya bot kick ho jaye)
  bot.on('end', (reason) => {
    console.log(`Bot disconnected (Reason: ${reason}). Reconnecting in 8 seconds...`);
    setTimeout(() => {
      // Render par crash hone se bachane ke liye process exit best hai, 
      // Render isko khud hi fir se turant restart kar dega.
      process.exit(1); 
    }, 8000);
  });

  bot.on('error', (err) => {
    console.log('Bot me koi galti (Error) aayi hai:', err.message);
  });
}

// Bot ko shuru karein
startBot();
