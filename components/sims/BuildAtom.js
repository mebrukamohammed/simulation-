"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import TopBar from "../TopBar";
import { GlobeIcon, ResetIcon } from "../icons";
import { useLang, LANG_CODE } from "../../lib/useLang";
import { kokebGameSdk } from "../../lib/kokebGameSdk";
import { celebrate } from "../../lib/celebrate";
import {
  addParticle,
  challengeDeck,
  createAtomState,
  ionLabel,
  ionSuperscript,
  matchesTarget,
  readout,
  removeParticle,
  resetAtom,
  shellSlots,
} from "../../lib/sims/atomModel.js";
import { ELEMENT_FACTS } from "../../lib/sims/elements.js";
import "./atom.css";

const TEXT = {
  en: {
    title: "Build an Atom",
    explore: "Explore",
    challenge: "Challenge",
    addHint: "Metals give away electrons (+). Non-metals accept electrons (−).",
    group: "Group",
    period: "Period",
    types: { metal: "Metal", nonmetal: "Non-metal", metalloid: "Metalloid" },
    addProton: "Add proton",
    addNeutron: "Add neutron",
    addElectron: "Add electron",
    removeProton: "Remove proton",
    removeNeutron: "Remove neutron",
    removeElectron: "Remove electron",
    protons: "Protons",
    neutrons: "Neutrons",
    electrons: "Electrons",
    charge: "Charge",
    atomicNumber: "Atomic number",
    atomicMass: "Mass number",
    askNumber: n => `Build an atom with atomic number ${n}.`,
    askMass: n => `Build an atom with mass number ${n}.`,
    askCharge: c => `Build an atom with charge ${c}.`,
    ionKicker: "Ion",
    askIon: mark => `Build ${mark}.`,
    hintIonNeg: "A minus on the symbol is a negative charge: more electrons than protons.",
    hintIonPos: "A plus on the symbol is a positive charge: more protons than electrons.",
    hintNumber: "Atomic number is how many protons.",
    hintMass: "Mass number is protons plus neutrons.",
    hintCharge: "Charge is protons minus electrons.",
    yesNumber: (n, name) => `Atomic number ${n} means ${n} ${n === 1 ? "proton" : "protons"}. That's ${name}!`,
    yesMass: n => `Mass number ${n} means protons + neutrons = ${n}!`,
    yesCharge: c => `Charge ${c} means protons − electrons = ${c}!`,
    yesIonNeg: (mark, name) => `${mark} is ${name} with a negative charge. Extra electrons make the minus.`,
    yesIonPos: (mark, name) => `${mark} is ${name} with a positive charge. Fewer electrons make the plus.`,
    missNumber: "Not yet — atomic number is the proton count.",
    missMass: "Not yet — protons plus neutrons should equal the mass number.",
    missCharge: "Not yet — charge is protons minus electrons.",
    missIon: "Not yet — match the atomic number, the mass number and the charge.",
    empty: "Add protons to begin",
    stable: "Stable",
    unstable: "Unstable",
    ion: "Charged",
    check: "Check",
    next: "Next challenge",
    clear: "Clear",
    proton: "Proton +",
    neutron: "Neutron",
    electron: "Electron −",
    lang: "Language",
  },
  am: {
    title: "አቶም ገንባ",
    explore: "አስስ",
    challenge: "ፈተና",
    addHint: "ብረት ነኮች ኤሌክትሮን ይለቃሉ (+)። ኢ-ብረት ነኮች ኤሌክትሮን ይቀበላሉ (−)።",
    group: "ምድብ",
    period: "ፔሬድ",
    types: { metal: "ብረት ነክ", nonmetal: "ኢ-ብረት ነክ", metalloid: "ከፊል ብረት ነክ" },
    addProton: "ፕሮቶን ጨምር",
    addNeutron: "ኒውትሮን ጨምር",
    addElectron: "ኤሌክትሮን ጨምር",
    removeProton: "ፕሮቶን አስወግድ",
    removeNeutron: "ኒውትሮን አስወግድ",
    removeElectron: "ኤሌክትሮን አስወግድ",
    protons: "ፕሮቶኖች",
    neutrons: "ኒውትሮኖች",
    electrons: "ኤሌክትሮኖች",
    charge: "ቻርጅ",
    atomicNumber: "አቶሚክ ቁጥር",
    atomicMass: "የክብደት ቁጥር",
    askNumber: n => `አቶሚክ ቁጥሩ ${n} የሆነ አቶም ገንባ።`,
    askMass: n => `የክብደት ቁጥሩ ${n} የሆነ አቶም ገንባ።`,
    askCharge: c => `ቻርጁ ${c} የሆነ አቶም ገንባ።`,
    ionKicker: "አዮን",
    askIon: mark => `${mark} ገንባ።`,
    hintIonNeg: "ምልክቱ ላይ መቀነስ አሉታዊ ቻርጅ ነው፡ ከፕሮቶን የበለጠ ኤሌክትሮን።",
    hintIonPos: "ምልክቱ ላይ መደመር አወንታዊ ቻርጅ ነው፡ ከኤሌክትሮን የበለጠ ፕሮቶን።",
    hintNumber: "አቶሚክ ቁጥር የፕሮቶን ብዛት ነው።",
    hintMass: "የክብደት ቁጥር ፕሮቶን ሲደመር ኒውትሮን ነው።",
    hintCharge: "ቻርጅ ፕሮቶን ሲቀነስ ኤሌክትሮን ነው።",
    yesNumber: (n, name) => `አቶሚክ ቁጥር ${n} ማለት ${n} ፕሮቶን ነው። ይህ ${name} ነው!`,
    yesMass: n => `የክብደት ቁጥር ${n} ማለት ፕሮቶን + ኒውትሮን = ${n} ነው!`,
    yesCharge: c => `ቻርጅ ${c} ማለት ፕሮቶን − ኤሌክትሮን = ${c} ነው!`,
    yesIonNeg: (mark, name) => `${mark} ${name} ነው፣ አሉታዊ ቻርጅ አለው። ተጨማሪ ኤሌክትሮን መቀነሱን ያመጣል።`,
    yesIonPos: (mark, name) => `${mark} ${name} ነው፣ አወንታዊ ቻርጅ አለው። ያነሰ ኤሌክትሮን መደመሩን ያመጣል።`,
    missNumber: "ገና አይደለም — አቶሚክ ቁጥር የፕሮቶን ብዛት ነው።",
    missMass: "ገና አይደለም — ፕሮቶንና ኒውትሮን ድምር ከክብደት ቁጥሩ ጋር እኩል ሊሆን ይገባል።",
    missCharge: "ገና አይደለም — ቻርጅ ፕሮቶን ሲቀነስ ኤሌክትሮን ነው።",
    missIon: "ገና አይደለም — አቶሚክ ቁጥሩን፣ የክብደት ቁጥሩን እና ቻርጁን አዛምድ።",
    empty: "ለመጀመር ፕሮቶን ጨምር",
    stable: "የተረጋጋ",
    unstable: "ያልተረጋጋ",
    ion: "ቻርጅ ያለው",
    check: "አረጋግጥ",
    next: "ቀጣይ ፈተና",
    clear: "አጽዳ",
    proton: "ፕሮቶን +",
    neutron: "ኒውትሮን",
    electron: "ኤሌክትሮን −",
    lang: "ቋንቋ",
  },
  om: {
    title: "Atoomii Ijaari",
    explore: "Qoradhu",
    challenge: "Qormaata",
    addHint: "Sibiilonni elekitroonii ni gadhiisu (+). Warri sibiila hin taane ni fudhatu (−).",
    group: "Garee",
    period: "Marsaa",
    types: { metal: "Sibiila", nonmetal: "Sibiila miti", metalloid: "Gartokkee sibiilaa" },
    addProton: "Pirootoonii dabali",
    addNeutron: "Niyutiroonii dabali",
    addElectron: "Elekitroonii dabali",
    removeProton: "Pirootoonii haqi",
    removeNeutron: "Niyutiroonii haqi",
    removeElectron: "Elekitroonii haqi",
    protons: "Pirootoonota",
    neutrons: "Niyutiroonota",
    electrons: "Elekitroonota",
    charge: "Chaarjii",
    atomicNumber: "Lakkoofsa atoomii",
    atomicMass: "Lakkoofsa ulfaatinaa",
    askNumber: n => `Atoomii lakkoofsa atoomii ${n} qabu ijaari.`,
    askMass: n => `Atoomii lakkoofsa ulfaatinaa ${n} qabu ijaari.`,
    askCharge: c => `Atoomii chaarjii ${c} qabu ijaari.`,
    ionKicker: "Ayoonii",
    askIon: mark => `${mark} ijaari.`,
    hintIonNeg: "Mallattoon hir'isaa chaarjii negaatiivaa: elekitroonii pirootoonii caala.",
    hintIonPos: "Mallattoon dabalaa chaarjii poozatiivaa: pirootoonii elekitroonii caala.",
    hintNumber: "Lakkoofsi atoomii baay'ina pirootoonii ti.",
    hintMass: "Lakkoofsi ulfaatinaa pirootoonii fi niyutiroonii walitti ida'amudha.",
    hintCharge: "Chaarjiin pirootoonii irraa elekitroonii hir'isudha.",
    yesNumber: (n, name) => `Lakkoofsi atoomii ${n} jechuun pirootoonii ${n}. Kun ${name}!`,
    yesMass: n => `Lakkoofsi ulfaatinaa ${n} jechuun pirootoonii + niyutiroonii = ${n}!`,
    yesCharge: c => `Chaarjiin ${c} jechuun pirootoonii − elekitroonii = ${c}!`,
    yesIonNeg: (mark, name) => `${mark} ${name} dha, chaarjii negaatiivaa qaba. Elekitroonii dabalataan hir'isa kenna.`,
    yesIonPos: (mark, name) => `${mark} ${name} dha, chaarjii poozatiivaa qaba. Elekitroonii xinnaan dabala kenna.`,
    missNumber: "Ammallee miti — lakkoofsi atoomii baay'ina pirootoonii ti.",
    missMass: "Ammallee miti — pirootoonii fi niyutiroonii walitti ida'i.",
    missCharge: "Ammallee miti — chaarjiin pirootoonii irraa elekitroonii hir'isa.",
    missIon: "Ammallee miti — lakkoofsa atoomii, lakkoofsa ulfaatinaa fi chaarjii wal fakkeessi.",
    empty: "Jalqabuuf pirootoonii dabali",
    stable: "Tasgabbaa'aa",
    unstable: "Tasgabbaa'aa miti",
    ion: "Chaarjii qaba",
    check: "Mirkaneessi",
    next: "Qormaata itti aanu",
    clear: "Qulqulleessi",
    proton: "Pirootoonii +",
    neutron: "Niyutiroonii",
    electron: "Elekitroonii −",
    lang: "Afaan",
  },
};

function chargeLabel(charge) {
  if (charge === 0) return "0";
  return charge > 0 ? `+${charge}` : `${charge}`;
}

/** Isotope notation: mass number over atomic number, charge at the top right. */
function ElementTile({ symbol, mass, z, charge, t }) {
  const facts = ELEMENT_FACTS[z];
  return (
    <span className="atom-tile">
      <span className="atom-notation">
        <span className="atom-numbers">
          <span title={t.atomicMass}>{mass}</span>
          <span title={t.atomicNumber}>{z}</span>
        </span>
        <span className="atom-symbol">
          {symbol}
          {charge ? <sup>{ionSuperscript(charge)}</sup> : null}
        </span>
      </span>
      {facts && (
        <span className="atom-facts">
          {t.group} {facts.group} · {t.period} {facts.period} · {t.types[facts.type]}
        </span>
      )}
    </span>
  );
}

function drawAtom(ctx, w, h, state, t) {
  const cx = w / 2;
  const cy = h / 2 + 8;
  ctx.clearRect(0, 0, w, h);

  // soft lab glow
  const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.min(w, h) * 0.48);
  g.addColorStop(0, "#5b6cff33");
  g.addColorStop(1, "#0000");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const { inner, outer } = shellSlots(state.electrons);
  const r1 = Math.min(w, h) * 0.22;
  const r2 = Math.min(w, h) * 0.36;

  const ring = (r, active) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = active ? "#ffd23faa" : "#ffffff28";
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash(active ? [] : [8, 10]);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  ring(r1, inner > 0 || state.protons > 0);
  ring(r2, outer > 0 || state.protons >= 3);

  // nucleus cluster
  const nucR = 18 + Math.min(14, state.protons + state.neutrons);
  ctx.beginPath();
  ctx.arc(cx, cy, nucR + 6, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff12";
  ctx.fill();

  const placeNucleus = (count, color, startAngle) => {
    for (let i = 0; i < count; i++) {
      const a = startAngle + (i / Math.max(count, 1)) * Math.PI * 2 + t * 0.15;
      const d = count <= 1 ? 0 : 10 + (i % 3) * 5;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#0003";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  };
  placeNucleus(state.protons, "#ef4444", 0);
  placeNucleus(state.neutrons, "#94a3b8", 1.2);

  const placeElectrons = (count, radius, phase) => {
    for (let i = 0; i < count; i++) {
      const a = phase + (i / Math.max(count, 1)) * Math.PI * 2 + t * 0.7;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#3b82f6";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#bfdbfe";
      ctx.fill();
    }
  };
  placeElectrons(inner, r1, 0);
  placeElectrons(outer, r2, 0.8);

  if (state.protons === 0 && state.neutrons === 0 && state.electrons === 0) {
    ctx.fillStyle = "#ffffff55";
    ctx.font = "700 18px Fredoka, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("+", cx, cy + 6);
  }
}

export default function BuildAtom({ onHome }) {
  const [lang, , cycleLang] = useLang();
  const t = TEXT[lang] || TEXT.en;
  const [mode, setMode] = useState("explore");
  const [state, setState] = useState(() => createAtomState());
  const [deck, setDeck] = useState(() => challengeDeck());
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [fb, setFb] = useState(null);
  const [pop, setPop] = useState(0);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const challengeRef = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const challenge = deck[challengeIdx % deck.length];
  const info = useMemo(() => readout(state, lang), [state, lang]);

  const challengeView = (() => {
    if (challenge.kind === "atomicNumber") {
      return {
        kicker: t.atomicNumber,
        target: String(challenge.atomicNumber),
        ask: t.askNumber(challenge.atomicNumber),
        hint: t.hintNumber,
      };
    }
    if (challenge.kind === "atomicMass") {
      return {
        kicker: t.atomicMass,
        target: String(challenge.atomicMass),
        ask: t.askMass(challenge.atomicMass),
        hint: t.hintMass,
      };
    }
    const mark = ionLabel(challenge.symbol, challenge.charge);
    const negative = challenge.charge < 0;
    return {
      kicker: t.ionKicker,
      ion: challenge,
      ask: t.askIon(mark),
      hint: negative ? t.hintIonNeg : t.hintIonPos,
    };
  })();

  const bump = useCallback(kind => {
    setState(prev => {
      const next = { ...prev };
      addParticle(next, kind);
      return next;
    });
    setFb(null);
    setPop(n => n + 1);
  }, []);

  const drop = useCallback(kind => {
    setState(prev => {
      const next = { ...prev };
      removeParticle(next, kind);
      return next;
    });
    setFb(null);
  }, []);

  const clear = () => {
    setState(s => resetAtom({ ...s }));
    setFb(null);
  };

  /** Fire confetti from an element’s center (viewport-normalized for canvas-confetti). */
  const originOf = el => {
    if (!el) return { x: 0.5, y: 0.4 };
    const r = el.getBoundingClientRect();
    return {
      x: (r.left + r.width / 2) / window.innerWidth,
      y: (r.top + r.height / 2) / window.innerHeight,
    };
  };

  const celebrateAtChallenge = () => {
    celebrate([originOf(challengeRef.current), originOf(stageRef.current)]);
  };

  const check = () => {
    if (matchesTarget(state, challenge)) {
      const text =
        challenge.kind === "atomicNumber"
          ? t.yesNumber(challenge.atomicNumber, info.name)
          : challenge.kind === "atomicMass"
            ? t.yesMass(challenge.atomicMass)
            : challenge.kind === "ion"
            ? (challenge.charge < 0 ? t.yesIonNeg : t.yesIonPos)(ionLabel(challenge.symbol, challenge.charge), info.name)
            : t.yesCharge(chargeLabel(challenge.charge));
      setFb({ ok: true, text });
      celebrateAtChallenge();
      kokebGameSdk.saveProgress({ activityId: `atom:challenge:${challenge.id}` });
    } else {
      const text =
        challenge.kind === "atomicNumber"
          ? t.missNumber
          : challenge.kind === "atomicMass"
            ? t.missMass
            : challenge.kind === "ion"
              ? t.missIon
              : t.missCharge;
      setFb({ ok: false, text });
    }
  };

  const nextChallenge = () => {
    const finishedId = challenge.id;
    if (challengeIdx + 1 >= deck.length) {
      setDeck(challengeDeck(finishedId));
      setChallengeIdx(0);
    } else {
      setChallengeIdx(challengeIdx + 1);
    }
    setState(createAtomState);
    setFb(null);
  };

  // Canvas loop
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    let raf = 0;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = cv.getBoundingClientRect();
      cv.width = Math.max(1, Math.floor(rect.width * dpr));
      cv.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    const frame = now => {
      const sec = (now - start) / 1000;
      const r = cv.getBoundingClientRect();
      drawAtom(ctx, r.width, r.height, stateRef.current, sec);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Tap atom body to remove last-added style: cycle remove electron → neutron → proton
  const onStagePointer = () => {
    setState(prev => {
      const next = { ...prev };
      if (next.electrons > 0) removeParticle(next, "electron");
      else if (next.neutrons > 0) removeParticle(next, "neutron");
      else if (next.protons > 0) removeParticle(next, "proton");
      return next;
    });
    setFb(null);
  };

  const badge = info.empty
    ? { className: "mute", text: t.empty }
    : info.charge !== 0
      ? { className: "warn", text: t.ion }
      : info.stable
        ? { className: "ok", text: t.stable }
        : { className: "warn", text: t.unstable };

  return (
    <div className="atom-wrap">
      <TopBar lang={lang} title={t.title} onBack={onHome} onHome={onHome}>
        <button className="round tool" type="button" onClick={cycleLang} aria-label={t.lang} title={t.lang}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
        <button className="round tool" type="button" onClick={clear} aria-label={t.clear} title={t.clear}>
          <ResetIcon />
        </button>
      </TopBar>

      <div className="atom-modes" role="tablist">
        <button type="button" className={`atom-mode${mode === "explore" ? " on" : ""}`} onClick={() => { setMode("explore"); setFb(null); }}>
          {t.explore}
        </button>
        <button type="button" className={`atom-mode${mode === "challenge" ? " on" : ""}`} onClick={() => { setMode("challenge"); setFb(null); }}>
          {t.challenge}
        </button>
      </div>

      {mode === "challenge" && (
        <p key={challenge.id} ref={challengeRef} className="atom-challenge" aria-live="polite">
          <span className="atom-kicker">{challengeView.kicker}</span>
          {challengeView.ion ? (
            <ElementTile symbol={challengeView.ion.symbol} mass={challengeView.ion.atomicMass} z={challengeView.ion.atomicNumber} charge={challengeView.ion.charge} t={t} />
          ) : (
            <span className="atom-target">{challengeView.target}</span>
          )}
          <span className="atom-ask">{challengeView.ask}</span>
          <span className="atom-why">{challengeView.hint}</span>
          <span className="atom-challenge-n">{challengeIdx + 1} / {deck.length}</span>
        </p>
      )}

      <div className="atom-stage">
        <div ref={stageRef} className="atom-stagebox">
          <canvas
            ref={canvasRef}
            className={`atom-canvas${pop ? " atom-pop" : ""}`}
            onPointerDown={onStagePointer}
            aria-label={t.title}
          />
        </div>

        <div className="atom-side">
          <div className="atom-readout">
            <div style={{ textAlign: "center" }}>
              {info.empty ? <div className="atom-symbol">?</div> : <ElementTile symbol={info.symbol} mass={info.mass} z={info.protons} charge={info.charge} t={t} />}
            </div>
            <div className="atom-name">{info.empty ? "—" : info.name}</div>
            <div className="atom-stats atom-particles">
              <div className="atom-stat"><b>{info.protons}</b><span>{t.protons}</span></div>
              <div className="atom-stat"><b>{info.neutrons}</b><span>{t.neutrons}</span></div>
              <div className="atom-stat"><b>{info.electrons}</b><span>{t.electrons}</span></div>
              <div className="atom-stat"><b>{chargeLabel(info.charge)}</b><span>{t.charge}</span></div>
            </div>
            <div style={{ textAlign: "center" }}>
              <span className={`atom-badge ${badge.className}`}>{badge.text}</span>
            </div>
          </div>

          <div className="atom-tray">
            <div className="atom-chip proton">
              <button type="button" className="atom-step" onClick={() => drop("proton")} disabled={state.protons < 1} aria-label={t.removeProton}>−</button>
              <span className="atom-kind"><span className="atom-dot">+</span>{t.proton}</span>
              <button type="button" className="atom-step" onClick={() => bump("proton")} aria-label={t.addProton}>+</button>
            </div>
            <div className="atom-chip neutron">
              <button type="button" className="atom-step" onClick={() => drop("neutron")} disabled={state.neutrons < 1} aria-label={t.removeNeutron}>−</button>
              <span className="atom-kind"><span className="atom-dot">n</span>{t.neutron}</span>
              <button type="button" className="atom-step" onClick={() => bump("neutron")} aria-label={t.addNeutron}>+</button>
            </div>
            <div className="atom-chip electron">
              <button type="button" className="atom-step" onClick={() => drop("electron")} disabled={state.electrons < 1} aria-label={t.removeElectron}>−</button>
              <span className="atom-kind"><span className="atom-dot">−</span>{t.electron}</span>
              <button type="button" className="atom-step" onClick={() => bump("electron")} aria-label={t.addElectron}>+</button>
            </div>
          </div>

          <div className="atom-actions">
            {mode === "challenge" ? (
              <>
                <button type="button" className="btn" onClick={check}>{t.check}</button>
                {fb?.ok && (
                  <button type="button" className="btn alt" onClick={nextChallenge}>{t.next}</button>
                )}
              </>
            ) : (
              <button type="button" className="btn alt" onClick={clear}>{t.clear}</button>
            )}
          </div>

          <div className="atom-fb" role="status" aria-live="polite">
            {fb && <span className={fb.ok ? "ok" : "bad"}>{fb.text}</span>}
          </div>
          <p className="atom-hint">{t.addHint}</p>
        </div>
      </div>
    </div>
  );
}
