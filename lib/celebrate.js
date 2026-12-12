/** Confetti that stays a fixed overlay. The phone shell strips canvas layout, so this canvas is marked and pinned. */

let shoot = null;

function pin(canvas) {
  canvas.classList.add("kokeb-confetti");
  canvas.setAttribute("aria-hidden", "true");
  const style = canvas.style;
  style.setProperty("position", "fixed", "important");
  style.setProperty("inset", "0", "important");
  style.setProperty("width", "100%", "important");
  style.setProperty("height", "100%", "important");
  style.setProperty("max-width", "100%", "important");
  style.setProperty("max-height", "100%", "important");
  style.setProperty("margin", "0", "important");
  style.setProperty("pointer-events", "none", "important");
  style.setProperty("z-index", "4000", "important");
}

function cannon() {
  if (shoot) return Promise.resolve(shoot);
  return import("canvas-confetti").then(({ default: confetti }) => {
    let canvas = document.querySelector("canvas.kokeb-confetti");
    if (!canvas) {
      canvas = document.createElement("canvas");
      document.body.appendChild(canvas);
    }
    pin(canvas);
    shoot = confetti.create(canvas, { resize: true, useWorker: false });
    return shoot;
  });
}

/** Burst over the given viewport points ({x,y} from 0 to 1). Does not grow the page. */
export function celebrate(origins = [{ x: 0.5, y: 0.35 }]) {
  return cannon().then(fire => {
    const canvas = document.querySelector("canvas.kokeb-confetti");
    if (canvas) pin(canvas);
    origins.forEach((origin, i) => {
      fire({
        particleCount: i === 0 ? 80 : 50,
        spread: 64,
        startVelocity: 32,
        origin,
        scalar: 0.9,
      });
    });
  });
}
