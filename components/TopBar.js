"use client";
import { BackIcon, HomeIcon } from "./icons";

const LABEL = {
  en: { back: "Back", home: "Home" },
  am: { back: "ተመለስ", home: "መነሻ" },
  om: { back: "Duubatti", home: "Mana" },
};

/** Back and Home on the left, the screen title in the middle, extra buttons on the right. */
export default function TopBar({ lang = "en", title, onBack, onHome, children }) {
  const l = LABEL[lang] || LABEL.en;
  return (
    <header className="bar">
      <div className="bar-nav">
        <button type="button" className="round back" onClick={onBack} aria-label={l.back} title={l.back}>
          <BackIcon />
        </button>
        <button type="button" className="round home" onClick={onHome} aria-label={l.home} title={l.home}>
          <HomeIcon />
        </button>
      </div>
      <h1 className="bar-title">{title}</h1>
      <div className="bar-tools">{children}</div>
    </header>
  );
}
