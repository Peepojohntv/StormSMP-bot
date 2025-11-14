const { SlashCommandBuilder, ChannelType } = require("discord.js");
const fs = require("fs"); const path = require("path");
const configPath = path.join(__dirname, "..", "config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setverifychannel")
    .setDescription("Setzt den Kanal für Minecraft-Verifizierungen.")
    .addChannelOption(opt =>
      opt.setName("kanal")
         .setDescription("Textkanal für die Logs")
         .addChannelTypes(ChannelType.GuildText)
         .setRequired(true)),
  adminOnly: true,
  async execute(interaction) {
    const channel = interaction.options.getChannel("kanal");
    const config = JSON.parse(fs.readFileSync(configPath));
    config.verifyChannel = channel.id;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    await interaction.reply({ content: `✅ Verify-Kanal wurde auf ${channel} gesetzt.`, ephemeral: true });
  }
};