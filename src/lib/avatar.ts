// Avatar utility — derives initials and a stable color from a name.
export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
}

const palettes = [
  "from-primary to-primary-light text-white",
  "from-sky-500 to-sky-400 text-white",
  "from-pink-500 to-pink-400 text-white",
  "from-emerald-500 to-emerald-400 text-white",
  "from-amber-500 to-amber-400 text-white",
  "from-violet-600 to-violet-400 text-white",
];

export function getAvatarGradient(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palettes[h % palettes.length];
}
