import { ELEMENTS, ELEMENT_FACTS, MAX_Z, MAX_NEUTRONS, MAX_ELECTRONS } from "./elements.js";

const ATOMIC_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
/** Whole-number masses kids can build: protons + neutrons, within the tray limits. */
const ATOMIC_MASSES = [1, 4, 7, 12, 14, 16, 20];
/** Ions kids can build with the first 10 elements. Charge sign sits on the symbol, like F⁻. */
const IONS = [
  { id: "ion-H+", z: 1, charge: 1 },
  { id: "ion-Li+", z: 3, charge: 1 },
  { id: "ion-Be2+", z: 4, charge: 2 },
  { id: "ion-N3-", z: 7, charge: -3 },
  { id: "ion-O2-", z: 8, charge: -2 },
  { id: "ion-F-", z: 9, charge: -1 },
];

/** Chemistry style: F⁻, O²⁻, Li⁺, Be²⁺. */
export function ionSuperscript(charge) {
  if (!charge) return "";
  const sign = charge > 0 ? "+" : "−";
  const mag = Math.abs(charge);
  return mag === 1 ? sign : `${mag}${sign}`;
}

export function ionLabel(symbol, charge) {
  return `${symbol}${ionSuperscript(charge)}`;
}

function shuffle(list, random) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function sample(list, count, random) {
  return shuffle(list, random).slice(0, count);
}

/** Three of each: atomic number, atomic mass, and an ion such as F⁻. `avoidId` is not dealt first. */
export function challengeDeck(avoidId, random = Math.random) {
  const numbers = sample(ATOMIC_NUMBERS, 3, random).map(n => ({
    id: `z-${n}`,
    kind: "atomicNumber",
    atomicNumber: n,
  }));
  const masses = sample(ATOMIC_MASSES, 3, random).map(n => ({
    id: `m-${n}`,
    kind: "atomicMass",
    atomicMass: n,
  }));
  const ions = sample(IONS, 3, random).map(ion => ({
    id: ion.id,
    kind: "ion",
    atomicNumber: ion.z,
    charge: ion.charge,
    symbol: ELEMENTS[ion.z].symbol,
    atomicMass: ELEMENT_FACTS[ion.z].mass,
  }));
  const deck = shuffle([...numbers, ...masses, ...ions], random);
  if (avoidId && deck.length > 1 && deck[0].id === avoidId) {
    const swap = deck.findIndex((item, i) => i > 0 && item.id !== avoidId);
    if (swap > 0) [deck[0], deck[swap]] = [deck[swap], deck[0]];
  }
  return deck;
}

export function createAtomState() {
  return { protons: 0, neutrons: 0, electrons: 0 };
}

export function resetAtom(state) {
  state.protons = 0;
  state.neutrons = 0;
  state.electrons = 0;
  return state;
}

export function addParticle(state, kind) {
  if (kind === "proton" && state.protons < MAX_Z) state.protons += 1;
  else if (kind === "neutron" && state.neutrons < MAX_NEUTRONS) state.neutrons += 1;
  else if (kind === "electron" && state.electrons < MAX_ELECTRONS) state.electrons += 1;
  return state;
}

export function removeParticle(state, kind) {
  if (kind === "proton" && state.protons > 0) state.protons -= 1;
  else if (kind === "neutron" && state.neutrons > 0) state.neutrons -= 1;
  else if (kind === "electron" && state.electrons > 0) state.electrons -= 1;
  return state;
}

/** Kids rule: equal p and n (and at least one proton) counts as stable. */
export function isStable(state) {
  return state.protons >= 1 && state.protons === state.neutrons;
}

export function readout(state, lang = "en") {
  const empty = state.protons < 1;
  const el = empty ? null : ELEMENTS[state.protons] || null;
  const charge = state.protons - state.electrons;
  const name =
    el?.name?.[lang] ||
    el?.name?.en ||
    (empty ? "" : lang === "am" ? "ያልታወቀ" : lang === "om" ? "Hin beekamne" : "Unknown");

  return {
    empty,
    symbol: el?.symbol || "?",
    name,
    charge,
    ion: el ? ionLabel(el.symbol, charge) : "",
    sup: ionSuperscript(charge),
    mass: state.protons + state.neutrons,
    stable: empty ? false : isStable(state),
    protons: state.protons,
    neutrons: state.neutrons,
    electrons: state.electrons,
  };
}

/** A challenge checks only the idea it asks about. An empty nucleus never counts. */
export function matchesTarget(state, target) {
  if (!target || state.protons < 1) return false;
  if (target.kind === "atomicNumber") return state.protons === target.atomicNumber;
  if (target.kind === "atomicMass") return state.protons + state.neutrons === target.atomicMass;
  if (target.kind === "charge") return state.protons - state.electrons === target.charge;
  if (target.kind === "ion") {
    const massOk = !target.atomicMass || state.protons + state.neutrons === target.atomicMass;
    return state.protons === target.atomicNumber && state.protons - state.electrons === target.charge && massOk;
  }
  return false;
}

export function shellSlots(electrons) {
  const inner = Math.min(2, electrons);
  const outer = Math.max(0, electrons - 2);
  return { inner, outer };
}
