const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "boss",
    aliases: ["owner", "nihan"],
    version: "1.0",
    author: "Ahmed Sumon",
    shortDescription: "Boss information",
    longDescription: "Shows boss information",
    category: "info",
    guide: "{pn}boss"
  },

  onStart: async function ({ api, event }) {
    const msg = ` ╭━━━━━━━━━━━━━━━━━━╮
┃ 👑 𝗕𝗢𝗦𝗦 𝗜𝗡𝗙𝗢
╰━━━━━━━━━━━━━━━━━━╯
👤 𝗡𝗮𝗺𝗲 : NIHAN RIFAT
📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸 : Jahidul Islam
📸 𝗜𝗻𝘀𝘁𝗮𝗴𝗿𝗮𝗺 : @ng.wor
🎵 𝗧𝗶𝗸𝗧𝗼𝗸 : @black.gtr3
▶️ 𝗬𝗼𝘂𝗧𝘂𝗯𝗲 : @Black gtr3
👥 𝗚𝗖 𝗧𝗧 :
💬 𝗪𝗵𝗮𝘁𝘀𝗔𝗽𝗽 : 01995075675
╭━━━━━━━━━━━━━━━━━━╮
┃ 💙 NIHAN RIFAT
┃ 👑 𝗕𝗼𝘀𝘀 𝗢𝗳 𝗧𝗵𝗲 𝗕𝗼𝘁
╰━━━━━━━━━━━━━━━━━━╯ `;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const videoPath = path.join(cacheDir, "boss.mp4");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const videoLink = "https://files.catbox.moe/7gw4pu.mp4";

      const res = await axios.get(videoLink, { responseType: "arraybuffer" });
      fs.writeFileSync(videoPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: msg,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        () => fs.unlinkSync(videoPath),
        event.messageID
      );
    } catch (e) {
      api.sendMessage(msg, event.threadID, event.messageID);
      console.log("BOSS ERROR:", e.message);
    }
  }
};
