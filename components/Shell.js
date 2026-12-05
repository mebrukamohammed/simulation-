"use client";
import { useEffect, useState } from "react";
import Home from "./Home";
import Lab from "./Lab";
import Organs from "./Organs";

const VIEWS = ["home", "lab", "body"];

/** One page, three screens, so the packaged game works from any folder. ?view=lab or ?view=body opens a game directly. */
export default function Shell() {
  const [view, setView] = useState("home");

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (VIEWS.includes(v)) setView(v);
  }, []);

  const goHome = () => setView("home");
  if (view === "lab") return <Lab onHome={goHome} />;
  if (view === "body") return <Organs onHome={goHome} />;
  return <Home onPick={setView} />;
}
