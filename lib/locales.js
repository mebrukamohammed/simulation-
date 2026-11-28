// lib/locales.js
const ORDER = ["en", "am", "om"];

const ENGINE_LOCALE = {
  burn: {
    en: {
      label: "Burn",
      why: "New stuff was made: ash and smoke. It can’t turn back.",
      clue: "Can ash turn back into the original?",
      svgHint: "Any flat shape: paper, cloth, a leaf, wood.",
      toolLabel: "Fire"
    },
    am: {
      label: "ማቃጠል",
      why: "አዲስ ነገር ተፈጥሯል፡ አመድ እና ጭስ። ወደ ቀድሞው መመለስ አይችልም።",
      clue: "አመድ ወደ መጀመሪያው ነገር መመለስ ይችላል?",
      svgHint: "ማንኛውም ጠፍጣፋ ቅርጽ፡ ወረቀት፣ ጨርቅ፣ ቅጠል፣ እንጨት።",
      toolLabel: "እሳት"
    },
    om: {
      label: "Gubuu",
      why: "Wanti haaraan uumameera: daaraa fi aara. Gara duraatti deebi'uu hin danda'u.",
      clue: "Daaraan gara waan jalqabaatti deebi'uu danda'aa?",
      svgHint: "Boca diriiraa kamiyyuu: waraqaa, uffata, baala, mukaa.",
      toolLabel: "Ibidda"
    }
  },
  melt: {
    en: {
      label: "Melt",
      why: "It only changed shape from solid to liquid—it’s still the same material.",
      clue: "If you cool it back down, does it become the same thing again?",
      svgHint: "Ice, wax, chocolate, butter.",
      toolLabel: "Heat"
    },
    am: {
      label: "መቅለጥ",
      why: "ከጠጣር ወደ ፈሳሽ ቅርጹን ብቻ ነው የቀየረው፤ አሁንም ያው ንጥረ ነገር ነው።",
      clue: "ቢቀዘቅዝ ወደ ቀድሞ ሁኔታው ይመለሳል?",
      svgHint: "በረዶ፣ ሰም፣ ቸኮሌት፣ ቅቤ።",
      toolLabel: "ሙቀት"
    },
    om: {
      label: "Baquu",
      why: "Cabbii irraa gara dhangala'aatti bifa qofa jijjiire—waanuma tokkodha.",
      clue: "Yoo qabbanaa'e gara duraatti deebi'aa?",
      svgHint: "Cabbiilee, gagaa, chokoleetii, dhadhaa.",
      toolLabel: "Ho'a"
    }
  },
  evaporate: {
    en: {
      label: "Evaporate",
      why: "Liquid turned into gas, but it’s still the same substance.",
      clue: "Did a new substance form, or did it just change state?",
      svgHint: "Water droplets or puddles.",
      toolLabel: "Heat"
    },
    am: {
      label: "መትነን",
      why: "ፈሳሽ ወደ ጋዝ ተቀየረ እንጂ አሁንም ያው ንጥረ ነገር ነው።",
      clue: "አዲስ ንጥረ ነገር ተፈጠረ ወይስ ሁኔታውን ብቻ ቀየረ?",
      svgHint: "የውሃ ጠብታዎች ወይም ኩሬ።",
      toolLabel: "ሙቀት"
    },
    om: {
      label: "Hurka ta'uu",
      why: "Dhangala'aan gara gaaziitti jijjiirame malee wantuma tokkodha.",
      clue: "Wanti haaraan uumame moo haala qofa jijjiire?",
      svgHint: "Copha bishaanii ykn bishaan kuufame.",
      toolLabel: "Ho'a"
    }
  },
  rust: {
    en: {
      label: "Rust",
      why: "Metal reacted to make rust—a new substance that won’t easily turn back.",
      clue: "Is rust the same shiny metal as before?",
      svgHint: "Iron key, nail, gate, or plate.",
      toolLabel: "Water"
    },
    am: {
      label: "ዝገት",
      why: "ብረት ምላሽ ሰጥቶ ዝገት ፈጠረ፤ በቀላሉ ወደ ቀድሞው አይመለስም።",
      clue: "ዝገት እንደ ቀድሞው የሚያብረቀርቅ ብረት ነው?",
      svgHint: "የብረት ቁልፍ፣ ሚስማር፣ በር ወይም ሰሃን።",
      toolLabel: "ውሃ"
    },
    om: {
      label: "Dhangala'uu / Dangaa'uu (Rust)",
      why: "Sibilli wal-nyaatee wanta haaraa uume—salphaatti gara duraatti hin deebi'u.",
      clue: "Dangaan sibila calaqqisaa duraanii wajjin tokkodha?",
      svgHint: "Furtuu sibiilaa, mismara, balbala ykn saanii.",
      toolLabel: "Bishaan"
    }
  }
};

let globalLang = "en";

export function withLocale(engine) {
  const table = ENGINE_LOCALE[engine.id];
  if (!table) return engine;

  const base = {
    label: engine.label,
    why: engine.why,
    clue: engine.clue,
    svgHint: engine.svgHint,
    toolLabel: engine.tool?.label
  };

  function applyTo(target, code) {
    const next = table[code] ? code : "en";
    const entry = table[next] || base;
    target.lang = next;
    target.label = entry.label ?? base.label;
    target.why = entry.why ?? base.why;
    target.clue = entry.clue ?? base.clue;
    target.svgHint = entry.svgHint ?? base.svgHint;
    if (target.tool && (entry.toolLabel ?? base.toolLabel) !== undefined) {
      target.tool.label = entry.toolLabel ?? base.toolLabel;
    }
    return next;
  }

  engine.lang = globalLang;
  engine.langs = ORDER;
  engine.setLang = code => {
    globalLang = table[code] ? code : "en";
    return applyTo(engine, globalLang);
  };
  engine.cycleLang = () => {
    const next = ORDER[(ORDER.indexOf(globalLang) + 1) % ORDER.length];
    return engine.setLang(next);
  };

  const origCreate = engine.create?.bind(engine);
  if (origCreate) {
    engine.create = args => {
      applyTo(engine, globalLang);
      const inst = origCreate(args);
      if (inst && typeof inst === "object") {
        let localLang = globalLang;
        inst.setLang = code => {
          localLang = engine.setLang(code);
          return localLang;
        };
        inst.cycleLang = () => {
          localLang = engine.cycleLang();
          return localLang;
        };
      }
      return inst;
    };
  }

  applyTo(engine, globalLang);
  return engine;
}
export function objectName(obj, lang = "en") {
  if (!obj) return "";
  if (lang && lang !== "en") {
    const tr = obj.translations?.[lang];
    if (typeof tr === "string" && tr.trim()) return tr.trim();
  }
  return obj.name || "";
}