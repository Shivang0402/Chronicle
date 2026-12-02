const COLORS = [
  ["#50614B", "#F8F7F3"], ["#7C8F78", "#F8F7F3"], ["#A67C52", "#F8F7F3"],
  ["#6B7C93", "#F8F7F3"], ["#8B6B61", "#F8F7F3"], ["#5F7A7A", "#F8F7F3"],
  ["#8A7A5B", "#F8F7F3"], ["#746B8A", "#F8F7F3"],
];

const hashSeed = (seed) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return hash;
};

const getInitials = (seed) => {
  const parts = String(seed || "C").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "C";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const generateAvatarSvg = (seed = "Chronicle", size = 128) => {
  const safeSeed = String(seed || "Chronicle").slice(0, 64);
  const hash = hashSeed(safeSeed);
  const [bg, fg] = COLORS[hash % COLORS.length];
  const initials = getInitials(safeSeed);
  const fontSize = initials.length === 1 ? 52 : 42;
  const safeSize = Math.min(Math.max(Number(size) || 128, 32), 512);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${safeSize}" height="${safeSize}" viewBox="0 0 128 128" role="img" aria-label="Avatar for ${safeSeed.replace(/[<>&"]/g, "")}">
  <circle cx="64" cy="64" r="64" fill="${bg}"/>
  <text x="64" y="64" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="600" letter-spacing="1">${initials}</text>
</svg>`;
};

module.exports = { generateAvatarSvg };
