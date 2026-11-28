// MELT: the object squashes down and a puddle spreads. Still the same stuff.
import { withLocale } from "../lib/locales";

const meltMode = {
  id: "melt", label: "Melt", icon: "🧊", answer: "physical",
  why: "It’s still the same stuff in a new state. Cool it and it comes back.",
  clue: "If you cool it down, do you get the original back?",
  svgHint: "Ice, butter, chocolate, wax: one shape sitting on the bench.",
  tool: { label: "Heat", color: "rgba(239,68,68,.55)", emoji: "♨️" },

  create({ src, box, fx }) {
    let p = 0, on = false, after = 0;
    const cx = box.x + box.w / 2, base = box.y + box.h;
    return {
      get done() { return after > 1.2; },
      apply() { on = true; },
      update(dt) {
        if (!on) return;
        if (p < 1) { p = Math.min(1, p + dt / 5); if (Math.random() < .4) fx.vapor(cx + fx.rnd(-50, 50), base - box.h * (1 - .85 * p) - 8); }
        else after += dt;
      },
      draw(ctx) {
        if (p > 0) {
          ctx.fillStyle = "rgba(120,200,235,.85)"; ctx.beginPath();
          ctx.ellipse(cx, base - 5, 20 + box.w * .45 * p, 3 + 10 * p, 0, 0, 6.3); ctx.fill();
        }
        const h = box.h * (1 - .85 * p), w = box.w * (1 + .25 * p);
        ctx.globalAlpha = 1 - .35 * p; ctx.drawImage(src, cx - w / 2, base - h, w, h); ctx.globalAlpha = 1;
      }
    };
  }
};

export default withLocale(meltMode);