// The Kokeb phone app loads this page in the Unity player and pins every
// canvas to the screen. This lab is HTML, so that lock stretches the bench
// and parks the Chemical / Physical buttons on top of it. Put the page back
// in normal flow, and keep doing it while the app reapplies the lock.

const UNITY = "#unity-canvas, #unity-container, .unity-container, #unityContainer, #gameContainer, .webgl-content";
const CANVAS_LOCKS = ["position", "inset", "top", "right", "bottom", "left", "width", "height", "max-width", "max-height", "margin", "transform", "object-fit"];

function setImportant(el, prop, value) {
  if (el.style.getPropertyValue(prop) === value && el.style.getPropertyPriority(prop) === "important") return;
  el.style.setProperty(prop, value, "important");
}

export function releaseMobileShell() {
  if (document.querySelector(UNITY)) return;

  const injected = document.getElementById("kokeb-mobile-unity-portrait-style");
  if (injected) injected.disabled = true;

  const root = document.documentElement;
  const body = document.body;
  if (!body) return;

  setImportant(root, "overflow", "auto");
  setImportant(root, "height", "auto");
  setImportant(body, "overflow", "auto");
  setImportant(body, "height", "auto");
  setImportant(body, "min-height", "100dvh");

  document.querySelectorAll("canvas").forEach(canvas => {
    // Celebration canvas must stay a fixed overlay, or it stretches the page and cuts the game off.
    if (canvas.classList.contains("kokeb-confetti")) return;
    CANVAS_LOCKS.forEach(prop => {
      if (canvas.style.getPropertyValue(prop)) canvas.style.removeProperty(prop);
    });
  });
}

export function watchMobileShell() {
  let busy = false;
  const run = () => {
    if (busy) return;
    busy = true;
    try { releaseMobileShell(); }
    finally { busy = false; }
  };

  run();
  const obs = new MutationObserver(run);
  obs.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["style", "id", "class"],
  });
  return () => obs.disconnect();
}
