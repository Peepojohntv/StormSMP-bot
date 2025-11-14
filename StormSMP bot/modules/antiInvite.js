const { PermissionsBitField } = require("discord.js");

module.exports = client => {
  client.on("messageCreate", async message => {
    if (message.author.bot || !message.guild) return;
    if (!message.content.includes("discord.gg/")) return;

    if (message.member.id === message.guild.ownerId) return;
    if (message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

    try {
      await message.delete();
      await message.member.timeout(10 * 60 * 1000, "Invite-Link gesendet");
      await message.channel.send(`${message.author} darf hier keine Invite-Links posten! ⛔`);
    } catch (err) {
      console.error("AntiInvite-Fehler:", err);
    }
  });
};