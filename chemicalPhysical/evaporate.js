// EVAPORATE: the liquid level drops from the top while vapor rises.
import { withLocale } from "../lib/locales";

const evaporateMode = {
  id: "evaporate", label: "Evaporate", icon: "☁️", answer: "physical", sample: "object",
  why: "Water turned into vapor, but it is still water. Cool it and it comes back.",
  clue: "Is the vapor still water?",
  svgHint: "Draw only the liquid (a puddle, water in a dish), not the container.",
  tool: { label: "Sun", color: "rgba(255,210,60,.6)", emoji: "☀️" },

  create({ src, box, fx }) {
    let p = 0, on = false, after = 0;
    return {
      get done() { return after > 1; },
      apply() { on = true; },
      update(dt) {
        if (!on) return;
        if (p < 1) { p = Math.min(1, p + dt / 7); if (Math.random() < .6) fx.vapor(box.x + fx.rnd(30, box.w - 30), box.y + box.h * p); }
        else after += dt;
      },
      draw(ctx) {
        if (p >= 1) return;
        const sy = src.height * p;
        ctx.drawImage(src, 0, sy, src.width, src.height - sy, box.x, box.y + box.h * p, box.w, box.h * (1 - p));
      }
    };
  }
};

export default withLocale(evaporateMode);