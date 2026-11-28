// FIZZ: bubbles of a new gas rise while the glass trembles.
export default {
  id: "fizz", label: "Fizz", icon: "🫧", answer: "chemical",
  why: "A new gas (the bubbles) was made. That’s a new substance.",
  clue: "Did a new gas appear that wasn’t there before?",
  svgHint: "A glass or jar, roughly centered, with the mix inside.",
  tool: { label: "Vinegar", color: "rgba(255,240,150,.6)", emoji: "🧪" },

  create({ src, box, fx }) {
    let t = 0, on = false, after = 0;
    return {
      get done() { return after > 1.5; },
      apply() { on = true; },
      update(dt) {
        if (!on) return;
        if (t < 6) { t += dt; for (let i = 0; i < 2; i++) fx.bubble(box.x + fx.rnd(80, box.w - 80), box.y + box.h - fx.rnd(10, 60)); }
        else after += dt;
      },
      draw(ctx) { ctx.drawImage(src, box.x + (on && t < 6 ? Math.sin(t * 40) * 1.2 : 0), box.y, box.w, box.h); }
    };
  }
};
