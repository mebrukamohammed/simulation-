"use client";
import { useEffect, useMemo, useState } from "react";
import TopBar from "../TopBar";
import { GlobeIcon, ResetIcon } from "../icons";
import { useLang, LANG_CODE } from "../../lib/useLang";
import { kokebGameSdk } from "../../lib/kokebGameSdk";
import { celebrate } from "../../lib/celebrate";
import {
  CHALLENGES,
  DEMO_FRAMES,
  PORTS,
  addWire,
  challengeSolved,
  circuitStatus,
  removeWire,
  wirePath,
} from "../../lib/sims/circuit.js";
import "./circuit.css";

const TEXT = {
  en: {
    title: "Wires & Charges",
    lang: "Language",
    reset: "Start over",
    explore: "Explore",
    challenge: "Challenge",
    help: "Tap two dots to connect a wire. Tap a wire to remove it.",
    explorePrompt: "Close the loop from + to − through the bulb. Watch the charges move.",
    next: "Next challenge",
    done: "You finished every circuit!",
    again: "Play again",
    on: "The bulb is lit. Charges are flowing.",
    skip: "Charges skip the bulb. That extra wire is a shortcut.",
    off: "No closed loop yet.",
    dark: "The switch is open. Charges stop.",
    of: "of",
    demo: "Show me how",
    skipDemo: "Skip",
    demoSteps: ["Tap one dot.", "Now tap another dot. A wire appears!", "Join the other side the same way.", "The loop is closed, so the bulb lights!"],
  },
  am: {
    title: "ሽቦ እና ኃይል",
    lang: "ቋንቋ",
    reset: "እንደገና ጀምር",
    explore: "አስስ",
    challenge: "ፈተና",
    help: "ሽቦ ለማገናኘት ሁለት ነጥቦችን ነካ። ሽቦ ለማስወገድ ሽቦውን ነካ።",
    explorePrompt: "ከ + ወደ − አምፖሉን አልፎ ዙሩን ዝጋ። ኃይሉ ሲንቀሳቀስ ተመልከት።",
    next: "ቀጣይ ፈተና",
    done: "ሁሉንም ዑደቶች ጨርሰሃል!",
    again: "እንደገና ይጫወቱ",
    on: "አምፖሉ በርቷል። ኃይል እየፈሰሰ ነው።",
    skip: "ኃይሉ አምፖሉን ዘሏል። ተጨማሪው ሽቦ አቋራጭ ነው።",
    off: "ገና የተዘጋ ዙር የለም።",
    dark: "ማብሪያው ጠፍቷል። ኃይሉ ቆሟል።",
    of: "ከ",
    demo: "እንዴት እንደሆነ አሳየኝ",
    skipDemo: "ዝለል",
    demoSteps: ["አንድ ነጥብ ንካ።", "አሁን ሌላ ነጥብ ንካ። ሽቦ ይታያል!", "ሌላኛውንም ጎን እንዲሁ አገናኝ።", "ዙሩ ተዘግቷል፣ ስለዚህ አምፖሉ በራ!"],
  },
  om: {
    title: "Sarmaa fi Chaarjii",
    lang: "Afaan",
    reset: "Irra deebi'i jalqabi",
    explore: "Qoradhu",
    challenge: "Qormaata",
    help: "Sarmaa walqabsiisuuf tuqaa lama tuqi. Sarmaa haquuf sarmaa tuqi.",
    explorePrompt: "Marsaa + irraa gara − ibsaa keessa cufi. Chaarjiin socho'u ilaali.",
    next: "Qormaata itti aanu",
    done: "Marsaa hunda xumurte!",
    again: "Irra deebi'ii taphadhu",
    on: "Ibsaan ibsa. Chaarjiin yaa'a.",
    skip: "Chaarjiin ibsaa irra darbata. Sarmaan dabalataan karaa gabaabaa.",
    off: "Marsaan cufame ammallee hin jiru.",
    dark: "Jalaan cufameera. Chaarjiin dhaabbate.",
    of: "keessaa",
    demo: "Akkamitti akka ta'e na agarsiisi",
    skipDemo: "Irra darbi",
    demoSteps: ["Tuqaa tokko tuqi.", "Amma tuqaa biraa tuqi. Sarmaan ni mul'ata!", "Gama kaaniis akkasuma walqabsiisi.", "Marsaan cufameera, kanaaf ibsaan ibse!"],
  },
};

function bag(map, lang) {
  return map?.[lang] || map?.en || "";
}

function Bulb({ x, on }) {
  return (
    <g className={on ? "bulb on" : "bulb"}>
      <path className="wire-lead" d={`M${x} 120 V140 M${x} 224 V250`} />
      {on && (
        <g className="bulb-rays">
          {[-150, -120, -90, -60, -30, 0, 180].map(deg => (
            <line key={deg} x1={x + 48} y1="172" x2={x + 62} y2="172" transform={`rotate(${deg} ${x} 172)`} />
          ))}
        </g>
      )}
      <path className="bulb-glass" d={`M${x - 16} 202 C${x - 18} 190 ${x - 38} 184 ${x - 38} 170 a38 38 0 1 1 76 0 C${x + 38} 184 ${x + 18} 190 ${x + 16} 202 Z`} />
      <path className="bulb-shine" d={`M${x - 26} 164 a26 26 0 0 1 18 -20`} />
      <path className="bulb-filament" d={`M${x - 9} 202 L${x - 14} 184 l7 6 7 -8 7 8 7 -6 L${x + 9} 202`} />
      {on ? (
        <path className="bulb-face" d={`M${x - 15} 164 q5 -8 10 0 M${x + 5} 164 q5 -8 10 0 M${x - 8} 172 q8 9 16 0`} />
      ) : (
        <path className="bulb-face" d={`M${x - 15} 163 q5 4 10 0 M${x + 5} 163 q5 4 10 0 M${x - 5} 174 h10`} />
      )}
      <rect className="bulb-base" x={x - 17} y="202" width="34" height="18" rx="4" />
      <path className="bulb-thread" d={`M${x - 17} 208 h34 M${x - 17} 214 h34`} />
      <rect x={x - 8} y="220" width="16" height="6" rx="3" fill="#475569" />
    </g>
  );
}

function Battery() {
  return (
    <g>
      <path className="wire-lead" d="M100 120 V142 M100 232 V250" />
      <rect x="86" y="138" width="28" height="12" rx="4" fill="#cbd5e1" />
      <rect x="66" y="146" width="68" height="90" rx="14" fill="#1e293b" stroke="#fff" strokeWidth="3" />
      <path d="M68 180 V160 a12 12 0 0 1 12 -12 h40 a12 12 0 0 1 12 12 V180 Z" fill="#f59e0b" />
      <text x="100" y="173" className="battery-mark">+</text>
      <text x="100" y="222" className="battery-mark">−</text>
      <path d="M104 186 l-14 18 h9 l-3 14 14 -19 h-9 Z" fill="#ffd23f" />
    </g>
  );
}

function Switch({ on, onToggle }) {
  return (
    <g className="wire-switch" onClick={onToggle}>
      <rect x="232" y="142" width="76" height="86" rx="14" fill="#e2e8f0" />
      <path className="wire-lead" d="M270 120 V158 M270 212 V250" />
      <line x1="270" y1="212" x2={on ? 270 : 300} y2={on ? 160 : 176} stroke={on ? "#16a34a" : "#dc2626"} strokeWidth="10" strokeLinecap="round" />
      <circle cx="270" cy="160" r="7" fill="#475569" />
      <circle cx="270" cy="212" r="9" fill="#475569" />
      <text x="248" y="192" className="switch-mark" fill={on ? "#15803d" : "#b91c1c"}>{on ? "ON" : "OFF"}</text>
    </g>
  );
}

export default function Circuit({ onHome }) {
  const [lang, , cycleLang] = useLang();
  const t = TEXT[lang] || TEXT.en;
  const [mode, setMode] = useState("explore");
  const [index, setIndex] = useState(0);
  const [wires, setWires] = useState([]);
  const [switchOn, setSwitchOn] = useState(true);
  const [arm, setArm] = useState(null);
  const [won, setWon] = useState(false);
  const [finished, setFinished] = useState(false);
  const [demo, setDemo] = useState(null);

  const challenge = CHALLENGES[index];
  const showSwitch = mode === "explore" || challenge.showSwitch;
  const showBulb2 = mode === "explore" || challenge.showBulb2;
  const status = useMemo(() => circuitStatus(wires, showSwitch ? switchOn : true), [wires, switchOn, showSwitch]);

  // The demo draws its own practice circuit and leaves the player's wires alone.
  const frame = demo === null ? null : DEMO_FRAMES[demo];
  const view = frame
    ? { wires: frame.wires, arm: frame.arm, status: circuitStatus(frame.wires, true), switched: false, second: false }
    : { wires, arm, status, switched: showSwitch, second: showBulb2 };

  useEffect(() => {
    try {
      if (!window.localStorage.getItem("kokeb-circuit-demo")) setDemo(0);
    } catch {}
  }, []);

  const endDemo = () => {
    setDemo(null);
    try {
      window.localStorage.setItem("kokeb-circuit-demo", "1");
    } catch {}
  };

  useEffect(() => {
    if (demo === null) return undefined;
    const last = demo === DEMO_FRAMES.length - 1;
    const timer = setTimeout(last ? endDemo : () => setDemo(demo + 1), last ? 3200 : 1300);
    return () => clearTimeout(timer);
  }, [demo]);

  const loadChallenge = (i) => {
    const c = CHALLENGES[i];
    setIndex(i);
    setWires(c.wires.slice());
    setSwitchOn(c.switchOn);
    setArm(null);
    setWon(false);
    setFinished(false);
    setMode("challenge");
  };

  const resetExplore = () => {
    setMode("explore");
    setWires([]);
    setSwitchOn(true);
    setArm(null);
    setWon(false);
    setFinished(false);
  };

  useEffect(() => {
    if (mode !== "challenge" || won || finished) return;
    if (!challengeSolved(challenge, wires, switchOn)) return;
    setWon(true);
    celebrate([{ x: 0.5, y: 0.28 }]);
    kokebGameSdk.saveProgress({ activityId: `circuit:${challenge.id}` });
  }, [wires, switchOn, mode, won, finished, challenge]);

  const ports = ["plus", "minus", "bulbA", "bulbB"]
    .concat(view.switched ? ["switchA", "switchB"] : [])
    .concat(view.second ? ["bulb2A", "bulb2B"] : []);

  const tapPort = id => {
    if (won || frame) return;
    if (!arm) {
      setArm(id);
      return;
    }
    if (arm === id) {
      setArm(null);
      return;
    }
    setWires(list => addWire(list, arm, id));
    setArm(null);
  };

  const next = () => {
    if (index + 1 >= CHALLENGES.length) {
      setFinished(true);
      return;
    }
    loadChallenge(index + 1);
  };

  const note = view.status.bypass ? t.skip : view.status.lit1 || view.status.lit2 ? t.on : view.switched && !switchOn ? t.dark : t.off;
  const prompt = mode === "explore" ? t.explorePrompt : bag(challenge.prompt, lang);

  return (
    <div className="wire-wrap">
      <TopBar lang={lang} title={t.title} onBack={onHome} onHome={onHome}>
        <button type="button" className="round tool" onClick={cycleLang} aria-label={t.lang}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
        <button type="button" className="round tool" onClick={mode === "explore" ? resetExplore : () => loadChallenge(index)} aria-label={t.reset}>
          <ResetIcon />
        </button>
      </TopBar>

      <div className="wire-modes">
        <button type="button" className={`wire-mode${mode === "explore" ? " on" : ""}`} onClick={resetExplore}>{t.explore}</button>
        <button type="button" className={`wire-mode${mode === "challenge" ? " on" : ""}`} onClick={() => loadChallenge(0)}>{t.challenge}</button>
      </div>

      {!finished && <p className="wire-prompt">{prompt}{mode === "challenge" && <span>{index + 1} {t.of} {CHALLENGES.length}</span>}</p>}

      {!finished && (
        <div className="wire-how">
          <p className="wire-help" aria-live="polite">{frame ? t.demoSteps[frame.step] : t.help}</p>
          <button type="button" className="wire-demo" onClick={frame ? endDemo : () => setDemo(0)}>
            {frame ? t.skipDemo : <>👆 {t.demo}</>}
          </button>
        </div>
      )}

      {finished ? (
        <div>
          <p className="wire-prompt">{t.done}</p>
          <div className="wire-actions"><button type="button" className="btn" onClick={() => loadChallenge(0)}>{t.again}</button></div>
        </div>
      ) : (
        <>
          <div className="wire-board">
            <svg className="wire-svg" viewBox="0 0 680 360">
              <Battery />
              <Bulb x={440} on={view.status.lit1} />
              {view.second && <Bulb x={590} on={view.status.lit2} />}
              {view.switched && <Switch on={switchOn} onToggle={() => !won && setSwitchOn(v => !v)} />}

              {view.wires.map(key => {
                const [a, b] = key.split("|");
                if (!ports.includes(a) || !ports.includes(b)) return null;
                const hot = view.status.flowing;
                const d = wirePath(PORTS[a], PORTS[b]);
                return (
                  <g key={key} className="wire-cable" onClick={() => !won && !frame && setWires(list => removeWire(list, key))}>
                    <path className="wire-shadow" d={d} />
                    <path className={hot ? "wire-line hot" : "wire-line"} d={d} />
                    {hot && [0, 0.7].map(delay => (
                      <circle key={delay} r="6" className="wire-charge">
                        <animateMotion dur="1.4s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
                      </circle>
                    ))}
                  </g>
                );
              })}

              {ports.map(id => {
                const p = PORTS[id];
                return (
                  <g key={id} className={`wire-port${view.arm === id ? " on" : ""}`} onClick={() => tapPort(id)}>
                    <circle className="wire-hit" cx={p.x} cy={p.y} r="30" />
                    <circle className="wire-dot" cx={p.x} cy={p.y} r="16" />
                    <text x={p.x} y={p.y + 5}>{p.pole || ""}</text>
                  </g>
                );
              })}

              {frame && (
                <g className="demo-hand" style={{ transform: `translate(${frame.to.x}px, ${frame.to.y}px)` }}>
                  <circle key={demo} className="demo-ripple" r="18" />
                  <text x="-13" y="40">👆</text>
                </g>
              )}
            </svg>
          </div>
          <div className="wire-note">
            <p className={`wire-status${view.status.lit1 || view.status.lit2 ? " on" : ""}${view.status.bypass ? " skip" : ""}`}>{note}</p>
          </div>
          {won && (
            <div className="wire-actions">
              <button type="button" className="btn" onClick={next}>{t.next}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
