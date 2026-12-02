const { generateAvatarSvg } = require("../utils/avatar");

const getAvatar = async (req, res) => {
  const seed = typeof req.query.seed === "string" ? req.query.seed.trim() : "";
  const size = Number.parseInt(req.query.size, 10);
  const svg = generateAvatarSvg(seed || "Chronicle", Number.isFinite(size) ? size : 128);

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400, immutable");
  return res.status(200).send(svg);
};

module.exports = { getAvatar };
