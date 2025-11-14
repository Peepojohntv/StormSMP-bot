const fs = require("fs");
const config = require("../config.json");

module.exports = client => {
  client.on("guildMemberAdd", member => {
    const channelId = config.welcomeChannel;
    if (!channelId) return;
    const channel = member.guild.channels.cache.get(channelId);
    if (!channel) return;
    const messages = [
      `👋 Willkommen ${member.user}, viel Spaß auf dem Server!`,
      `🎉 Hey ${member.user.username}, willkommen in der Runde!`
    ];
    channel.send(messages[Math.floor(Math.random() * messages.length)])
      .catch(console.error);
  });
};