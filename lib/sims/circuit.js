/** Kid circuit: wires, a switch, and bulbs. Charges flow only in a closed loop. */

export const PORTS = {
  plus: { x: 100, y: 120, pole: "+" },
  minus: { x: 100, y: 250, pole: "−" },
  switchA: { x: 270, y: 120 },
  switchB: { x: 270, y: 250 },
  bulbA: { x: 440, y: 120 },
  bulbB: { x: 440, y: 250 },
  bulb2A: { x: 590, y: 120 },
  bulb2B: { x: 590, y: 250 },
};

/** A sagging cable between two dots, so wires go around the parts. */
export function wirePath(a, b) {
  if (a.y === b.y) {
    const lift = (a.y < 180 ? -1 : 1) * Math.min(70, Math.abs(b.x - a.x) * 0.25);
    return `M ${a.x} ${a.y} C ${a.x} ${a.y + lift} ${b.x} ${b.y + lift} ${b.x} ${b.y}`;
  }
  if (a.x === b.x) return `M ${a.x} ${a.y} C ${a.x - 90} ${a.y} ${b.x - 90} ${b.y} ${b.x} ${b.y}`;
  const mid = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
}

/**
 * "Show me how": the hand moves to `to`; `arm` and `wires` are what earlier taps made.
 * `step` picks the caption.
 */
export const DEMO_FRAMES = [
  { to: PORTS.plus, arm: null, wires: [], step: 0 },
  { to: PORTS.bulbA, arm: "plus", wires: [], step: 1 },
  { to: PORTS.bulbB, arm: null, wires: ["bulbA|plus"], step: 2 },
  { to: PORTS.minus, arm: "bulbB", wires: ["bulbA|plus"], step: 2 },
  { to: { x: 340, y: 300 }, arm: null, wires: ["bulbA|plus", "bulbB|minus"], step: 3 },
];

export function wireKey(a, b) {
  return [a, b].sort().join("|");
}

export function addWire(wires, a, b) {
  if (!a || !b || a === b) return wires;
  const key = wireKey(a, b);
  if (wires.includes(key)) return wires;
  return [...wires, key];
}

export function removeWire(wires, key) {
  return wires.filter(w => w !== key);
}

function link(adj, a, b) {
  if (!adj[a]) adj[a] = [];
  if (!adj[b]) adj[b] = [];
  adj[a].push(b);
  adj[b].push(a);
}

function graph(wires, switchOn, loads) {
  const adj = {};
  for (const key of wires) {
    const [a, b] = key.split("|");
    link(adj, a, b);
  }
  if (switchOn) link(adj, "switchA", "switchB");
  if (loads.bulb1) link(adj, "bulbA", "bulbB");
  if (loads.bulb2) link(adj, "bulb2A", "bulb2B");
  return adj;
}

function reachable(adj, start) {
  const seen = new Set([start]);
  const q = [start];
  while (q.length) {
    const n = q.pop();
    for (const next of adj[n] || []) {
      if (!seen.has(next)) {
        seen.add(next);
        q.push(next);
      }
    }
  }
  return seen;
}

function opposite(adj, a, b) {
  const plus = reachable(adj, "plus");
  const minus = reachable(adj, "minus");
  return (plus.has(a) && minus.has(b)) || (plus.has(b) && minus.has(a));
}

export function circuitStatus(wires, switchOn) {
  const bare = graph(wires, switchOn, {});
  const bypass = reachable(bare, "plus").has("minus");
  const lit1 = !bypass && opposite(graph(wires, switchOn, { bulb2: true }), "bulbA", "bulbB");
  const lit2 = !bypass && opposite(graph(wires, switchOn, { bulb1: true }), "bulb2A", "bulb2B");
  return { lit1, lit2, bypass, flowing: lit1 || lit2 || bypass };
}

const goalText = {
  lit: {
    en: "Connect the battery so charges flow and the bulb lights.",
    am: "ባትሪውን አገናኝ፤ ኃይል ይፍስና አምፖሉ ይብራ።",
    om: "Baatirii walqabsi — chaarjiin yaa'ee ibsaan ibsu.",
  },
  both: {
    en: "Light both bulbs in one loop.",
    am: "ሁለቱም አምፖሎች በአንድ ዙር ይብሩ።",
    om: "Ibsaa lamaachuu marsaa tokkotti ibsi.",
  },
  off: {
    en: "The bulb is on. Open the switch so it goes dark.",
    am: "አምፖሉ በርቷል። ማብሪያውን ጠፍቶ እንዲጠፋ አድርግ።",
    om: "Ibsaan ibsa. Jalaa bani — haa dhaamu.",
  },
  switched: {
    en: "Build a loop through the switch, then turn the switch on.",
    am: "በማብሪያው በኩል ዙር ሥራ፣ ከዚያ ማብሪያውን ክፈት።",
    om: "Marsaa jalaa keessa ijaari, sana booda jalaa bani.",
  },
  unskip: {
    en: "Charges are skipping the bulb. Take away the extra wire.",
    am: "ኃይሉ አምፖሉን እየዘለለ ነው። ተጨማሪውን ሽቦ አውጣ።",
    om: "Chaarjiin ibsaa irra darbata. Sarmaa dabalataa baasi.",
  },
};

export const CHALLENGES = [
  {
    id: "light",
    goal: "lit",
    showSwitch: false,
    showBulb2: false,
    switchOn: true,
    wires: [],
    prompt: goalText.lit,
  },
  {
    id: "finish",
    goal: "lit",
    showSwitch: false,
    showBulb2: false,
    switchOn: true,
    wires: ["bulbB|plus"],
    prompt: {
      en: "One wire is already there. Finish the loop.",
      am: "አንድ ሽቦ አለ። ዙሩን ጨርስ።",
      om: "Sarmaan tokko jira. Marsaa xumuri.",
    },
  },
  {
    id: "switch-on",
    goal: "lit",
    showSwitch: true,
    showBulb2: false,
    switchOn: false,
    wires: ["plus|switchA", "bulbA|switchB", "bulbB|minus"],
    prompt: {
      en: "The wires are ready. Turn the switch on.",
      am: "ሽቦዎቹ ዝግጁ ናቸው። ማብሪያውን ክፈት።",
      om: "Sarmaan qophaa'eera. Jalaa bani.",
    },
  },
  {
    id: "through-switch",
    goal: "switched",
    showSwitch: true,
    showBulb2: false,
    switchOn: false,
    wires: [],
    prompt: goalText.switched,
  },
  {
    id: "switch-off",
    goal: "off",
    showSwitch: true,
    showBulb2: false,
    switchOn: true,
    wires: ["plus|switchA", "bulbA|switchB", "bulbB|minus"],
    prompt: goalText.off,
  },
  {
    id: "series",
    goal: "both",
    showSwitch: false,
    showBulb2: true,
    switchOn: true,
    wires: [],
    prompt: goalText.both,
  },
  {
    id: "series-switch",
    goal: "both",
    showSwitch: true,
    showBulb2: true,
    switchOn: false,
    wires: [],
    prompt: {
      en: "Put both bulbs and the switch in one loop, then switch on.",
      am: "ሁለቱን አምፖሎችና ማብሪያውን በአንድ ዙር አስቀምጥ፣ ከዚያ ክፈት።",
      om: "Ibsaa lamaa fi jalaa marsaa tokkotti kaa'i, sana booda bani.",
    },
  },
  {
    id: "unskip",
    goal: "lit",
    showSwitch: false,
    showBulb2: false,
    switchOn: true,
    wires: ["minus|plus", "bulbA|plus", "bulbB|minus"],
    prompt: goalText.unskip,
  },
  {
    id: "second-bulb",
    goal: "both",
    showSwitch: false,
    showBulb2: true,
    switchOn: true,
    wires: ["bulbA|plus", "bulbB|minus"],
    prompt: {
      en: "One bulb is lit. Add the second bulb into the loop.",
      am: "አንዱ አምፖል በርቷል። ሁለተኛውን ወደ ዙሩ ጨምር።",
      om: "Ibsaan tokko ibsa. Ibsaa lammaffaa marsaatti dabali.",
    },
  },
  {
    id: "long-way",
    goal: "all",
    showSwitch: true,
    showBulb2: true,
    switchOn: true,
    wires: [],
    prompt: {
      en: "Use every part: switch, both bulbs, and the battery.",
      am: "ሁሉንም ተጠቀም፡ ማብሪያ፣ ሁለት አምፖሎች፣ እና ባትሪ።",
      om: "Hunda fayyadami: jalaa, ibsaa lama, fi baatirii.",
    },
  },
];

/** True when the challenge's goal is satisfied. */
export function challengeSolved(challenge, wires, switchOn) {
  const status = circuitStatus(wires, switchOn);
  if (challenge.goal === "lit") return status.lit1 && !status.bypass;
  if (challenge.goal === "both") return status.lit1 && status.lit2 && !status.bypass;
  if (challenge.goal === "off") return !status.flowing && !switchOn;
  if (challenge.goal === "switched" || challenge.goal === "all") {
    if (!switchOn || !status.lit1 || status.bypass) return false;
    if (challenge.goal === "all" && !status.lit2) return false;
    const opened = circuitStatus(wires, false);
    return !opened.lit1;
  }
  return false;
}
