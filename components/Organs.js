
"use client";

import { useEffect, useRef, useState } from "react";
import { BODY_SVG_URL, ORGANS } from "../lib/organsSvgs";
import { kokebGameSdk } from "../lib/kokebGameSdk";
import { useLang, LANG_CODE } from "../lib/useLang";
import TopBar from "./TopBar";
import { GlobeIcon } from "./icons";
import "./organs.css";

const TOLERANCE = 1.4;

const TEXT = {
  en: {
    title: "Human Body",
    subtitle: "Drag each organ to its place in the body.",
    bodyTitle: "Human body",
    language: "Language",
    organs: "Organs",
    progress: "Placed",
    instruction: "Drag an organ onto the body",
    correct: "Correct:",
    wrong: "Not there. Try another place.",
    hint: "Match the glowing organ shape.",
    completed: "All organs placed",
    reset: "Play again",
    remaining: "left",
  },
  am: {
    title: "የሰው አካል",
    subtitle: "እያንዳንዱን የውስጥ ክፍል በሰውነት ውስጥ ወዳለበት ቦታ ይጎትቱ።",
    bodyTitle: "የሰው አካል",
    language: "ቋንቋ",
    organs: "የውስጥ ክፍሎች",
    progress: "የተቀመጡ",
    instruction: "የውስጥ ክፍሉን ወደ ሰውነቱ ይጎትቱ",
    correct: "ትክክል፦",
    wrong: "እዚህ አይደለም። ሌላ ቦታ ይሞክሩ።",
    hint: "ከሚያበራው የአካል ቅርጽ ጋር ያዛምዱ።",
    completed: "ሁሉም ክፍሎች ተቀምጠዋል",
    reset: "እንደገና ይጫወቱ",
    remaining: "ቀሪ",
  },
  om: {
    title: "Qaama Namaa",
    subtitle: "Qaama keessaa tokkoon tokkoon isaa bakka isaa irratti harkisi.",
    bodyTitle: "Qaama namaa",
    language: "Afaan",
    organs: "Qaamolee",
    progress: "Kaa'aman",
    instruction: "Qaama tokko qaama namaa irratti harkisi",
    correct: "Sirrii:",
    wrong: "Bakka kana miti. Bakka biraa yaali.",
    hint: "Bifa qaamaa ifu wajjin wal-fakkisi.",
    completed: "Qaamoleen hundi kaa'ameera",
    reset: "Irra deebi'ii taphadhu",
    remaining: "hafe",
  },
};

export default function Organs({ onHome }) {
  const boardRef = useRef(null);
  const shelfRef = useRef(null);
  const rectRef = useRef(null); // board rect, measured once per drag
  const moveRaf = useRef(0);

  const [language, , cycleLang] = useLang();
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
    const r = rectRef.current || boardRef.current.getBoundingClientRect();

    const dx = x - (r.left + organ.target.x * r.width);
    const dy = y - (r.top + organ.target.y * r.height);

    return Math.hypot(dx, dy) <= organ.target.r * r.width * TOLERANCE;
  };

  const onDown = (e, organ) => {
    if (placed[organ.id]) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    rectRef.current = boardRef.current.getBoundingClientRect();
    const w = (organ.widthPct / 100) * rectRef.current.width;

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

    const x = e.clientX, y = e.clientY;
    cancelAnimationFrame(moveRaf.current);
    // At most one re-render per frame while dragging.
    moveRaf.current = requestAnimationFrame(() =>
      setDrag(d =>
        d && d.id === organ.id
          ? { ...d, x, y, over: isNear(organ, x, y) }
          : d
      )
    );
  };

  const onUp = (e, organ) => {
    if (drag?.id !== organ.id) return;

    cancelAnimationFrame(moveRaf.current);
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

  useEffect(() => {
    if (allDone) kokebGameSdk.saveProgress({ activityId: "organs" });
  }, [allDone]);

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

  const seatStyle = o => ({
    left: `${o.target.x * 100}%`,
    top: `${o.target.y * 100}%`,
    width: `${o.widthPct}%`,
    zIndex: o.zIndex,
  });

  return (
    <main className="organ-game" lang={language}>
      <TopBar lang={language} title={t.title} onBack={onHome} onHome={onHome}>
        <button type="button" className="round tool" onClick={cycleLang} aria-label={t.language} title={t.language}>
          <GlobeIcon /> <span>{LANG_CODE[language]}</span>
        </button>
      </TopBar>

      <section className="room">
        <div className="xray">
          <h2 className="xray-label">{t.bodyTitle}</h2>

          <div
            ref={boardRef}
            className={`body-stage${allDone ? " healed" : ""}`}
          >
            <img
              src={BODY_SVG_URL}
              alt={t.bodyTitle}
              className="body-image"
              fetchPriority="high"
              decoding="async"
              draggable="false"
            />

            {/* Empty seats use the same organ structures as the drag pieces */}
            {ORGANS.filter(o => !placed[o.id]).map(o => {
              const isHint = hintFor === o.id;
              const isSnap = active?.id === o.id && drag?.over;
              return (
                <div
                  key={`seat-${o.id}`}
                  className={`organ-seat${isHint ? " hint" : ""}${isSnap ? " snap" : ""}`}
                  style={seatStyle(o)}
                  aria-hidden="true"
                >
                  <img src={o.slotImg} alt="" draggable="false" />
                </div>
              );
            })}

            {ORGANS.filter(o => placed[o.id]).map(o => (
              <div
                key={o.id}
                className="placed-organ"
                style={seatStyle(o)}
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

        <aside className="side">
          <p className={`status ${mood}`} role="status" aria-live="polite">
            {bubble}
          </p>

          <div className="progress">
            <div className="progress-head">
              <span>{t.progress}</span>
              <strong>{placedCount} / {ORGANS.length}</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {allDone && (
            <div className="completion-card">
              <h3>{t.completed}</h3>
              <button type="button" className="reset-button" onClick={reset}>
                {t.reset}
              </button>
            </div>
          )}
        </aside>
      </section>

      {left.length > 0 && (
        <section className="counter">
          <div className="counter-heading">
            <h2>{t.organs}</h2>
            <p>{left.length} {t.remaining}</p>
          </div>

          <div className="shelf">
            {edge.l && (
              <button
                type="button"
                className="shelf-btn prev"
                aria-label="Previous"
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
                    <img src={o.img} alt="" decoding="async" draggable="false" />
                  </span>

                  <span className="organ-name">{nameOf(o)}</span>
                </button>
              ))}
            </div>

            {edge.r && (
              <button
                type="button"
                className="shelf-btn next"
                aria-label="Next"
                onClick={() => nudge(1)}
              >
                ›
              </button>
            )}
          </div>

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
    </main>
  );
}
