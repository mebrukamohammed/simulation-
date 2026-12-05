"use client";
import { useCallback, useEffect, useState } from "react";

export const LANG_ORDER = ["en", "am", "om"];
export const LANG_CODE = { en: "EN", am: "አማ", om: "OM" };
const KEY = "kokeb_science_lang";

/** The chosen language, shared by every screen and remembered between visits. */
export function useLang() {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (LANG_ORDER.includes(saved)) setLangState(saved);
    } catch {}
  }, []);

  const setLang = useCallback(next => {
    setLangState(prev => {
      const value = typeof next === "function" ? next(prev) : next;
      try { localStorage.setItem(KEY, value); } catch {}
      return value;
    });
  }, []);

  const cycleLang = useCallback(
    () => setLang(prev => LANG_ORDER[(LANG_ORDER.indexOf(prev) + 1) % LANG_ORDER.length]),
    [setLang]
  );

  return [lang, setLang, cycleLang];
}
