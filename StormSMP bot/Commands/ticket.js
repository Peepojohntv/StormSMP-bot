const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("ticket")
    .setDescription("Erstellt ein Support-Ticket (nur Admin)."),
  adminOnly: true,
  async execute(interaction) {
    const guild = interaction.guild;
    const user = interaction.user;
    const categoryId = "1421559205701091453";
    const channel = await guild.channels.create({
      name: `ticket-${user.username}`,
      type: 0,
      parent: categoryId || null,
      permissionOverwrites: [
        { id: guild.id, deny: ["ViewChannel"] },
        { id: user.id, allow: ["ViewChannel", "SendMessages"] },
        { id: interaction.member.id, allow: ["ViewChannel", "SendMessages"] }
      ]
    });
    await interaction.reply({ content: `🎟 Ticket erstellt: ${channel}`, ephemeral: true });
    await channel.send(`🚪 Ticket geöffnet für ${user}.`);
  }
};