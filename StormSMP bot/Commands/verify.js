const { SlashCommandBuilder } = require("discord.js");
const fs = require("fs"); const path = require("path");
const configPath = path.join(__dirname, "..", "config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("verify")
    .setDescription("Trage deinen Minecraft-Namen ein.")
    .addStringOption(opt =>
      opt.setName("name")
         .setDescription("Dein Minecraft-Name")
         .setRequired(true)),
  adminOnly: false,
  async execute(interaction, client) {
    const config = JSON.parse(fs.readFileSync(configPath));
    const verifyChannelId = config.verifyChannel;
    if (!verifyChannelId)
      return interaction.reply({ content: "⚙️ Kein Verify-Kanal gesetzt. Bitte Admin fragen.", ephemeral: true });
    const channel = client.channels.cache.get(verifyChannelId);
    if (!channel)
      return interaction.reply({ content: "❌ Verify-Kanal nicht gefunden.", ephemeral: true });
    const mcName = interaction.options.getString("name");
    await interaction.reply({ content: `✅ Dein Minecraft-Name **${mcName}** wurde eingereicht.`, ephemeral: true });
    await channel.send(`⛏️ **Verifizierung:** ${interaction.user.tag} → \`${mcName}\``);
  }
};