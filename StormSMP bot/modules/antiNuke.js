const { AuditLogEvent } = require("discord.js");

const userActions = {};
module.exports = client => {
  client.on("channelDelete", async channel => {
    try {
      const logs = await channel.guild.fetchAuditLogs({ type: AuditLogEvent.ChannelDelete, limit: 1 });
      const entry = logs.entries.first();
      if (!entry) return;
      const executorId = entry.executor.id;

      if (!userActions[executorId]) userActions[executorId] = [];
      userActions[executorId].push(Date.now());
      userActions[executorId] = userActions[executorId].filter(t => Date.now() - t < 10000);

      if (userActions[executorId].length >= 3) {
        const member = await channel.guild.members.fetch(executorId).catch(() => null);
        if (member) {
          await member.ban({ reason: "Verdacht auf Nuke / zu viele Channel gelöscht" });
          console.log(`🚫 Gebannt: ${member.user.tag}`);
        }
        userActions[executorId] = [];
      }
    } catch (err) {
      console.error("AntiNuke-Fehler:", err);
    }
  });
};