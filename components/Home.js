"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { GAME_ART, SUBJECT_ART } from "./art";
import { GlobeIcon, PlayIcon, BackIcon } from "./icons";
import { LANG_CODE, useLang } from "../lib/useLang";
import { GAMES, SUBJECTS, subjectById } from "../lib/subjects";

const TEXT = {
  en: {
    title: "Kokeb Simulation",
    sub: "Pick a subject, then explore a simulation",
    subjects: "Subjects",
    sims: "Simulations",
    play: "Play",
    soon: "Coming soon",
    soonSub: "New simulations are on the way.",
    count: n => (n === 1 ? "1 simulation" : `${n} simulations`),
    lang: "Change language",
    back: "Back to subjects",
    prev: "Previous",
    next: "Next",
  },
  am: {
    title: "ኮከብ ሲሙሌሽን",
    sub: "ትምህርት ይምረጡ፣ ከዚያ ሲሙሌሽን ያስሱ",
    subjects: "ትምህርቶች",
    sims: "ሲሙሌሽኖች",
    play: "ተጫወት",
    soon: "በቅርቡ",
    soonSub: "አዲስ ሲሙሌሽኖች በመምጣት ላይ ናቸው።",
    count: n => `${n} ሲሙሌሽን`,
    lang: "ቋንቋ ቀይር",
    back: "ወደ ትምህርቶች ተመለስ",
    prev: "ቀዳሚ",
    next: "ቀጣይ",
  },
  om: {
    title: "Kokeb Simulaashinii",
    sub: "Barnoota filadhu, sana booda simulaashinii qoradhu",
    subjects: "Barnootota",
    sims: "Simulaashinoota",
    play: "Taphadhu",
    soon: "Dhihoo dhufa",
    soonSub: "Simulaashinoonni haaraan karaa irratti jiru.",
    count: n => `${n} simulaashinii`,
    lang: "Afaan jijjiiri",
    back: "Gara barnoototaatti deebi'i",
    prev: "Duraa",
    next: "Itti aanu",
  },
};

function labelOf(map, lang) {
  return map?.[lang] || map?.en || "";
}

function HRow({ label, prevLabel, nextLabel, children }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ l: false, r: false });

  const updateEdge = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      l: el.scrollLeft > 4,
      r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateEdge();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(updateEdge);
    ro.observe(el);
    window.addEventListener("resize", updateEdge);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateEdge);
    };
  }, [children]);

  const nudge = dir =>
    ref.current?.scrollBy({
      left: dir * Math.min(ref.current.clientWidth * 0.75, 300),
      behavior: "smooth",
    });

  // Drag the row with a finger or the mouse. A short tap still opens the card.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const drag = { id: null, x: 0, scroll: 0, moved: false };

    const down = e => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag.id = e.pointerId;
      drag.x = e.clientX;
      drag.scroll = el.scrollLeft;
      drag.moved = false;
    };
    const move = e => {
      if (e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 8) return;
        drag.moved = true;
        el.classList.add("is-dragging");
        try { el.setPointerCapture(e.pointerId); } catch { /* already released */ }
      }
      el.scrollLeft = drag.scroll - dx;
    };
    const up = e => {
      if (e.pointerId !== drag.id) return;
      const moved = drag.moved;
      drag.id = null;
      el.classList.remove("is-dragging");
      if (!moved) return;
      const killClick = ev => {
        ev.preventDefault();
        ev.stopPropagation();
        el.removeEventListener("click", killClick, true);
      };
      el.addEventListener("click", killClick, true);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  const onWheel = e => {
    const el = ref.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="home-row">
      {edge.l && (
        <button type="button" className="home-row-btn home-row-btn--prev" aria-label={prevLabel} onClick={() => nudge(-1)}>
          ‹
        </button>
      )}
      <div
        className="home-games"
        ref={ref}
        onScroll={updateEdge}
        onWheel={onWheel}
        tabIndex={0}
        role="region"
        aria-label={label}
        aria-roledescription="carousel"
      >
        {children}
      </div>
      {edge.r && (
        <button type="button" className="home-row-btn home-row-btn--next" aria-label={nextLabel} onClick={() => nudge(1)}>
          ›
        </button>
      )}
    </div>
  );
}

export default function Home({ onPick, initialSubject = null, onSubjectChange }) {
  const [lang, , cycleLang] = useLang();
  const [subjectId, setSubjectId] = useState(initialSubject);
  const t = TEXT[lang] || TEXT.en;
  const subject = useMemo(() => subjectById(subjectId), [subjectId]);

  const openSubject = id => {
    setSubjectId(id);
    onSubjectChange?.(id);
  };
  const closeSubject = () => {
    setSubjectId(null);
    onSubjectChange?.(null);
  };

  return (
    <main className="landing">
      <div className="home-top">
        {subject ? (
          <button
            type="button"
            className="pillbtn pillbtn-back"
            onClick={closeSubject}
            aria-label={t.back}
            title={t.back}
          >
            <BackIcon /> <span>{t.subjects}</span>
          </button>
        ) : (
          <span />
        )}
        <button type="button" className="pillbtn" onClick={cycleLang} aria-label={t.lang} title={t.lang}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
      </div>

      <div className="home-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="home-logo" src="./logo.webp" alt="Kokeb" width={112} height={112} />
        <h1>{subject ? labelOf(subject.label, lang) : t.title}</h1>
        <p>{subject ? labelOf(subject.sub, lang) : t.sub}</p>
      </div>

      {!subject && (
        <HRow label={t.subjects} prevLabel={t.prev} nextLabel={t.next}>
          {SUBJECTS.map(s => {
            const Art = SUBJECT_ART[s.id];
            const n = s.games.length;
            return (
              <button
                key={s.id}
                type="button"
                className={`game-card game-subject game-${s.accent}`}
                onClick={() => openSubject(s.id)}
              >
                <span className="game-art">{Art && <Art />}</span>
                <span className="game-name">{labelOf(s.label, lang)}</span>
                <span className="game-sub">{labelOf(s.sub, lang)}</span>
                <span className="game-meta">{n > 0 ? t.count(n) : t.soon}</span>
                <span className="game-go"><PlayIcon /> {t.play}</span>
              </button>
            );
          })}
        </HRow>
      )}

      {subject && (
        <HRow label={t.sims} prevLabel={t.prev} nextLabel={t.next}>
          {subject.games.length === 0 && (
            <div className="soon-card" role="status">
              <strong>{t.soon}</strong>
              <p>{t.soonSub}</p>
            </div>
          )}
          {subject.games.map(gid => {
            const g = GAMES[gid];
            if (!g) return null;
            const Art = GAME_ART[gid];
            return (
              <button
                key={gid}
                type="button"
                className={`game-card game-${gid}`}
                onClick={() => onPick(gid)}
              >
                <span className="game-art">{Art && <Art />}</span>
                <span className="game-name">{labelOf(g.label, lang)}</span>
                <span className="game-sub">{labelOf(g.sub, lang)}</span>
                <span className="game-go"><PlayIcon /> {t.play}</span>
              </button>
            );
          })}
        </HRow>
      )}
    </main>
  );
}
