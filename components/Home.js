"use client";
import { FlaskArt, HeartArt } from "./art";
import { GlobeIcon, PlayIcon } from "./icons";
import { LANG_CODE, useLang } from "../lib/useLang";

const TEXT = {
  en: {
    title: "Science Lab",
    sub: "Pick a game and start exploring",
    lab: "Chemical or Physical?",
    labSub: "Try an experiment. What changed?",
    body: "Human Body",
    bodySub: "Drag each organ to its place.",
    play: "Play",
    lang: "Change language",
  },
  am: {
    title: "የሳይንስ ላብራቶሪ",
    sub: "ጨዋታ ይምረጡ እና ማሰስ ይጀምሩ",
    lab: "ኬሚካላዊ ወይስ አካላዊ?",
    labSub: "ሙከራ ይምረጡ። ምን ተቀየረ?",
    body: "የሰው አካል",
    bodySub: "እያንዳንዱን የውስጥ ክፍል ወደ ቦታው ይጎትቱ።",
    play: "ተጫወት",
    lang: "ቋንቋ ቀይር",
  },
  om: {
    title: "Laaboraatoorii Saayinsii",
    sub: "Taphni filadhuu qorachuu jalqabi",
    lab: "Keemikaalaa moo Fiizikaalaa?",
    labSub: "Qorannoo filadhu. Maaltu jijjiirame?",
    body: "Qaama Namaa",
    bodySub: "Qaama tokkoon tokkoon isaa bakka isaa irratti harkisi.",
    play: "Taphadhu",
    lang: "Afaan jijjiiri",
  },
};

export default function Home({ onPick }) {
  const [lang, , cycleLang] = useLang();
  const t = TEXT[lang] || TEXT.en;

  return (
    <main className="landing">
      <div className="home-top">
        <button type="button" className="pillbtn" onClick={cycleLang} aria-label={t.lang} title={t.lang}>
          <GlobeIcon /> <span>{LANG_CODE[lang]}</span>
        </button>
      </div>

      <div className="home-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="home-logo" src="./logo.webp" alt="Kokeb" width={112} height={112} />
        <h1>{t.title}</h1>
        <p>{t.sub}</p>
      </div>

      <nav className="home-games">
        <button type="button" className="game-card game-lab" onClick={() => onPick("lab")}>
          <span className="game-art"><FlaskArt /></span>
          <span className="game-name">{t.lab}</span>
          <span className="game-sub">{t.labSub}</span>
          <span className="game-go"><PlayIcon /> {t.play}</span>
        </button>
        <button type="button" className="game-card game-body" onClick={() => onPick("body")}>
          <span className="game-art"><HeartArt /></span>
          <span className="game-name">{t.body}</span>
          <span className="game-sub">{t.bodySub}</span>
          <span className="game-go"><PlayIcon /> {t.play}</span>
        </button>
      </nav>
    </main>
  );
}
