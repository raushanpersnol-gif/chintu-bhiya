const mineflayer = require('mineflayer');
const express = require('express'); 
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('AFK Bot is running 24/7!');
});
app.listen(PORT, () => {
  console.log(`Web server running on port ${PORT}`);
});

const bot = mineflayer.createBot({
  host: '191.96.231.9', // 👈 Aapke server ka IP (Aternos ka)
  port: 30228,          // 👈 Aapke server ka Port
  username: 'AFKBOT',   // Bot ka naam
  version: '1.20.1'     // Server ka version
});

bot.once('spawn', () => {
  console.log('✅ AFKBOT has joined the server.');
});

bot.on('message', (message) => {
  console.log('[Server]', message.toString());
});

bot.on('end', () => {
  console.log('Bot disconnected, reconnecting in 5 seconds...');
  setTimeout(() => {
    process.exit(1); 
  }, 5000);
});