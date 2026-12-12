"use client";
import { useEffect, useState } from "react";
import { kokebGameSdk } from "../lib/kokebGameSdk";
import { watchMobileShell } from "../lib/mobileShell";

/** Starts the Kokeb SDK and shows the Kokeb logo until the profile is ready (or 2.5 s at most). */
export default function KokebBoot() {
  const [phase, setPhase] = useState("loading"); // loading -> leaving -> gone

  useEffect(() => watchMobileShell(), []);

  useEffect(() => {
    let alive = true;
    const t0 = performance.now();
    const ready = Promise.race([
      kokebGameSdk.init().catch(() => null),
      new Promise(r => setTimeout(r, 2500)),
    ]);
    ready.then(() => {
      if (!alive) return;
      // Short minimum so the logo never flashes.
      setTimeout(() => alive && setPhase("leaving"), Math.max(0, 400 - (performance.now() - t0)));
    });
    return () => { alive = false; };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`kokeb-loading${phase === "leaving" ? " fade-out" : ""}`}
      role="status"
      aria-label="Loading Science Lab"
      onTransitionEnd={() => phase === "leaving" && setPhase("gone")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="kokeb-loading-logo" src="./logo.webp" alt="Kokeb" width={140} height={140} fetchPriority="high" decoding="async" />
      <div className="kokeb-progress"><i /></div>
      <span className="kokeb-loading-text">Loading…</span>
    </div>
  );
}
