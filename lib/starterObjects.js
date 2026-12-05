// Objects shown until the Kokeb catalog (WebGL admin > Science Lab) answers.
// Empty translation = the app falls back to the English name.
const S = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 210"';

export const DEFAULT_OBJECTS = [
  {
    id: "paper", name: "Paper", engine: "burn",
    translations: { am: "ወረቀት", om: "Waraqaa" },
    svg: `<svg ${S}><rect width="300" height="210" rx="4" fill="#fdfcf8"/><path d="M20 40H280M20 80H280M20 120H280M20 160H200" stroke="#cfdde8" stroke-width="3"/></svg>`,
  },
  {
    id: "cloth", name: "Cloth", engine: "burn",
    translations: { am: "ጨርቅ", om: "Huccuu" },
    svg: `<svg ${S}><path d="M20 20Q150 0 280 20Q300 105 280 190Q150 210 20 190Q0 105 20 20Z" fill="#6b8fd6"/><path d="M20 70H280M20 140H280M90 10V200M200 10V200" stroke="#9db8ea" stroke-width="6" opacity=".7"/></svg>`,
  },
  {
    id: "ice", name: "Ice", engine: "melt",
    translations: { am: "በረዶ", om: "Cabbii" },
    svg: `<svg ${S}><rect x="95" y="100" width="110" height="110" rx="16" fill="#bfe6f7" stroke="#8ccbe6" stroke-width="3"/><path d="M115 125V175" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg>`,
  },
  {
    id: "water", name: "Water", engine: "evaporate",
    translations: { am: "ውሃ", om: "Bishaan" },
    svg: `<svg ${S}><path d="M60 80Q105 62 150 80T240 80V200Q150 212 60 200Z" fill="#6ec3ea"/></svg>`,
  },
  {
    id: "nail", name: "Iron bar", engine: "rust",
    translations: { am: "ብረት", om: "Sibiila" },
    svg: `<svg ${S}><rect x="40" y="150" width="220" height="50" rx="8" fill="#8d99a3"/><rect x="50" y="158" width="200" height="8" rx="4" fill="#c4ced6"/></svg>`,
  },
  {
    id: "glass", name: "Soda + vinegar", engine: "fizz",
    translations: { am: "ሶዳና ኮምጣጤ", om: "" },
    svg: `<svg ${S}><path d="M90 40H210L195 205H105Z" fill="#e8f4f8" stroke="#6aa9c2" stroke-width="5"/><path d="M98 100H202L195 200H105Z" fill="#f2d98a"/></svg>`,
  },
];
export const getStarterObjects = () =>
  DEFAULT_OBJECTS.filter(d => d.engine !== "fizz").map(d => ({
    id: d.id, name: d.name, translations: d.translations, engine: d.engine, audio: null,
    svg: "data:image/svg+xml;utf8," + encodeURIComponent(d.svg),
  }));
