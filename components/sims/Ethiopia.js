"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import TopBar from "../TopBar";
import { GlobeIcon, ResetIcon } from "../icons";
import { useLang, LANG_CODE } from "../../lib/useLang";
import { kokebGameSdk } from "../../lib/kokebGameSdk";
import { celebrate } from "../../lib/celebrate";
import {
  HERITAGE,
  PLACES,
  cities,
  heritageByPlace,
  assetUrl,
  placeById,
  shuffle,
  states,
} from "../../lib/sims/ethiopia.js";
import EthiopiaMap, { ETHIOPIA_MAP_VIEW } from "./EthiopiaMap";
import { REGION_SHAPES, shapeById } from "./regionShapes";
import "./ethiopia.css";

const TEXT = {
  en: {
    title: "Ethiopia",
    lang: "Language",
    reset: "Start over",
    regionsTitle: "Regions",
    regionsSub: "Drag each shape onto its outline. Hold it — it says its name.",
    drop: "Drag the shape onto the empty outline",
    crossClue: "St. George's church is carved as a cross. Fit each rock into the cross.",
    heritageTitle: "Heritage",
    heritageSub: "Piece together each World Heritage photo, find the place, then answer.",
    photoClue: "Drag each piece of the photo into its place.",
    cultural: "Cultural",
    natural: "Natural",
    play: "Play",
    state: "Regional state",
    city: "Chartered city",
    found: "Found in",
    leader: "Remember",
    quiz: "Quiz",
    next: "Next",
    again: "Play again",
    yes: "Yes!",
    no: "Not that one",
    doneRegions: "You placed all 14 places",
    enterTigray: "Tap Tigray to go inside and find its heritage.",
    tap: "Tap",
    inside: "You are in",
    out: "Back to the map",
    heritageOnMap: "Aksum is on the map.",
    credit: "Map: Wikimedia Commons, CC BY-SA",
    doneHeritage: "You finished the heritage trail",
    statesHead: "Regional states",
    citiesHead: "Chartered cities",
    of: "of",
  },
  am: {
    title: "ኢትዮጵያ",
    lang: "ቋንቋ",
    reset: "እንደገና ጀምር",
    regionsTitle: "ክልሎች",
    regionsSub: "እያንዳንዱን ቅርጽ ወደ ካርታው ጎትት። ስትይዘው ስሙን ይናገራል።",
    drop: "ቅርጹን ወደ ባዶው ካርታ ጎትት",
    crossClue: "የቅዱስ ጊዮርጊስ ቤተክርስቲያን በመስቀል ቅርጽ ተፈልፍላለች። ድንጋዮቹን አስተካክል።",
    heritageTitle: "ቅርስ",
    heritageSub: "የእያንዳንዱን የዓለም ቅርስ ሥዕል አስተካክል፣ ቦታውን አግኝ፣ ከዚያ መልስ።",
    photoClue: "የሥዕሉን ቁራጭ ወደ ቦታው ጎትት።",
    cultural: "ባህላዊ",
    natural: "ተፈጥሯዊ",
    play: "ተጫወት",
    state: "ክልል",
    city: "የቻርተር ከተማ",
    found: "የሚገኘው",
    leader: "አስታውስ",
    quiz: "ጥያቄ",
    next: "ቀጣይ",
    again: "እንደገና ይጫወቱ",
    yes: "ትክክል!",
    no: "ያ አይደለም",
    doneRegions: "14ቱን ቦታዎች አስቀምጠሃል",
    enterTigray: "ቅርሱን ለማግኘት ትግራይን ነካ።",
    tap: "ነካ",
    inside: "አሁን ውስጥ ነህ",
    out: "ወደ ካርታው ተመለስ",
    heritageOnMap: "አክሱም በካርታው ላይ ነው።",
    credit: "ካርታ፡ Wikimedia Commons, CC BY-SA",
    doneHeritage: "የቅርስ ጉዞውን ጨርሰሃል",
    statesHead: "ክልሎች",
    citiesHead: "የቻርተር ከተሞች",
    of: "ከ",
  },
  om: {
    title: "Itoophiyaa",
    lang: "Afaan",
    reset: "Irra deebi'i jalqabi",
    regionsTitle: "Naannolee",
    regionsSub: "Boca tokkoon tokkoon kaartaatti harkisi. Yommuu qabattee maqaan isaa dhagahama.",
    drop: "Boca kaarta duwwaa irratti kaa'i",
    crossClue: "Waldaan Qulqulluu Giwoorgisii fagee fakkaata. Dhagaa tokkoon tokkoon bakka isaa harkisi.",
    heritageTitle: "Aadaa",
    heritageSub: "Suuraa aadaa addunyaa tokkoon tokkoon walitti fidu, bakka isaa barbaadi, sana booda deebisi.",
    photoClue: "Cituu suuraa tokkoon tokkoon bakka isaa harkisi.",
    cultural: "Aadaa",
    natural: "Uumama",
    play: "Taphadhu",
    state: "Naannoo",
    city: "Magaalaa chaarterii",
    found: "Kan argamu",
    leader: "Yaadadhu",
    quiz: "Gaaffii",
    next: "Itti aanu",
    again: "Irra deebi'ii taphadhu",
    yes: "Sirrii!",
    no: "Isa kana miti",
    doneRegions: "Bakkeewwan 14 hunda kaartaatti kaa'e",
    enterTigray: "Aadaa isaa argachuuf Tigraay tuqi.",
    tap: "Tuqi",
    inside: "Amma keessa jirta",
    out: "Gara kaartaatti deebi'i",
    heritageOnMap: "Aksuum kaartaarra jira.",
    credit: "Kaartaa: Wikimedia Commons, CC BY-SA",
    doneHeritage: "Daandii aadaa xumurte",
    statesHead: "Naannolee",
    citiesHead: "Magaalota chaarterii",
    of: "keessaa",
  },
};

const CROSS_PARTS = ["north", "west", "hub", "east", "south"];

function txt(bag, lang) {
  return bag?.[lang] || bag?.en || "";
}

function clientToSvg(svg, x, y) {
  const ctm = svg.getScreenCTM();
  if (!ctm) return null;
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  return pt.matrixTransform(ctm.inverse());
}

/** The held shape covers its outline when the finger or enough of the shape sits inside it. */
function shapeCoversTarget(svg, path, drag, clientX, clientY) {
  const inside = (x, y) => {
    const pt = clientToSvg(svg, x, y);
    return Boolean(pt && path.isPointInFill(pt));
  };
  if (inside(clientX, clientY)) return true;
  const shape = shapeById(drag.id);
  const box = shape?.box?.split(/[\s,]+/).map(Number);
  if (!box || box.length < 4 || !box[2] || !box[3] || !path.getTotalLength) return false;
  const [minX, minY, bw, bh] = box;
  const len = path.getTotalLength();
  let count = 0;
  const samples = 16;
  for (let i = 0; i < samples; i++) {
    const pt = path.getPointAtLength(((i + 0.5) / samples) * len);
    const x = drag.x - drag.w / 2 + ((pt.x - minX) / bw) * drag.w;
    const y = drag.y - drag.h / 2 + ((pt.y - minY) / bh) * drag.h;
    if (inside(x, y)) count += 1;
  }
  return count >= 5;
}

function CrossPuzzle({ order, placed, onPlace, onMiss, miss, noLabel }) {
  const boardRef = useRef(null);
  const [drag, setDrag] = useState(null);
  const left = order.filter(id => !placed[id]);

  const down = (e, id) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id, x: e.clientX, y: e.clientY });
  };
  const move = (e, id) => {
    if (drag?.id !== id) return;
    setDrag({ id, x: e.clientX, y: e.clientY });
  };
  const up = (e, id) => {
    if (drag?.id !== id) return;
    setDrag(null);
    const slot = boardRef.current?.querySelector(`[data-part="${id}"]`);
    const box = slot?.getBoundingClientRect();
    const hit = box && e.clientX >= box.left - 8 && e.clientX <= box.right + 8 && e.clientY >= box.top - 8 && e.clientY <= box.bottom + 8;
    if (!hit) {
      onMiss();
      return;
    }
    onPlace(id);
  };

  return (
    <>
      <div className="eth-cross" ref={boardRef}>
        {CROSS_PARTS.map(id => (
          <span key={id} data-part={id} className={`eth-cross-slot ${id}${placed[id] ? " filled" : ""}${drag?.id === id ? " hot" : ""}`} />
        ))}
      </div>
      <div className="eth-cross-tray">
        {left.map(id => (
          <button
            key={id}
            type="button"
            className={`eth-rock ${id}${drag?.id === id ? " lifted" : ""}`}
            onPointerDown={e => down(e, id)}
            onPointerMove={e => move(e, id)}
            onPointerUp={e => up(e, id)}
            onPointerCancel={() => setDrag(null)}
          />
        ))}
      </div>
      <p className="eth-fb" role="status">{miss && <span className="bad">{noLabel}</span>}</p>
      {drag && <div className={`eth-rock ghost ${drag.id}`} style={{ left: drag.x, top: drag.y }} aria-hidden="true" />}
    </>
  );
}

const PHOTO_PARTS = [0, 1, 2, 3];

function PhotoPuzzle({ src, onDone, onMiss, miss, noLabel }) {
  const boardRef = useRef(null);
  const [order] = useState(() => {
    const next = shuffle(PHOTO_PARTS);
    return next.every((n, i) => n === i) ? [1, 0, 3, 2] : next;
  });
  const [placed, setPlaced] = useState({});
  const [drag, setDrag] = useState(null);
  const left = order.filter(id => placed[id] == null);
  const paint = { backgroundImage: `url("${assetUrl(src)}")` };

  const down = (e, id) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id, x: e.clientX, y: e.clientY });
  };
  const move = (e, id) => {
    if (drag?.id !== id) return;
    setDrag({ id, x: e.clientX, y: e.clientY });
  };
  const up = (e, id) => {
    if (drag?.id !== id) return;
    setDrag(null);
    const slot = boardRef.current?.querySelector(`[data-slot="${id}"]`);
    const box = slot?.getBoundingClientRect();
    const hit = box && e.clientX >= box.left - 10 && e.clientX <= box.right + 10 && e.clientY >= box.top - 10 && e.clientY <= box.bottom + 10;
    if (!hit) {
      onMiss();
      return;
    }
    const next = { ...placed, [id]: true };
    setPlaced(next);
    if (PHOTO_PARTS.every(part => next[part])) onDone();
  };

  return (
    <>
      <div className="eth-photo" ref={boardRef} style={{ "--photo": `url("${assetUrl(src)}")` }}>
        {PHOTO_PARTS.map(id => (
          <span key={id} data-slot={id} className={`eth-photo-slot${placed[id] ? ` filled t${id}` : ""}${drag?.id === id ? " hot" : ""}`} />
        ))}
      </div>
      <div className="eth-photo-tray">
        {left.map(id => (
          <button
            key={id}
            type="button"
            className={`eth-tile t${id}${drag?.id === id ? " lifted" : ""}`}
            style={paint}
            aria-label={`Piece ${id + 1}`}
            onPointerDown={e => down(e, id)}
            onPointerMove={e => move(e, id)}
            onPointerUp={e => up(e, id)}
            onPointerCancel={() => setDrag(null)}
          />
        ))}
      </div>
      <p className="eth-fb" role="status">{miss && <span className="bad">{noLabel}</span>}</p>
      {drag && <div className={`eth-tile ghost t${drag.id}`} style={{ ...paint, left: drag.x, top: drag.y }} aria-hidden="true" />}
    </>
  );
}

function RegionGlyph({ id }) {
  const shape = shapeById(id);
  if (!shape) return null;
  return (
    <svg viewBox={shape.box} aria-hidden="true">
      <path d={shape.d} fill={shape.color} />
    </svg>
  );
}

function BoardMap({ placed, hintId, mapRef, className, onEnter, enterLabel, tapLabel, markers, children }) {
  return (
    <div className={`eth-map${className ? ` ${className}` : ""}`} ref={mapRef}>
      <svg className="eth-svg eth-fills" viewBox={ETHIOPIA_MAP_VIEW} aria-hidden="true">
        {REGION_SHAPES.map(shape => {
          const hot = Boolean(onEnter) && shape.id === "tigray";
          return (
            <path
              key={shape.id}
              data-region={shape.id}
              d={shape.d}
              fill={shape.color}
              fillOpacity={placed?.[shape.id] ? 1 : hintId === shape.id ? 0.38 : 0}
              stroke={hot ? "#ffd23f" : hintId === shape.id ? shape.color : "none"}
              strokeWidth={hot ? 2.2 : hintId === shape.id ? 1.3 : 0}
              className={hot ? "eth-hot" : undefined}
            />
          );
        })}
      </svg>
      <EthiopiaMap />
      {markers}
      {onEnter && (
        <button type="button" className="eth-enter" aria-label={enterLabel} onClick={onEnter}>
          <span className="eth-tap">{tapLabel}</span>
        </button>
      )}
      {children}
    </div>
  );
}

function MapPin({ place }) {
  if (!place) return null;
  return (
    <BoardMap placed={{ [place.id]: true }}>
      <span className="eth-pin" style={{ left: `${place.x}%`, top: `${place.y}%` }} />
    </BoardMap>
  );
}

export default function Ethiopia({ onHome }) {
  const [lang, , cycleLang] = useLang();
  const t = TEXT[lang] || TEXT.en;
  const [screen, setScreen] = useState("menu");
  const [order, setOrder] = useState(() => shuffle(PLACES));
  const [placedIds, setPlacedIds] = useState({});
  const [drag, setDrag] = useState(null);
  const [miss, setMiss] = useState(false);
  const mapRef = useRef(null);
  const dragRef = useRef(null);
  const endDragRef = useRef(() => {});
  const [siteIdx, setSiteIdx] = useState(0);
  const [phase, setPhase] = useState("photo");
  const [quizPick, setQuizPick] = useState(null);
  const [crossOrder, setCrossOrder] = useState(() => shuffle(CROSS_PARTS));
  const [crossPlaced, setCrossPlaced] = useState({});
  const [regionSites, setRegionSites] = useState(null);
  const [returnTo, setReturnTo] = useState("menu");
  const [focusId, setFocusId] = useState(null);
  const [foundSites, setFoundSites] = useState({});
  const [zoomId, setZoomId] = useState(null);
  const zoomTimer = useRef(null);

  const trail = regionSites || HERITAGE;
  const site = trail[siteIdx];
  const region = placeById(site?.placeId);
  const focus = placeById(focusId);

  useEffect(() => () => clearTimeout(zoomTimer.current), []);
  const say = name => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(name);
    voice.lang = lang === "am" ? "am-ET" : lang === "om" ? "om-ET" : "en-US";
    voice.rate = 0.9;
    window.speechSynthesis.speak(voice);
  };

  const resetRegions = () => {
    dragRef.current = null;
    setOrder(shuffle(PLACES));
    setPlacedIds({});
    setDrag(null);
    setMiss(false);
    setScreen("regions");
  };

  const beginSite = index => {
    setSiteIdx(index);
    setCrossOrder(shuffle(CROSS_PARTS));
    setCrossPlaced({});
    setPhase("photo");
    setQuizPick(null);
    setScreen("heritage");
  };

  const openSite = index => {
    setRegionSites(null);
    setReturnTo("menu");
    setFocusId(null);
    beginSite(index);
  };

  const enterRegion = id => {
    const sites = heritageByPlace(id);
    if (!sites.length) return;
    setZoomId(id);
    clearTimeout(zoomTimer.current);
    zoomTimer.current = setTimeout(() => {
      setRegionSites(sites);
      setReturnTo("map");
      setFocusId(id);
      setZoomId(null);
      beginSite(0);
    }, 480);
  };

  endDragRef.current = (clientX, clientY) => {
    const current = dragRef.current;
    if (!current) return;
    dragRef.current = null;
    setDrag(null);
    if (clientX == null || !mapRef.current) return;
    const svg = mapRef.current.querySelector(".eth-fills");
    const path = svg?.querySelector(`[data-region="${current.id}"]`);
    if (!svg || !path || !shapeCoversTarget(svg, path, current, clientX, clientY)) {
      setMiss(true);
      setTimeout(() => setMiss(false), 500);
      return;
    }
    setPlacedIds(prev => {
      const next = { ...prev, [current.id]: true };
      if (Object.keys(next).length === PLACES.length) {
        celebrate([{ x: 0.5, y: 0.3 }]);
        kokebGameSdk.saveProgress({ activityId: "ethiopia:regions" });
      }
      return next;
    });
  };

  useEffect(() => {
    const move = e => {
      const current = dragRef.current;
      if (!current) return;
      if (e.cancelable) e.preventDefault();
      const next = { ...current, x: e.clientX, y: e.clientY };
      dragRef.current = next;
      setDrag(next);
    };
    const up = e => endDragRef.current(e.clientX, e.clientY);
    const cancel = () => endDragRef.current(null);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
    };
  }, []);

  const onPlaceDown = (e, p) => {
    if (placedIds[p.id] || dragRef.current) return;
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* window listeners still follow the pointer */ }
    const slot = mapRef.current?.querySelector(`[data-region="${p.id}"]`)?.getBoundingClientRect();
    const next = {
      id: p.id,
      x: e.clientX,
      y: e.clientY,
      w: Math.max(slot?.width || 88, 48),
      h: Math.max(slot?.height || 88, 48),
    };
    dragRef.current = next;
    setDrag(next);
    setMiss(false);
    say(txt(p.name, lang));
  };

  const answerQuiz = index => {
    if (quizPick !== null) return;
    setQuizPick(index);
    if (index === site.quiz.answer) {
      celebrate([{ x: 0.5, y: 0.35 }]);
      kokebGameSdk.saveProgress({ activityId: `ethiopia:heritage:${site.id}` });
      return;
    }
    setTimeout(() => setQuizPick(null), 700);
  };

  const nextSite = () => {
    if (siteIdx + 1 >= trail.length) {
      if (returnTo === "map") {
        setFoundSites(prev => ({ ...prev, [site.id]: true }));
        setScreen("regions");
        celebrate([{ x: 0.5, y: 0.28 }]);
        return;
      }
      setScreen("heritage-done");
      return;
    }
    beginSite(siteIdx + 1);
  };

  const goBack = () => {
    if (screen === "menu") onHome();
    else if (screen === "heritage" && returnTo === "map") setScreen("regions");
    else setScreen("menu");
  };

  const placedCount = Object.keys(placedIds).length;
  const progress = screen === "regions"
    ? placedCount / PLACES.length
    : (siteIdx + (phase === "cross" || phase === "photo" ? 0 : 1)) / trail.length;
  const dragging = PLACES.find(p => p.id === drag?.id);
  const heritagePins = HERITAGE.filter(item => foundSites[item.id]).map(item => {
    const spot = item.pin || placeById(item.placeId);
    if (!spot) return null;
    return (
      <button
        key={item.id}
        type="button"
        className="eth-heritage-pin"
        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
        aria-label={txt(item.spot, lang)}
        onClick={() => enterRegion(item.placeId)}
      >
        <img src={assetUrl(item.image)} alt="" />
      </button>
    );
  });

  const title = screen === "regions"
    ? t.regionsTitle
    : screen.startsWith("heritage") && returnTo === "map" && focus
      ? txt(focus.name, lang)
      : screen.startsWith("heritage")
        ? t.heritageTitle
        : t.title;

  const regionList = useMemo(() => states(), []);
  const cityList = useMemo(() => cities(), []);

  return (
    <div className="eth-wrap">
      <TopBar lang={lang} title={title} onBack={goBack} onHome={onHome}>
        <button className="round tool" type="button" onClick={cycleLang} aria-label={t.lang}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
        {screen !== "menu" && (
          <button className="round tool" type="button" onClick={() => (screen === "regions" ? resetRegions() : returnTo === "map" ? beginSite(0) : openSite(0))} aria-label={t.reset}>
            <ResetIcon />
          </button>
        )}
      </TopBar>

      {screen === "menu" && (
        <div className="eth-menu">
          <div className="eth-choices">
            <button type="button" className="eth-card eth-states" onClick={resetRegions}>
              <span className="media" aria-hidden="true">
                <BoardMap placed={{ tigray: true, amhara: true, afar: true, somali: true, oromia: true }} />
              </span>
              <h2>{t.regionsTitle}</h2>
              <p>{t.regionsSub}</p>
            </button>
            <button type="button" className="eth-card eth-heritage" onClick={() => openSite(0)}>
              <span className="media">
                <img src="./heritage/lalibela.jpg" alt="" />
              </span>
              <h2>{t.heritageTitle}</h2>
              <p>{t.heritageSub}</p>
            </button>
          </div>
        </div>
      )}

      {screen === "regions" && placedCount < PLACES.length && (
        <>
          <div className="eth-progress" aria-hidden="true"><b style={{ width: `${progress * 100}%` }} /></div>
          <p className="eth-clue">{dragging ? txt(dragging.name, lang) : t.drop}</p>
          <div className="eth-stage">
            <div className="eth-map-col">
              <BoardMap placed={placedIds} hintId={drag?.id} mapRef={mapRef} />
              <p className="eth-credit">{t.credit}</p>
            </div>
            <div className="eth-side">
              {order.filter(p => !placedIds[p.id]).map(p => (
                <button
                  key={p.id}
                  type="button"
                  className={`eth-piece${drag?.id === p.id ? " lifted" : ""}`}
                  aria-label={txt(p.name, lang)}
                  onPointerDown={e => onPlaceDown(e, p)}
                >
                  <RegionGlyph id={p.id} />
                </button>
              ))}
            </div>
          </div>
          <p className="eth-fb" role="status">{miss && <span className="bad">{t.no}</span>}</p>
          {dragging && (
            <div className="eth-hold" style={{ left: drag.x, top: drag.y, width: drag.w, height: drag.h }} aria-hidden="true">
              <span>{txt(dragging.name, lang)}</span>
              <RegionGlyph id={dragging.id} />
            </div>
          )}
        </>
      )}

      {screen === "regions" && placedCount === PLACES.length && (
        <div className="eth-done">
          <p className="eth-clue">{foundSites.aksum ? t.heritageOnMap : t.enterTigray}</p>
          <BoardMap
            placed={placedIds}
            className={zoomId === "tigray" ? "zoom-tigray" : ""}
            onEnter={foundSites.aksum ? undefined : () => enterRegion("tigray")}
            enterLabel={t.enterTigray}
            tapLabel={t.tap}
            markers={heritagePins}
          />
          <h3>{t.statesHead} ({regionList.length})</h3>
          <div>{regionList.map(p => <span key={p.id} className="eth-chip">{txt(p.name, lang)}</span>)}</div>
          <h3>{t.citiesHead} ({cityList.length})</h3>
          <div>{cityList.map(p => <span key={p.id} className="eth-chip">{txt(p.name, lang)}</span>)}</div>
          <div className="eth-actions">
            <button type="button" className="btn" onClick={resetRegions}>{t.again}</button>
          </div>
        </div>
      )}

      {screen === "heritage" && site && (
        <>
          <div className="eth-progress" aria-hidden="true"><b style={{ width: `${(siteIdx / trail.length) * 100}%` }} /></div>
          {returnTo === "map" && focus && (
            <div className="eth-inside">
              <div className="eth-inside-mark"><RegionGlyph id={focus.id} /></div>
              <p className="eth-meta">{t.inside} {txt(focus.name, lang)}</p>
            </div>
          )}
          <p className="eth-meta">{siteIdx + 1} {t.of} {trail.length} · {site.kind === "natural" ? t.natural : t.cultural}</p>
          <p className="eth-clue">{phase === "cross" ? t.crossClue : phase === "photo" ? t.photoClue : txt(site.clue, lang)}</p>

          {phase === "cross" && (
            <CrossPuzzle
              order={crossOrder}
              placed={crossPlaced}
              miss={miss}
              noLabel={t.no}
              onMiss={() => {
                setMiss(true);
                setTimeout(() => setMiss(false), 500);
              }}
              onPlace={id => {
                const next = { ...crossPlaced, [id]: true };
                setCrossPlaced(next);
                if (CROSS_PARTS.every(part => next[part])) {
                  celebrate([{ x: 0.5, y: 0.32 }]);
                  setPhase("photo");
                }
              }}
            />
          )}

          {phase === "photo" && (
            <PhotoPuzzle
              key={site.id}
              src={assetUrl(site.image)}
              miss={miss}
              noLabel={t.no}
              onMiss={() => {
                setMiss(true);
                setTimeout(() => setMiss(false), 500);
              }}
              onDone={() => {
                celebrate([{ x: 0.5, y: 0.32 }]);
                setPhase("place");
              }}
            />
          )}

          {phase === "place" && (
            <div className="eth-place">
              <h2>{txt(site.spot, lang)}</h2>
              <img className="eth-photo-full" src={assetUrl(site.image)} alt={txt(site.spot, lang)} width={960} height={720} />
              <p className="eth-credit">{site.credit}</p>
              <MapPin place={region} />
              <p className="eth-credit">{t.credit}</p>
              <p><b>{t.found}:</b> {txt(region?.name, lang)}</p>
              <p><b>{t.leader}:</b> {txt(site.leader, lang)}</p>
              <div className="eth-actions">
                <button type="button" className="btn" onClick={() => setPhase("quiz")}>{t.quiz}</button>
              </div>
            </div>
          )}

          {phase === "quiz" && (
            <div>
              <p className="eth-clue">{txt(site.quiz.q, lang)}</p>
              <div className="eth-quiz">
                {site.quiz.options.map((opt, i) => {
                  const mark = quizPick === null ? "" : i === quizPick ? (i === site.quiz.answer ? " ok" : " bad") : "";
                  return (
                    <button key={opt.en} type="button" className={`eth-opt${mark}`} onClick={() => answerQuiz(i)}>
                      {txt(opt, lang)}
                    </button>
                  );
                })}
              </div>
              {quizPick === site.quiz.answer && (
                <div className="eth-actions">
                  <p className="eth-fb"><span className="ok">{t.yes}</span></p>
                  <button type="button" className="btn" onClick={nextSite}>{returnTo === "map" && siteIdx + 1 >= trail.length ? t.out : t.next}</button>
                </div>
              )}
              {quizPick !== null && quizPick !== site.quiz.answer && (
                <p className="eth-fb"><span className="bad">{t.no}</span></p>
              )}
            </div>
          )}
        </>
      )}

      {screen === "heritage-done" && (
        <div className="eth-done">
          <p className="eth-clue">{t.doneHeritage}</p>
          <div className="eth-actions">
            <button type="button" className="btn" onClick={() => openSite(0)}>{t.again}</button>
          </div>
        </div>
      )}
    </div>
  );
}
