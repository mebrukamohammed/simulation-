"use client";
import { useEffect, useState } from "react";
import Home from "./Home";
import Lab from "./Lab";
import Organs from "./Organs";
import BuildAtom from "./sims/BuildAtom";
import Ethiopia from "./sims/Ethiopia";
import Circuit from "./sims/Circuit";
import { subjectById } from "../lib/subjects";

const GAME_VIEWS = ["lab", "body", "atom", "ethiopia", "circuit"];

/** Kokeb Simulation shell. Deep links: ?view=lab|body|atom or ?subject=chemistry */
export default function Shell() {
  const [view, setView] = useState("home");
  const [subject, setSubject] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("view");
    const s = params.get("subject");
    if (GAME_VIEWS.includes(v)) setView(v);
    else if (subjectById(s)) setSubject(s);
  }, []);

  /** Back from a game → subject folder (if known), else subject list */
  const goHome = () => setView("home");

  if (view === "lab") return <Lab onHome={goHome} />;
  if (view === "body") return <Organs onHome={goHome} />;
  if (view === "atom") return <BuildAtom onHome={goHome} />;
  if (view === "ethiopia") return <Ethiopia onHome={goHome} />;
  if (view === "circuit") return <Circuit onHome={goHome} />;
  return (
    <Home
      onPick={setView}
      initialSubject={subject}
      onSubjectChange={setSubject}
    />
  );
}
