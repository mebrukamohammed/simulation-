/** Current Ethiopian regions (12) and chartered cities (2), plus short heritage stops. */

export const PLACES = [
  { id: "afar", kind: "state", x: 51.9, y: 23.1, name: { en: "Afar", am: "አፋር", om: "Afar" } },
  { id: "amhara", kind: "state", x: 33.0, y: 27.9, name: { en: "Amhara", am: "አማራ", om: "Amaaraa" } },
  { id: "benishangul", kind: "state", x: 15.6, y: 38.5, name: { en: "Benishangul-Gumuz", am: "ቤንሻንጉል-ጉሙዝ", om: "Benishaangul-Gumuz" }, short: { en: "Benishangul", am: "ቤንሻንጉል", om: "Benishaangul" } },
  { id: "central", kind: "state", x: 31.7, y: 63.3, name: { en: "Central Ethiopia", am: "ማዕከላዊ ኢትዮጵያ", om: "Itoophiyaa Gidduugaleessaa" }, short: { en: "Central", am: "ማዕከላዊ", om: "Gidduu" } },
  { id: "gambela", kind: "state", x: 9.6, y: 62.9, name: { en: "Gambela", am: "ጋምቤላ", om: "Gambellaa" } },
  { id: "harari", kind: "state", x: 59.9, y: 41.1, name: { en: "Harari", am: "ሐረሪ", om: "Hararii" } },
  { id: "oromia", kind: "state", x: 48.2, y: 66.3, name: { en: "Oromia", am: "ኦሮሚያ", om: "Oromiyaa" } },
  { id: "sidama", kind: "state", x: 34.5, y: 71.7, name: { en: "Sidama", am: "ሲዳማ", om: "Sidaamaa" } },
  { id: "somali", kind: "state", x: 70.6, y: 67.4, name: { en: "Somali", am: "ሶማሌ", om: "Somaalee" } },
  { id: "south", kind: "state", x: 24.7, y: 78.5, name: { en: "South Ethiopia", am: "ደቡብ ኢትዮጵያ", om: "Itoophiyaa Kibbaa" }, short: { en: "South", am: "ደቡብ", om: "Kibba" } },
  { id: "southwest", kind: "state", x: 18.6, y: 69.6, name: { en: "South West Ethiopia Peoples'", am: "ደቡብ ምዕራብ ኢትዮጵያ ሕዝቦች", om: "Ummata Kibba Lixaa" }, short: { en: "South West", am: "ደቡብ ምዕራብ", om: "Kibba Lixaa" } },
  { id: "tigray", kind: "state", x: 32.8, y: 10.9, name: { en: "Tigray", am: "ትግራይ", om: "Tigraay" } },
  { id: "addis", kind: "city", x: 39.0, y: 51.4, name: { en: "Addis Ababa", am: "አዲስ አበባ", om: "Finfinnee" }, short: { en: "Addis Ababa", am: "አዲስ አበባ", om: "Finfinnee" } },
  { id: "diredawa", kind: "city", x: 60.9, y: 48.7, name: { en: "Dire Dawa", am: "ድሬዳዋ", om: "Dirre Dhawaa" } },
];

/** Twelve UNESCO World Heritage Sites: 10 cultural, 2 natural. Photos are cropped from Wikimedia Commons. */
export const HERITAGE = [
  {
    id: "lalibela",
    kind: "cultural",
    image: "./heritage/lalibela.jpg",
    credit: "Bernard Gagnon, CC BY-SA 3.0, Wikimedia Commons",
    placeId: "amhara",
    spot: { en: "Lalibela", am: "ላሊበላ", om: "Laalibalaa" },
    leader: { en: "King Lalibela", am: "ንጉሥ ላሊበላ", om: "Mootii Laalibalaa" },
    clue: {
      en: "Eleven churches carved from red rock.",
      am: "ከቀይ ድንጋይ የተፈለፈሉ አስራ አንድ ቤተክርስቲያናት።",
      om: "Waldaa kudha tokko dhagaa diimaa irraa bocaman.",
    },
    quiz: {
      q: {
        en: "Who is linked with these rock churches?",
        am: "እነዚህ የድንጋይ ቤተክርስቲያናት ከማን ጋር ይያያዛሉ?",
        om: "Waldoonni dhagaa kun eenyuun walqabatu?",
      },
      options: [
        { en: "King Lalibela", am: "ንጉሥ ላሊበላ", om: "Mootii Laalibalaa" },
        { en: "King Ezana", am: "ንጉሥ ኤዛና", om: "Mootii Ezaanaa" },
        { en: "Emperor Fasilides", am: "አፄ ፋሲልደስ", om: "Impaayarar Faasiladas" },
      ],
      answer: 0,
    },
  },
  {
    id: "aksum",
    kind: "cultural",
    image: "./heritage/aksum.jpg",
    credit: "Martijn Munneke, CC BY 2.0, Wikimedia Commons",
    placeId: "tigray",
    pin: { x: 34, y: 6 },
    spot: { en: "Aksum", am: "አክሱም", om: "Aksuum" },
    leader: { en: "King Ezana", am: "ንጉሥ ኤዛና", om: "Mootii Ezaanaa" },
    clue: {
      en: "Tall stone stelae in an ancient city.",
      am: "በጥንታዊ ከተማ ውስጥ ረጃጅም የድንጋይ ሐውልቶች።",
      om: "Siidaa dhagaa dheeraa magaalaa durii keessatti.",
    },
    quiz: {
      q: {
        en: "Which region is Aksum in?",
        am: "አክሱም በየትኛው ክልል ነው?",
        om: "Aksuum naannoo kam keessa jira?",
      },
      options: [
        { en: "Tigray", am: "ትግራይ", om: "Tigraay" },
        { en: "Afar", am: "አፋር", om: "Afar" },
        { en: "Gambela", am: "ጋምቤላ", om: "Gambellaa" },
      ],
      answer: 0,
    },
  },
  {
    id: "harar",
    kind: "cultural",
    image: "./heritage/harar.jpg",
    credit: "Elias Tesfaye, CC BY-SA 4.0, Wikimedia Commons",
    placeId: "harari",
    spot: { en: "Harar", am: "ሐረር", om: "Harar" },
    leader: { en: "A walled Muslim city", am: "የተከበበች የሙስሊም ከተማ", om: "Magaalaa Musliimaa dallaa qabdu" },
    clue: {
      en: "A holy city famous for its old wall.",
      am: "በጥንቷ ቅጥር የምትታወቅ ቅድስት ከተማ።",
      om: "Magaalaa qulqulluu dallaa durii ishiitiin beekamtu.",
    },
    quiz: {
      q: {
        en: "What is Harar famous for?",
        am: "ሐረር በምን ትታወቃለች?",
        om: "Harar maaliiin beekamti?",
      },
      options: [
        { en: "Its city wall", am: "የከተማዋ ቅጥር", om: "Dallaa magaalaa" },
        { en: "Rock churches", am: "የድንጋይ ቤተክርስቲያናት", om: "Waldoota dhagaa" },
        { en: "Fasilides' castle", am: "የፋሲል ግንብ", om: "Masaraa Faasiladas" },
      ],
      answer: 0,
    },
  },
  {
    id: "gondar",
    kind: "cultural",
    image: "./heritage/gondar.jpg",
    credit: "Jens Klinzing, CC BY-SA 3.0, Wikimedia Commons",
    placeId: "amhara",
    spot: { en: "Gondar", am: "ጎንደር", om: "Gondar" },
    leader: { en: "Emperor Fasilides", am: "አፄ ፋሲልደስ", om: "Impaayarar Faasiladas" },
    clue: {
      en: "A castle city that was once the capital.",
      am: "በፊት ዋና ከተማ የነበረች የግንብ ከተማ።",
      om: "Magaalaa masaraa yeroo tokko magaalaa guddoo turte.",
    },
    quiz: {
      q: {
        en: "Who made Gondar a capital?",
        am: "ጎንደርን ዋና ከተማ ያደረገው ማን ነው?",
        om: "Eenytu Gondar magaalaa guddoo godhe?",
      },
      options: [
        { en: "Emperor Fasilides", am: "አፄ ፋሲልደስ", om: "Impaayarar Faasiladas" },
        { en: "King Lalibela", am: "ንጉሥ ላሊበላ", om: "Mootii Laalibalaa" },
        { en: "King Ezana", am: "ንጉሥ ኤዛና", om: "Mootii Ezaanaa" },
      ],
      answer: 0,
    },
  },
  {
    id: "tiya",
    kind: "cultural",
    image: "./heritage/tiya.jpg",
    credit: "Richard Mortel, CC BY 2.0, Wikimedia Commons",
    placeId: "central",
    spot: { en: "Tiya", am: "ትያ", om: "Tiyaa" },
    leader: { en: "Carved standing stones", am: "የተቀረጹ ቋሚ ድንጋዮች", om: "Dhagaa dhaabbataa bocame" },
    clue: {
      en: "A field of carved standing stones.",
      am: "የተቀረጹ ቋሚ ድንጋዮች የሚገኙበት ሜዳ።",
      om: "Lafa dhagaa dhaabbataa bocame qabu.",
    },
    quiz: {
      q: {
        en: "What stands in the field at Tiya?",
        am: "በትያ ሜዳ ላይ የቆመው ምንድን ነው?",
        om: "Lafa Tiyaa irratti maal dhaabata?",
      },
      options: [
        { en: "A castle", am: "ግንብ", om: "Masaraa" },
        { en: "Carved stones", am: "የተቀረጹ ድንጋዮች", om: "Dhagaa bocame" },
        { en: "A wolf", am: "ተኩላ", om: "Yeeyyii" },
      ],
      answer: 1,
    },
  },
  {
    id: "konso",
    kind: "cultural",
    image: "./heritage/konso.jpg",
    credit: "Josep Maria Gracia, CC BY-SA 4.0, Wikimedia Commons",
    placeId: "south",
    spot: { en: "Konso", am: "ኮንሶ", om: "Konsoo" },
    leader: { en: "The Konso people", am: "የኮንሶ ሕዝብ", om: "Ummata Konsoo" },
    clue: {
      en: "Villages and stone terraces on the hills.",
      am: "በኮረብታ ላይ መንደሮችና የድንጋይ እርከኖች።",
      om: "Gandootaa fi daandii dhagaa gaara irratti.",
    },
    quiz: {
      q: {
        en: "What are the Konso hills known for?",
        am: "የኮንሶ ኮረብታዎች በምን ይታወቃሉ?",
        om: "Gaarri Konsoo maaliiin beekama?",
      },
      options: [
        { en: "Stone terraces", am: "የድንጋይ እርከኖች", om: "Daandii dhagaa" },
        { en: "Rock churches", am: "የድንጋይ ቤተክርስቲያናት", om: "Waldoota dhagaa" },
        { en: "A castle", am: "ግንብ", om: "Masaraa" },
      ],
      answer: 0,
    },
  },
  {
    id: "gedeo",
    kind: "cultural",
    image: "./heritage/gedeo.jpg",
    credit: "Arminius1000, CC BY-SA 4.0, Wikimedia Commons",
    placeId: "south",
    spot: { en: "Gedeo", am: "ጌዴኦ", om: "Gedeeoo" },
    leader: { en: "The Gedeo people", am: "የጌዴኦ ሕዝብ", om: "Ummata Gedeeoo" },
    clue: {
      en: "Coffee forests and tall carved stones.",
      am: "የቡና ደኖች እና ረጃጅም የተቀረጹ ድንጋዮች።",
      om: "Bosona bunaa fi dhagaa dheeraa bocame.",
    },
    quiz: {
      q: {
        en: "Gedeo is known for which plants?",
        am: "ጌዴኦ በየትኛው ተክል ይታወቃል?",
        om: "Gedeeoon biqiltuu kamiiin beekama?",
      },
      options: [
        { en: "Coffee trees", am: "የቡና ዛፎች", om: "Muka bunaa" },
        { en: "A city wall", am: "የከተማ ቅጥር", om: "Dallaa magaalaa" },
        { en: "Gelada monkeys", am: "የገላዳ ዝንጀሮ", om: "Jaldeessa gelaadaa" },
      ],
      answer: 0,
    },
  },
  {
    id: "awash",
    kind: "cultural",
    image: "./heritage/awash.jpg",
    credit: "Bjørg Sandkjær, CC BY 2.5, Wikimedia Commons",
    placeId: "afar",
    spot: { en: "Awash Valley", am: "የአዋሽ ሸለቆ", om: "Sulula Awaash" },
    leader: { en: "Fossils of early people", am: "የጥንት ሰዎች ቅሪት", om: "Lafee namoota durii" },
    clue: {
      en: "A river valley where very old bones were found.",
      am: "በጣም ያረጁ አጥንቶች የተገኙበት የወንዝ ሸለቆ።",
      om: "Sulula laga lafeen baay'ee durii itti argame.",
    },
    quiz: {
      q: {
        en: "What was found in the Awash valley?",
        am: "በአዋሽ ሸለቆ ምን ተገኘ?",
        om: "Sulula Awaash keessaa maal argame?",
      },
      options: [
        { en: "Very old bones", am: "በጣም ያረጁ አጥንቶች", om: "Lafee baay'ee durii" },
        { en: "A castle", am: "ግንብ", om: "Masaraa" },
        { en: "A city wall", am: "የከተማ ቅጥር", om: "Dallaa magaalaa" },
      ],
      answer: 0,
    },
  },
  {
    id: "omo",
    kind: "cultural",
    image: "./heritage/omo.jpg",
    credit: "Jens Klinzing, CC BY-SA 3.0, Wikimedia Commons",
    placeId: "south",
    spot: { en: "Omo Valley", am: "የኦሞ ሸለቆ", om: "Sulula Omoo" },
    leader: { en: "Fossils of early people", am: "የጥንት ሰዎች ቅሪት", om: "Lafee namoota durii" },
    clue: {
      en: "A southern valley of very old human fossils.",
      am: "የጥንት ሰዎች ቅሪት ያለበት የደቡብ ሸለቆ።",
      om: "Sulula kibbaa lafee namaa durii qabu.",
    },
    quiz: {
      q: {
        en: "Where is the Omo valley?",
        am: "የኦሞ ሸለቆ የት ነው?",
        om: "Sululli Omoo eessa jira?",
      },
      options: [
        { en: "In the south", am: "በደቡብ", om: "Kibbaatti" },
        { en: "In Tigray", am: "በትግራይ", om: "Tigraay keessa" },
        { en: "Inside Harar's wall", am: "በሐረር ቅጥር ውስጥ", om: "Dallaa Harar keessa" },
      ],
      answer: 0,
    },
  },
  {
    id: "melka",
    kind: "cultural",
    image: "./heritage/melka.jpg",
    credit: "Didier Descouens, CC BY-SA 4.0, Wikimedia Commons",
    placeId: "oromia",
    spot: { en: "Melka Kunture", am: "መልካ ቁንጥሬ", om: "Melkaa Kunturee" },
    leader: { en: "Ancient stone tools", am: "ጥንታዊ የድንጋይ መሣሪያ", om: "Meeshaa dhagaa durii" },
    clue: {
      en: "Stone tools from people who lived long ago.",
      am: "ከብዙ ዘመን በፊት የኖሩ ሰዎች የድንጋይ መሣሪያ።",
      om: "Meeshaa dhagaa namoota yeroo dheeraa dura jiraatanii.",
    },
    quiz: {
      q: {
        en: "What did people leave at Melka Kunture?",
        am: "ሰዎች በመልካ ቁንጥሬ ምን ተዉ?",
        om: "Namoonni Melkaa Kunturee maal dhiisan?",
      },
      options: [
        { en: "A castle", am: "ግንብ", om: "Masaraa" },
        { en: "Stone tools", am: "የድንጋይ መሣሪያ", om: "Meeshaa dhagaa" },
        { en: "A city wall", am: "የከተማ ቅጥር", om: "Dallaa magaalaa" },
      ],
      answer: 1,
    },
  },
  {
    id: "simien",
    kind: "natural",
    image: "./heritage/simien.jpg",
    credit: "Hulivili, CC BY 2.0, Wikimedia Commons",
    placeId: "amhara",
    spot: { en: "Simien Mountains", am: "የስመን ተራሮች", om: "Gaara Simien" },
    leader: { en: "Gelada monkeys and the Walia ibex", am: "የገላዳ ዝንጀሮ እና የዋልያ ፍየል", om: "Jaldeessa gelaadaa fi re'ee Waaliyaa" },
    clue: {
      en: "High cliffs where gelada monkeys live.",
      am: "የገላዳ ዝንጀሮ የሚኖርበት ከፍተኛ ገደል።",
      om: "Gaara olka'aa jaldeessi gelaadaa itti jiraatu.",
    },
    quiz: {
      q: {
        en: "Which animal lives on the Simien cliffs?",
        am: "በስመን ገደል የሚኖረው የትኛው እንስሳ ነው?",
        om: "Bineensi kam gaara Simien irratti jiraata?",
      },
      options: [
        { en: "Gelada monkeys", am: "የገላዳ ዝንጀሮ", om: "Jaldeessa gelaadaa" },
        { en: "The Ethiopian wolf", am: "የኢትዮጵያ ተኩላ", om: "Yeeyyii Itoophiyaa" },
        { en: "A city wall", am: "የከተማ ቅጥር", om: "Dallaa magaalaa" },
      ],
      answer: 0,
    },
  },
  {
    id: "bale",
    kind: "natural",
    image: "./heritage/bale.jpg",
    credit: "Charles J. Sharp, CC BY-SA 4.0, Wikimedia Commons",
    placeId: "oromia",
    spot: { en: "Bale Mountains", am: "የባሌ ተራሮች", om: "Gaara Baalee" },
    leader: { en: "The Ethiopian wolf", am: "የኢትዮጵያ ተኩላ", om: "Yeeyyii Itoophiyaa" },
    clue: {
      en: "High mountains where the Ethiopian wolf lives.",
      am: "የኢትዮጵያ ተኩላ የሚኖርበት ከፍተኛ ተራራ።",
      om: "Gaara olka'aa yeeyyii Itoophiyaa itti jiraatu.",
    },
    quiz: {
      q: {
        en: "Which animal lives in the Bale Mountains?",
        am: "በባሌ ተራሮች የሚኖረው የትኛው እንስሳ ነው?",
        om: "Bineensi kam Gaara Baalee keessa jiraata?",
      },
      options: [
        { en: "Gelada monkeys", am: "የገላዳ ዝንጀሮ", om: "Jaldeessa gelaadaa" },
        { en: "The Ethiopian wolf", am: "የኢትዮጵያ ተኩላ", om: "Yeeyyii Itoophiyaa" },
        { en: "A castle guard", am: "የግንብ ጠባቂ", om: "Eegdota masaraa" },
      ],
      answer: 1,
    },
  },
];

export function placeById(id) {
  return PLACES.find(p => p.id === id) || null;
}

export function heritageByPlace(placeId) {
  return HERITAGE.filter(site => site.placeId === placeId);
}

export function states() {
  return PLACES.filter(p => p.kind === "state");
}

export function cities() {
  return PLACES.filter(p => p.kind === "city");
}

export function shuffle(list) {
  const next = list.slice();
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

/** Scramble a place name so it is not already solved. */
export function scrambleWord(word) {
  const letters = word.split("");
  if (letters.length < 2) return letters;
  let next = letters.slice();
  for (let n = 0; n < 8 && next.join("") === word; n++) {
    next = shuffle(letters);
  }
  return next;
}

/** Full URL of a bundled file. The package is served from a sub-folder, and a
 *  relative url() inside a CSS variable would resolve against the stylesheet. */
export function assetUrl(path) {
  return typeof document === "undefined" ? path : new URL(path, document.baseURI).href;
}
