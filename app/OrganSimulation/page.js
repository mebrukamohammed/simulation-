
"use client";

import { useEffect, useRef, useState } from "react";
import { BODY_SVG_URL, ORGANS } from "../../lib/organsSvgs";
import "./page.css";

const LANGS = [
  { code: "en", name: "English", short: "EN" },
  { code: "am", name: "አማርኛ", short: "አማ" },
  { code: "om", name: "Afaan Oromo", short: "OM" },
];

const TOLERANCE = 1.4;
const CONFETTI = ["#ffc93c", "#ef476f", "#14a3a8", "#55f2a0", "#7b5bd6"];

const TEXT = {
  en: {
    eyebrow: "BODY PARTS LAB",
    title: "Human Body Practice",
    subtitle: "Practice placing each organ in its correct position.",
    bodyTitle: "Human body",
    language: "Language",
    organs: "Organs to place",
    progress: "Your progress",
    instruction: "Drag an organ onto its correct position",
    correct: "Excellent! Correct placement!",
    wrong: "Not quite! Try another position.",
    hint: "Look for the glowing circle!",
    completed: "Amazing! You placed all the organs!",
    reset: "Play again",
    remaining: "remaining",
  },
am: {
    eyebrow: "የሰውነት ክፍሎች ላብ",
    title: "የሰው አካል ልምምድ",
    subtitle: "እያንዳንዱን የሰውነት ክፍል በትክክለኛው ቦታ የማስቀመጥ ልምምድ ያድርጉ።",
    bodyTitle: "የሰው አካል",
    language: "ቋንቋ",
    organs: "የሚቀመጡ የውስጥ ክፍሎች",
    progress: "የእርስዎ ሂደት",
    instruction: "የሰውነት ክፍሉን ወደ ትክክለኛው ቦታ ይጎትቱ",
    correct: "በጣም ጥሩ! ትክክለኛ ቦታ ነው!",
    wrong: "ትክክል አይደለም! ሌላ ቦታ ይሞክሩ።",
    hint: "የሚያበራውን ክብ ይመልከቱ!",
    completed: "ድንቅ ነው! ሁሉንም የሰውነት ክፍሎች በትክክል አስቀምጠዋል!",
    reset: "እንደገና ይጫወቱ",
    remaining: "ቀሪ",
  },
om: {
    eyebrow: "LAABII KUTAALEE QAAMAA",
    title: "Shaakala Kutaalee Qaamaa",
    subtitle: "Qaama tokkoo tokkoo bakka isaa sirrii irratti kaa'uu shaakalaa.",
    bodyTitle: "Qaama namaa",
    language: "Afaan",
    organs: "Qaamolee kaa'aman",
    progress: "Guddinni kee",
    instruction: "Qaama tokko bakka isaa sirrii irratti harkisi",
    correct: "Baay'ee gaarii! Bakka sirrii irratti kaa'ameera!",
    wrong: "Sirrii miti! Bakka biraa yaali.",
    hint: "Geengoo ifaa jiru ilaali!",
    completed: "Dinqisiisaa! Qaamolee hunda bakka sirrii irratti keesseetta!",
    reset: "Irra deebi'ii taphadhu",
    remaining: "hafe",
  },
};

function Heart({ className = "" }) {
  return (
    <svg className={`heart ${className}`} viewBox="0 0 32 28" aria-hidden="true">
      <path
        d="M16 28C3 18 0 11 0 8C0 3 4 0 8 0C11 0 14 2 16 5C18 2 21 0 24 0C28 0 32 3 32 8C32 11 29 18 16 28Z"
        fill="#ef476f"
      />
      <ellipse
        cx="9"
        cy="8"
        rx="3.5"
        ry="2.2"
        fill="#fff"
        opacity=".5"
        transform="rotate(-30 9 8)"
      />
    </svg>
  );
}

function Stethoscope({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 120" aria-hidden="true">
      <g className="steth-swing">
        <path
          d="M24 10C24 42 38 50 50 58M76 10C76 42 62 50 50 58M50 58C50 88 82 72 82 96"
          fill="none"
          stroke="#14a3a8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="8" r="5" fill="#0e7c86" />
        <circle cx="76" cy="8" r="5" fill="#0e7c86" />
        <circle cx="82" cy="102" r="13" fill="#e6f6f5" stroke="#0e7c86" strokeWidth="4" />
        <circle cx="82" cy="102" r="5" fill="#14a3a8" />
      </g>
    </svg>
  );
}

export default function OrganPuzzle({ lang = "am" }) {
  const boardRef = useRef(null);
  const langRef = useRef(null);
  const shelfRef = useRef(null);

  const [language, setLanguage] = useState(lang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [order, setOrder] = useState(ORGANS);
  const [placed, setPlaced] = useState({});
  const [drag, setDrag] = useState(null);
  const [fb, setFb] = useState(null);
  const [misses, setMisses] = useState({});
  const [hintFor, setHintFor] = useState(null);
  const [edge, setEdge] = useState({ l: false, r: false });

  const t = TEXT[language] || TEXT.en;
  const nameOf = o => o.label[language] || o.label.en;
  const placedCount = Object.keys(placed).length;
  const allDone = placedCount === ORGANS.length;
  const progress = (placedCount / ORGANS.length) * 100;
  const active = drag && ORGANS.find(o => o.id === drag.id);
  const left = order.filter(o => !placed[o.id]);

  const shuffle = () => setOrder([...ORGANS].sort(() => Math.random() - 0.5));

  useEffect(() => {
    shuffle();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const close = e => {
      if (!langRef.current?.contains(e.target)) setMenuOpen(false);
    };

    const esc = e => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);

    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [menuOpen]);

  const updateEdge = () => {
    const el = shelfRef.current;
    if (!el) return;

    setEdge({
      l: el.scrollLeft > 4,
      r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);

    return () => window.removeEventListener("resize", updateEdge);
  }, [left.length]);

  const nudge = dir =>
    shelfRef.current?.scrollBy({
      left: dir * shelfRef.current.clientWidth * 0.7,
      behavior: "smooth",
    });

  const onWheel = e => {
    const el = shelfRef.current;

    if (el && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  };

  const isNear = (organ, x, y) => {
    const r = boardRef.current.getBoundingClientRect();

    const dx = x - (r.left + organ.target.x * r.width);
    const dy = y - (r.top + organ.target.y * r.height);

    return Math.hypot(dx, dy) <= organ.target.r * r.width * TOLERANCE;
  };

  const onDown = (e, organ) => {
    if (placed[organ.id]) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const w =
      (organ.widthPct / 100) *
      boardRef.current.getBoundingClientRect().width;

    setFb(null);

    if (hintFor !== organ.id) {
      setHintFor(null);
    }

    setDrag({
      id: organ.id,
      x: e.clientX,
      y: e.clientY,
      w,
      over: isNear(organ, e.clientX, e.clientY),
    });
  };

  const onMove = (e, organ) => {
    if (drag?.id !== organ.id) return;

    setDrag(d =>
      d && d.id === organ.id
        ? {
            ...d,
            x: e.clientX,
            y: e.clientY,
            over: isNear(organ, e.clientX, e.clientY),
          }
        : d
    );
  };

  const onUp = (e, organ) => {
    if (drag?.id !== organ.id) return;

    if (isNear(organ, e.clientX, e.clientY)) {
      setPlaced(p => ({ ...p, [organ.id]: true }));
      setFb({ kind: "correct", organId: organ.id });
      setHintFor(null);
    } else {
      const n = (misses[organ.id] || 0) + 1;

      setMisses(m => ({ ...m, [organ.id]: n }));
      setFb({
        kind: n >= 2 ? "hint" : "wrong",
        organId: organ.id,
      });

      if (n >= 2) {
        setHintFor(organ.id);
      }
    }

    setDrag(null);
  };

  const reset = () => {
    setPlaced({});
    setDrag(null);
    setFb(null);
    setMisses({});
    setHintFor(null);
    shuffle();
  };

  const bubble = !fb
    ? t.instruction
    : fb.kind === "correct"
      ? `${t.correct} ${nameOf(ORGANS.find(o => o.id === fb.organId))}`
      : fb.kind === "hint"
        ? `${t.wrong} ${t.hint}`
        : t.wrong;

  const mood = fb
    ? fb.kind === "correct"
      ? "success"
      : "error"
    : "";

  const ringStyle = o => ({
    left: `${o.target.x * 100}%`,
    top: `${o.target.y * 100}%`,
    width: `${o.target.r * TOLERANCE * 200}%`,
  });

  const hintOrgan =
    hintFor && !placed[hintFor]
      ? ORGANS.find(o => o.id === hintFor)
      : null;

  return (
    <main className="organ-game" lang={language}>
      <div className="decor" aria-hidden="true">
        <i className="d-window" />
      </div>

      <header className="organ-header">
        <div className="organ-heading">
          <span className="organ-eyebrow">
            <i className="cross" aria-hidden="true">👨‍⚕️</i> {t.eyebrow}
          </span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="lang" ref={langRef}>
          <button
            type="button"
            className="lang-btn"
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <span>{LANGS.find(l => l.code === language)?.short}</span>
            <span className="sr-only">{t.language}</span>
          </button>

          {menuOpen && (
            <ul className="lang-menu" role="listbox" aria-label={t.language}>
            {LANGS.map(l => (
  <li key={l.code} role="option" aria-selected={l.code === language}>
    <button
      type="button"
      className={l.code === language ? "on" : ""}
      onClick={() => {
        console.log("Selected language:", l.code);
        setLanguage(l.code);
        setMenuOpen(false);
      }}
    >
      {l.name}
    </button>
  </li>
))}
            </ul>
          )}
        </div>
      </header>

      <section className="room">
        <div className="xray">
          <h2 className="xray-label">🩻 {t.bodyTitle}</h2>

          <div
            ref={boardRef}
            className={`body-stage${allDone ? " healed" : ""}`}
          >
            <img
              src={BODY_SVG_URL}
              alt={t.bodyTitle}
              className="body-image"
              draggable="false"
            />

            <span className="scan" aria-hidden="true" />

            {hintOrgan && (
              <span
                className="ring hint"
                style={ringStyle(hintOrgan)}
              />
            )}

            {active && drag.over && (
              <span
                className="ring snap"
                style={ringStyle(active)}
              />
            )}

            {ORGANS.filter(o => placed[o.id]).map(o => (
              <div
                key={o.id}
                className="placed-organ"
                style={{
                  left: `${o.target.x * 100}%`,
                  top: `${o.target.y * 100}%`,
                  width: `${o.widthPct}%`,
                  zIndex: o.zIndex,
                }}
              >
                <img
                  src={o.img}
                  alt={nameOf(o)}
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>

        <aside
          className="side"
          style={{
            "--beat": `${(1.4 - 0.7 * (progress / 100)).toFixed(2)}s`,
          }}
        >
          <div className={`doctor ${mood}`} role="status" aria-live="polite">
            <span className="doctor-face" aria-hidden="true">🧑‍⚕️</span>
            <p className="bubble">{bubble}</p>
          </div>

          <div className="stand">
            <div className="patient">
              <div className="patient-top">
                <Heart className="patient-heart" />

                <div className="patient-stats">
                  <span>{t.progress}</span>
                  <strong>{placedCount} / {ORGANS.length}</strong>
                </div>
              </div>

              {/* ECG track removed: black monitor remains with the beating heart and progress bar. */}

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <span className="pole" />
            <span className="wheels" />
          </div>

          {allDone && (
            <div className="completion-card">
              <span className="completion-icon">🎉</span>
              <h3>{t.completed}</h3>
              <button
                type="button"
                className="reset-button"
                onClick={reset}
              >
                ↻ {t.reset}
              </button>
            </div>
          )}
        </aside>
      </section>

      {left.length > 0 && (
        <section className="counter">
          <div className="counter-heading">
            <Stethoscope className="steth" />

            <div>
              <h2>{t.organs}</h2>
              <p>{left.length} {t.remaining}</p>
            </div>

            <span className="belt-hearts" aria-hidden="true">
              <i>♥</i>
              <i>♥</i>
              <i>♥</i>
            </span>
          </div>

          <div className="shelf">
            {edge.l && (
              <button
                type="button"
                className="shelf-btn prev"
                aria-label="←"
                onClick={() => nudge(-1)}
              >
                ‹
              </button>
            )}

            <div
              className="shelf-scroll"
              ref={shelfRef}
              onScroll={updateEdge}
              onWheel={onWheel}
              tabIndex={0}
              role="region"
              aria-label={t.organs}
            >
              {left.map(o => (
                <button
                  key={o.id}
                  type="button"
                  className={`organ-card${drag?.id === o.id ? " lifted" : ""}`}
                  onPointerDown={e => onDown(e, o)}
                  onPointerMove={e => onMove(e, o)}
                  onPointerUp={e => onUp(e, o)}
                  onPointerCancel={() => setDrag(null)}
                >
                  <span className="organ-thumbnail">
                    <img src={o.img} alt="" draggable="false" />
                  </span>

                  <span className="organ-name">{nameOf(o)}</span>
                </button>
              ))}
            </div>

            {edge.r && (
              <button
                type="button"
                className="shelf-btn next"
                aria-label="→"
                onClick={() => nudge(1)}
              >
                ›
              </button>
            )}
          </div>

          <div className="counter-surface" />
          <div className="counter-front" />
        </section>
      )}

      {active && (
        <img
          src={active.img}
          alt=""
          className={`ghost${drag.over ? " over" : ""}`}
          style={{
            left: drag.x,
            top: drag.y,
            width: drag.w,
          }}
          draggable="false"
        />
      )}

      {allDone && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i % 7) * 0.15}s`,
                background: CONFETTI[i % 5],
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
