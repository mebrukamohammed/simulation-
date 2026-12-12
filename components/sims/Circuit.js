"use client";
import { useEffect, useMemo, useState } from "react";
import TopBar from "../TopBar";
import { GlobeIcon, ResetIcon } from "../icons";
import { useLang, LANG_CODE } from "../../lib/useLang";
import { kokebGameSdk } from "../../lib/kokebGameSdk";
import { celebrate } from "../../lib/celebrate";
import {
  CHALLENGES,
  PORTS,
  addWire,
  challengeSolved,
  circuitStatus,
  removeWire,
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
  },
};

function bag(map, lang) {
  return map?.[lang] || map?.en || "";
}

function Bulb({ x, y, on }) {
  return (
    <g>
      <circle cx={x} cy={y} r="28" className={on ? "bulb-glow" : "bulb-off"} stroke="#e2e8f0" strokeWidth="3" />
      <path d={`M${x - 10} ${y} h20 M${x} ${y - 10} v20`} stroke={on ? "#3a2a00" : "#94a3b8"} strokeWidth="3" />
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

  const challenge = CHALLENGES[index];
  const showSwitch = mode === "explore" || challenge.showSwitch;
  const showBulb2 = mode === "explore" || challenge.showBulb2;
  const status = useMemo(() => circuitStatus(wires, showSwitch ? switchOn : true), [wires, switchOn, showSwitch]);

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
    .concat(showSwitch ? ["switchA", "switchB"] : [])
    .concat(showBulb2 ? ["bulb2A", "bulb2B"] : []);

  const tapPort = id => {
    if (won) return;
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

  const note = status.bypass ? t.skip : status.lit1 || status.lit2 ? t.on : showSwitch && !switchOn ? t.dark : t.off;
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

      {finished ? (
        <div>
          <p className="wire-prompt">{t.done}</p>
          <div className="wire-actions"><button type="button" className="btn" onClick={() => loadChallenge(0)}>{t.again}</button></div>
        </div>
      ) : (
        <>
          <div className="wire-board">
            <svg className="wire-svg" viewBox="0 0 680 360">
              <rect x="58" y="145" width="84" height="80" rx="12" fill="#f8fafc" />
              <rect x="58" y="145" width="84" height="28" fill="#ef4444" />
              <text x="100" y="166" textAnchor="middle" fontWeight="700" fill="#fff">+</text>
              <text x="100" y="210" textAnchor="middle" fontWeight="700" fill="#0f172a">−</text>

              {wires.map(key => {
                const [a, b] = key.split("|");
                if (!PORTS[a] || !PORTS[b]) return null;
                if (!ports.includes(a) || !ports.includes(b)) return null;
                const hot = status.flowing;
                return (
                  <g key={key} onClick={() => !won && setWires(list => removeWire(list, key))}>
                    <line className={hot ? "wire-line hot" : "wire-line"} x1={PORTS[a].x} y1={PORTS[a].y} x2={PORTS[b].x} y2={PORTS[b].y} />
                    {hot && (
                      <circle r="6" fill="#ffd23f">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path={`M ${PORTS[a].x} ${PORTS[a].y} L ${PORTS[b].x} ${PORTS[b].y}`} />
                      </circle>
                    )}
                  </g>
                );
              })}

              <Bulb x={440} y={185} on={status.lit1} />
              {showBulb2 && <Bulb x={590} y={185} on={status.lit2} />}

              {showSwitch && (
                <g className="wire-switch" onClick={() => !won && setSwitchOn(v => !v)}>
                  <rect x="246" y="155" width="48" height="50" rx="10" fill={switchOn ? "#ffd23f" : "#334155"} />
                  <path d={switchOn ? "M258 188 h24" : "M258 176 l24 20"} stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                </g>
              )}

              {ports.map(id => {
                const p = PORTS[id];
                return (
                  <g key={id} className={`wire-port${arm === id ? " on" : ""}`} onClick={() => tapPort(id)}>
                    <circle cx={p.x} cy={p.y} r="16" />
                    <text x={p.x} y={p.y + 5}>{p.pole || ""}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="wire-note">
            <p className={`wire-status${status.lit1 || status.lit2 ? " on" : ""}${status.bypass ? " skip" : ""}`}>{note}</p>
            <p className="wire-help">{t.help}</p>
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
