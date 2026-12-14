// Subject → simulation catalog for Kokeb Simulation home.
// Add new sims here; Home renders subjects first, then games.

export const SUBJECTS = [
  {
    id: "chemistry",
    accent: "chem",
    label: {
      en: "Chemistry",
      am: "ኬሚስትሪ",
      om: "Keemistirii",
    },
    sub: {
      en: "Atoms, changes, and mixing",
      am: "አቶሞች፣ ለውጦች እና መደባለቅ",
      om: "Atoomota, jijjiiramoota fi makamu",
    },
    games: ["atom", "lab"],
  },
  {
    id: "physics",
    accent: "phys",
    label: {
      en: "Physics",
      am: "ፊዚክስ",
      om: "Fiiziksii",
    },
    sub: {
      en: "Wires, charges, and light",
      am: "ሽቦ፣ ኃይል እና ብርሃን",
      om: "Sarmaa, chaarjii fi ifa",
    },
    games: ["circuit"],
  },
  {
    id: "biology",
    accent: "bio",
    label: {
      en: "Biology",
      am: "ባዮሎጂ",
      om: "Baayoloojii",
    },
    sub: {
      en: "Body, life, and living things",
      am: "አካል፣ ሕይወት እና ሕያዋን",
      om: "Qaama, jireenya fi wantoota jiraatan",
    },
    games: ["body"],
  },
  {
    id: "geography",
    accent: "geo",
    label: {
      en: "Geography",
      am: "ጂኦግራፊ",
      om: "Jiyoogiraafii",
    },
    sub: {
      en: "Regions, heritage, and places",
      am: "ክልሎች፣ ቅርስ እና ቦታዎች",
      om: "Naannolee, aadaa fi bakkeewwan",
    },
    games: ["ethiopia"],
  },
  {
    id: "earth",
    accent: "earth",
    label: {
      en: "Earth & Space",
      am: "ምድር እና ጠፈር",
      om: "Lafa & Samii",
    },
    sub: {
      en: "Planet, weather, and stars",
      am: "ፕላኔት፣ የአየር ሁኔታ እና ኮከቦች",
      om: "Pilaaneetii, haala qilleensaa fi urjiilee",
    },
    games: [],
  },
];

export const GAMES = {
  lab: {
    id: "lab",
    label: {
      en: "Chemical or Physical?",
      am: "ኬሚካላዊ ወይስ አካላዊ?",
      om: "Keemikaalaa moo Fiizikaalaa?",
    },
    sub: {
      en: "Try an experiment. What changed?",
      am: "ሙከራ ይምረጡ። ምን ተቀየረ?",
      om: "Qorannoo filadhu. Maaltu jijjiirame?",
    },
  },
  atom: {
    id: "atom",
    label: {
      en: "Build an Atom",
      am: "አቶም ገንባ",
      om: "Atoomii Ijaari",
    },
    sub: {
      en: "Atomic number, mass number, and charge — build the atom.",
      am: "አቶሚክ ቁጥር፣ የክብደት ቁጥር እና ቻርጅ — አቶሙን ገንባ።",
      om: "Lakkoofsa atoomii, lakkoofsa ulfaatinaa fi chaarjii — atoomii ijaari.",
    },
  },
  circuit: {
    id: "circuit",
    label: {
      en: "Wires & Charges",
      am: "ሽቦ እና ኃይል",
      om: "Sarmaa fi Chaarjii",
    },
    sub: {
      en: "Close the loop, watch charges flow, and light the bulb.",
      am: "ዙሩን ዝጋ፣ ኃይሉን ተመልከት፣ አምፖሉን አብራ።",
      om: "Marsaa cufi, chaarjii ilaali, ibsaa ibsi.",
    },
  },
  ethiopia: {
    id: "ethiopia",
    label: {
      en: "Ethiopia",
      am: "ኢትዮጵያ",
      om: "Itoophiyaa",
    },
    sub: {
      en: "Drag each region shape onto the map, then piece together the heritage photos.",
      am: "እያንዳንዱን ክልል ወደ ካርታው ጎትት፣ ከዚያ የቅርስ እንቆቅልሽ ፍታ።",
      om: "Naannoo tokkoon tokkoon kaartaatti harkisi, sana booda aadaa hiiki.",
    },
  },
  body: {
    id: "body",
    label: {
      en: "Human Body",
      am: "የሰው አካል",
      om: "Qaama Namaa",
    },
    sub: {
      en: "Drag each organ to its place.",
      am: "እያንዳንዱን የውስጥ ክፍል ወደ ቦታው ይጎትቱ።",
      om: "Qaama tokkoon tokkoon isaa bakka isaa irratti harkisi.",
    },
  },
};

export function subjectById(id) {
  return SUBJECTS.find(s => s.id === id) || null;
}
