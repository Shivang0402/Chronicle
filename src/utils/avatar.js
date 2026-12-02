const { createAvatar } = require("@dicebear/core");
const notionists = require("@dicebear/notionists");

const generateAvatarSvg = (seed = "Chronicle", size = 128) => {
  const safeSeed = String(seed || "Chronicle").slice(0, 64);
  const safeSize = Math.min(Math.max(Number(size) || 128, 32), 512);

  return createAvatar(notionists, {
    seed: safeSeed,
    size: safeSize,
    radius: 50,
    backgroundColor: ["dce5d8","e8e2d8","d8e3e8","e6ddd2","dfe6dc","ebe4dc"],
  }).toString();
};

module.exports = { generateAvatarSvg };
