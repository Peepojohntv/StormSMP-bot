const fs = require('fs');
const configPath = './config.json';
module.exports = {
  name: 'setwelcome',
  async execute(message) {
    const channel = message.mentions.channels.first();
    if (!channel) return message.reply('Bitte gib einen Kanal an! Beispiel: `!setwelcome #willkommen`');
    const config = JSON.parse(fs.readFileSync(configPath));
    config.welcomeChannel = channel.id;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    message.reply(`✅ Willkommenskanal auf ${channel} gesetzt.`);
  }
};