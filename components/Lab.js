
"use client";
import { useEffect, useRef, useState } from "react";
import { engines, engineList } from "../chemicalPhysical";
import { rasterize } from "../lib/raster";
import { makeFx } from "../lib/fx";
import { drawScene, drawFlask } from "../lib/scene";
import { objectName } from "../lib/locales";
import { GlobeIcon, VolumeIcon, VolumeOffIcon, ResetIcon, ChemicalIcon, PhysicalIcon } from "./icons";
import TopBar from "./TopBar";
import { ENGINE_ART } from "./art";
import { useLang, LANG_CODE } from "../lib/useLang";
import { getStarterObjects } from "../lib/starterObjects";
import { fetchRemoteObjects } from "../lib/remoteObjects";
import { kokebGameSdk } from "../lib/kokebGameSdk";

const W = 960, H = 540, BOX = { x: 330, y: 160, w: 300, h: 210 }, HOME = { x: 150, y: 268 };

const UI_LOCALE = {
  en: {
    code: "EN",
    title: "Science Lab",
    pick: "Pick an experiment",
    dragTool: tool => `Drag the ${tool.toLowerCase()} flask onto the object`,
    burning: "Watch what happens",
    observe: "Was this a chemical or a physical change?",
    chemical: "Chemical",
    physical: "Physical",
    yes: "Correct",
    tryAgain: "Not quite",
    again: "Run again",
    loadError: "This SVG could not be loaded.",
    emptyBefore: "No objects for ",
    emptyAfter: " yet.",
    soundAria: "Sound on/off",
    resetAria: "Start over",
    adminAria: "Admin",
    langAria: "Switch language"
  },
  am: {
    code: "አማ",
    title: "የሳይንስ ላብራቶሪ",
    pick: "ሙከራ ይምረጡ",
    dragTool: tool => `${tool} ፍላስኩን በነገሩ ላይ ይጎትቱ`,
    burning: "የሚፈጠረውን ይመልከቱ",
    observe: "ይህ ኬሚካላዊ ለውጥ ነው ወይስ አካላዊ?",
    chemical: "ኬሚካላዊ",
    physical: "አካላዊ",
    yes: "ትክክል",
    tryAgain: "ትክክል አይደለም",
    again: "እንደገና አሂድ",
    loadError: "ይህን SVG መጫን አልተቻለም።",
    emptyBefore: "ለ",
    emptyAfter: " እስካሁን ምንም ነገር የለም።",
    soundAria: "ድምጽ አብራ/አጥፋ",
    resetAria: "እንደገና ጀምር",
    adminAria: "አስተዳዳሪ",
    langAria: "ቋንቋ ቀይር"
  },
  om: {
    code: "OM",
    title: "Laaboraatoorii Saayinsii",
    pick: "Qorannoo filadhu",
    dragTool: tool => `Faalasii ${tool.toLowerCase()} wanta sana irra harkisi`,
    burning: "Waan uumamu ilaali",
    observe: "Jijjiiramni kun keemikaalaa moo fiizikaalaa?",
    chemical: "Keemikaalaa",
    physical: "Fiizikaalaa",
    yes: "Sirrii",
    tryAgain: "Sirrii miti",
    again: "Irra deebi'i",
    loadError: "SVG kana fe'uun hin danda'amne.",
    emptyBefore: "Wanti ",
    emptyAfter: " irratti qophaa'e hin jiru.",
    soundAria: "Sagalee banaa/cufaa",
    resetAria: "Irra deebi'i jalqabi",
    adminAria: "Admin",
    langAria: "Afaan jijjiiri"
  }
};

function applyEngineLang(eng, lang) {
  if (!eng) return;
  if (typeof eng.setLang === "function") eng.setLang(lang);
  else eng.lang = lang;
}

export default function Lab({ onHome }) {
  const [objects, setObjects] = useState([]);
  const [eid, setEid] = useState("burn");
  const [oid, setOid] = useState(null);
  const [phase, setPhase] = useState("act");
  const [sample, setSample] = useState(null);
  const [fb, setFb] = useState(null);
  const [wrong, setWrong] = useState(null);
  const [round, setRound] = useState(0);
  const [muted, setMuted] = useState(false);
  const [lang, , cycleLang] = useLang();
  const [view, setView] = useState("menu"); // menu: pick an experiment, play: run it

  const cv = useRef(null);
  const mutedRef = useRef(false);
  const objectAudioRef = useRef(null);

  const engine = engines[eid];
  applyEngineLang(engine, lang);

  const t = UI_LOCALE[lang] || UI_LOCALE.en;
  const list = objects.filter(o => o.engine === eid);
  const obj = list.find(o => o.id === oid) || list[0];

  mutedRef.current = muted;

  // Play the selected object's audio once.
  const playObjectAudio = audioUrl => {
    if (mutedRef.current || !audioUrl) return;

    // Stop the previous object's audio first.
    if (objectAudioRef.current) {
      objectAudioRef.current.pause();
      objectAudioRef.current.currentTime = 0;
    }

    const sound = new Audio(audioUrl);
    objectAudioRef.current = sound;

    sound.play().catch(error => {
      console.error("Could not play object audio:", error);
    });
  };

  // Engines keep their own copy of the language, so tell them whenever it changes.
  useEffect(() => {
    engineList.forEach(e => applyEngineLang(e, lang));
  }, [lang]);

  useEffect(() => {
    // Starter objects show at once; the Kokeb catalog replaces them when it answers.
    let alive = true;
    setObjects(getStarterObjects());
    fetchRemoteObjects().then(list => alive && list.length && setObjects(list));
    return () => { alive = false; };
  }, []);

  // Stop audio when the user turns mute on.
  useEffect(() => {
    if (muted && objectAudioRef.current) {
      objectAudioRef.current.pause();
      objectAudioRef.current.currentTime = 0;
    }
  }, [muted]);

  // Clean up audio when the component unmounts.
  useEffect(() => {
    return () => {
      if (objectAudioRef.current) {
        objectAudioRef.current.pause();
        objectAudioRef.current = null;
      }
    };
  }, []);

  // One simulation run: starts again whenever the engine, object or round changes.
  useEffect(() => {
    if (!obj || view !== "play") return;

    const cvEl = cv.current;
    const ctx = cvEl.getContext("2d");

    const dpr = Math.min(2, window.devicePixelRatio || 1);

    cvEl.width = W * dpr;
    cvEl.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    setPhase("act");
    setSample(null);
    setFb(null);

    let alive = true;
    let raf = 0;
    let inst = null;
    let drag = null;
    let hold = 0;
    let time = 0;
    let last = 0;
    let ph = "act";

    const fx = makeFx();

    const flask = {
      x: HOME.x,
      y: HOME.y,
      tx: HOME.x,
      ty: HOME.y,
      rot: 0
    };

    const setP = p => {
      ph = p;
      setPhase(p);
    };

    rasterize(obj.svg, BOX.w, BOX.h)
      .then(src => {
        if (!alive) return;

        inst = engine.create({
          src,
          box: BOX,
          fx
        });

        if (typeof inst?.setLang === "function") {
          inst.setLang(lang);
        }
      })
      .catch(() => {
        setFb({
          ok: false,
          text: t.loadError
        });
      });

    const over = () =>
      flask.x > BOX.x - 20 &&
      flask.x < BOX.x + BOX.w + 20 &&
      flask.y > BOX.y - 30 &&
      flask.y < BOX.y + BOX.h + 20;

    const pt = e => {
      const r = cvEl.getBoundingClientRect();

      return {
        x: (e.clientX - r.left) * W / r.width,
        y: (e.clientY - r.top) * H / r.height
      };
    };

    const onFlask = p =>
      p.x > flask.x - 60 &&
      p.x < flask.x + 60 &&
      p.y > flask.y - 55 &&
      p.y < flask.y + 140;

    const apply = (x, y) => {
      if (ph !== "act" || !inst) return;

      inst.apply(x, y);

      flask.tx = x;
      flask.ty = y;

      hold = 1.4;

      setP("burning");
    };

    const toObserve = () => {
      if (engine.sample === "object") {
        setSample(obj.svg);
      } else {
        const sc = document.createElement("canvas");

        sc.width = 300;
        sc.height = 210;

        sc.getContext("2d").drawImage(
          cvEl,
          BOX.x * dpr,
          BOX.y * dpr,
          BOX.w * dpr,
          BOX.h * dpr,
          0,
          0,
          300,
          210
        );

        setSample(sc.toDataURL());
      }

      setP("observe");
    };

    const down = e => {
      if (ph !== "act") return;

      const p = pt(e);

      if (!onFlask(p)) return;

      drag = {
        gx: p.x - flask.x,
        gy: p.y - flask.y
      };

      cvEl.setPointerCapture(e.pointerId);
    };

    const move = e => {
      const p = pt(e);

      if (drag) {
        flask.x = p.x - drag.gx;
        flask.y = p.y - drag.gy;
      } else {
        cvEl.style.cursor =
          ph === "act" && onFlask(p) ? "grab" : "default";
      }
    };

    const up = () => {
      if (!drag) return;

      drag = null;

      if (over()) {
        apply(flask.x, flask.y);
      } else {
        flask.tx = HOME.x;
        flask.ty = HOME.y;
      }
    };

    const key = e => {
      if (
        (e.key === "Enter" || e.key === " ") &&
        ph === "act"
      ) {
        e.preventDefault();

        apply(
          BOX.x + BOX.w / 2,
          BOX.y + BOX.h * 0.8
        );
      }
    };

    cvEl.addEventListener("pointerdown", down);
    cvEl.addEventListener("pointermove", move);
    cvEl.addEventListener("pointerup", up);
    cvEl.addEventListener("pointercancel", up);
    cvEl.addEventListener("keydown", key);

    const frame = t => {
      const dt = Math.min(
        0.05,
        (t - last) / 1000 || 0.016
      );

      last = t;
      time += dt;

      const k = 1 - Math.exp(-dt * 8);

      if (hold > 0) {
        hold -= dt;

        if (hold <= 0) {
          flask.tx = HOME.x;
          flask.ty = HOME.y;
        }
      }

      if (!drag) {
        flask.x += (flask.tx - flask.x) * k;
        flask.y += (flask.ty - flask.y) * k;
      }

      flask.rot += (
        ((drag && over()) || hold > 0 ? 0.6 : 0) -
        flask.rot
      ) * k;

      if (engine.tool.fire && Math.random() < 0.12) {
        fx.ember(flask.x, flask.y - 30);
      }

      if (inst && ph === "burning") {
        inst.update(dt);

        if (inst.done) {
          toObserve();
        }
      }

      fx.update(dt);

      drawScene(ctx, W, H);

      if (inst) {
        inst.draw(ctx);
      }

      if (drag && over()) {
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#ffd23f";

        ctx.strokeRect(
          BOX.x - 6,
          BOX.y - 6,
          BOX.w + 12,
          BOX.h + 12
        );

        ctx.setLineDash([]);
      }

      drawFlask(ctx, flask, engine.tool, time);

      fx.draw(ctx);

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;

      cancelAnimationFrame(raf);

      cvEl.removeEventListener("pointerdown", down);
      cvEl.removeEventListener("pointermove", move);
      cvEl.removeEventListener("pointerup", up);
      cvEl.removeEventListener("pointercancel", up);
      cvEl.removeEventListener("keydown", key);
    };
  }, [obj?.id, eid, round, view]);

  const classify = choice => {
    if (phase !== "observe") return;

    if (choice === engine.answer) {
      setPhase("done");
      setFb({
        ok: true,
        key: "why"
      });

      // Loaded on first win only, so it stays out of the starting bundle.
      import("canvas-confetti").then(m =>
        m.default({ particleCount: 90, spread: 70, origin: { y: 0.7 } })
      );
      kokebGameSdk.saveProgress({
        activityId: `${eid}:${obj?.id}`
      });
    } else {
      setWrong(choice);

      setFb({
        ok: false,
        key: "clue"
      });
    }
  };

  const dragSample = e => {
    if (phase !== "observe") return;

    e.preventDefault();

    const el = e.currentTarget;
    const r = el.getBoundingClientRect();

    const ox = e.clientX - r.left;
    const oy = e.clientY - r.top;

    const ghost = el.cloneNode(true);

    ghost.classList.add("ghost");
    ghost.style.height = r.height + "px";

    document.body.appendChild(ghost);

    const zs = [
      ...document.querySelectorAll("[data-zone]")
    ];

    const hit = (x, y) =>
      zs.find(z => {
        const b = z.getBoundingClientRect();

        return (
          x >= b.left &&
          x <= b.right &&
          y >= b.top &&
          y <= b.bottom
        );
      });

    const mv = ev => {
      ghost.style.left = ev.clientX - ox + "px";
      ghost.style.top = ev.clientY - oy + "px";

      const h = hit(ev.clientX, ev.clientY);

      zs.forEach(z => {
        z.classList.toggle("over", z === h);
      });
    };

    const end = ev => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);

      const h =
        ev.type === "pointerup"
          ? hit(ev.clientX, ev.clientY)
          : null;

      zs.forEach(z => {
        z.classList.remove("over");
      });

      ghost.remove();

      if (h) {
        classify(h.dataset.zone);
      }
    };

    mv(e);

    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  const pillText = {
    act: t.dragTool(engine.tool.label),
    burning: t.burning,
    observe: t.observe
  }[phase];

  const zoneClass = (c, base) =>
    `zone ${base}${
      phase === "done" && engine.answer === c
        ? " right"
        : ""
    }${wrong === c ? " shake" : ""}`;

  const fbText = fb
    ? (
        fb.key === "clue"
          ? engine.clue
          : engine.why
      )
    : "";

  return (
    <div className="wrap">
      <TopBar
        lang={lang}
        title={view === "menu" ? t.title : engine.label}
        onBack={view === "play" ? () => setView("menu") : onHome}
        onHome={onHome}
      >
        <button className="round tool" type="button" onClick={cycleLang} aria-label={t.langAria} title={t.langAria}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
        {view === "play" && (
          <>
            <button className="round tool" type="button" onClick={() => setMuted(m => !m)} aria-label={t.soundAria} title={t.soundAria}>
              {muted ? <VolumeOffIcon /> : <VolumeIcon />}
            </button>
            <button className="round tool" type="button" onClick={() => setRound(r => r + 1)} aria-label={t.resetAria} title={t.resetAria}>
              <ResetIcon />
            </button>
          </>
        )}
      </TopBar>

      {view === "menu" && (
        <section className="menu" aria-label={t.pick}>
          <h2 className="menu-title">{t.pick}</h2>
          <div className="menu-grid">
            {engineList.map(e => {
              applyEngineLang(e, lang);
              const Art = ENGINE_ART[e.id];
              return (
                <button
                  key={e.id}
                  type="button"
                  className={`exp exp-${e.id}`}
                  onClick={() => {
                    setEid(e.id);
                    setOid(null);
                    setView("play");
                  }}
                >
                  <span className="exp-art">{Art && <Art size={104} />}</span>
                  <span className="exp-name">{e.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {view === "play" && (
        <>
      <div className="things">
        {list.map(o => (
          <button
            key={o.id}
            type="button"
            className={`thing${o.id === obj?.id ? " on" : ""}`}
            onClick={() => {
              setOid(o.id);
              playObjectAudio(o.audio);
            }}
          >
            <img src={o.svg} alt="" decoding="async" />
            {objectName(o, lang)}
          </button>
        ))}
      </div>

      {obj ? (
        <>
          <div className="stagebox">
            <canvas
              ref={cv}
              tabIndex={0}
              aria-label="Lab bench. Press Enter to start the reaction."
            />

            {pillText && (
              <div className="pill">
                {pillText}
              </div>
            )}
          </div>

          <div
            className={`sorter${
              phase === "observe"
                ? ""
                : phase === "done"
                  ? " locked"
                  : " off"
            }`}
          >
            <div
              className="sample"
              onPointerDown={dragSample}
            >
              {sample ? (
                <img src={sample} alt="Result" />
              ) : (
                "?"
              )}
            </div>

            <button
              data-zone="chemical"
              type="button"
              className={zoneClass("chemical", "chem")}
              onClick={() => classify("chemical")}
              onAnimationEnd={() => setWrong(null)}
            >
              <ChemicalIcon />
              {t.chemical}
            </button>

            <button
              data-zone="physical"
              type="button"
              className={zoneClass("physical", "phys")}
              onClick={() => classify("physical")}
              onAnimationEnd={() => setWrong(null)}
            >
              <PhysicalIcon />
              {t.physical}
            </button>
          </div>

          <div
            className="fb"
            role="status"
            aria-live="polite"
          >
            {fb && (
              <>
                <b className={fb.ok ? "ok" : "bad"}>
                  {fb.ok ? t.yes : t.tryAgain}
                </b>

                <span>{fbText}</span>
              </>
            )}

            {phase === "done" && (
              <button
                className="btn"
                type="button"
                onClick={() => setRound(r => r + 1)}
              >
                {t.again}
              </button>
            )}
          </div>
        </>
      ) : (
        <p className="empty">
          {t.emptyBefore}
          {engine.label}
          {t.emptyAfter}
        </p>
      )}
        </>
      )}
    </div>
  );
}
