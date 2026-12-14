// First 10 elements — enough for grades 3–6 Build-an-Atom play.
export const ELEMENTS = {
  1: {
    z: 1,
    symbol: "H",
    name: { en: "Hydrogen", am: "ሃይድሮጂን", om: "Haayidiroojinii" },
  },
  2: {
    z: 2,
    symbol: "He",
    name: { en: "Helium", am: "ሂሊየም", om: "Heeliyeemii" },
  },
  3: {
    z: 3,
    symbol: "Li",
    name: { en: "Lithium", am: "ሊቲየም", om: "Liitiyeemii" },
  },
  4: {
    z: 4,
    symbol: "Be",
    name: { en: "Beryllium", am: "ቤሪሊየም", om: "Beeriiliyeemii" },
  },
  5: {
    z: 5,
    symbol: "B",
    name: { en: "Boron", am: "ቦሮን", om: "Booroonii" },
  },
  6: {
    z: 6,
    symbol: "C",
    name: { en: "Carbon", am: "ካርቦን", om: "Kaarboonii" },
  },
  7: {
    z: 7,
    symbol: "N",
    name: { en: "Nitrogen", am: "ናይትሮጂን", om: "Naayitroojinii" },
  },
  8: {
    z: 8,
    symbol: "O",
    name: { en: "Oxygen", am: "ኦክሲጂን", om: "Oksijiinii" },
  },
  9: {
    z: 9,
    symbol: "F",
    name: { en: "Fluorine", am: "ፍሎራይን", om: "Filooriinii" },
  },
  10: {
    z: 10,
    symbol: "Ne",
    name: { en: "Neon", am: "ኒዮን", om: "Neeyoonii" },
  },
};

export const MAX_Z = 10;
export const MAX_NEUTRONS = 12;
export const MAX_ELECTRONS = 10;

/** Periodic-table facts for the first 10 elements. `mass` is the common isotope's mass number. */
export const ELEMENT_FACTS = {
  1: { group: 1, period: 1, mass: 1, type: "nonmetal" },
  2: { group: 18, period: 1, mass: 4, type: "nonmetal" },
  3: { group: 1, period: 2, mass: 7, type: "metal" },
  4: { group: 2, period: 2, mass: 9, type: "metal" },
  5: { group: 13, period: 2, mass: 11, type: "metalloid" },
  6: { group: 14, period: 2, mass: 12, type: "nonmetal" },
  7: { group: 15, period: 2, mass: 14, type: "nonmetal" },
  8: { group: 16, period: 2, mass: 16, type: "nonmetal" },
  9: { group: 17, period: 2, mass: 19, type: "nonmetal" },
  10: { group: 18, period: 2, mass: 20, type: "nonmetal" },
};
