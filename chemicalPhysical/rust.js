// RUST: water drips on, then rust spots grow over the shape (time-lapse).
import { withLocale } from "../lib/locales";

const rustMode = {
  id: "rust", label: "Rust", icon: "🟠", answer: "chemical",
  why: "Iron and water made new stuff: rust. Rust is not iron any more.",
  clue: "Is rust the same as shiny iron?",
  svgHint: "A metal object: a nail, a bar, a key. Use a grey fill.",
  tool: { label: "Water", color: "rgba(80,150,230,.6)", emoji: "💧" },

  create({ src, box, fx }) {
    const W = src.width, H = src.height, ov = document.createElement("canvas"); ov.width = W; ov.height = H;
    const o = ov.getContext("2d");
    const spots = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 10 + Math.random() * 34, t: Math.random() * .7 }));
    let p = 0, on = false, after = 0, drip = 0;
    return {
      get done() { return after > 1.2; },
      apply() { on = true; },
      update(dt) {
        if (!on) return;
        if (p < 1) { p = Math.min(1, p + dt / 8); drip += dt; if (drip < 2 && Math.random() < .5) fx.drop(box.x + fx.rnd(20, box.w - 20), box.y - 30); }
        else after += dt;
      },
      draw(ctx) {
        o.clearRect(0, 0, W, H); o.globalCompositeOperation = "source-over"; o.drawImage(src, 0, 0);
        o.globalCompositeOperation = "source-atop";
        for (const s of spots) {
          const q = Math.max(0, Math.min(1, (p - s.t) / .4));
          if (q > 0) { o.fillStyle = `rgba(${160 - q * 30 | 0},${75 + q * 5 | 0},35,${.9 * q})`; o.beginPath(); o.arc(s.x, s.y, s.r * q * 1.6, 0, 6.3); o.fill(); }
        }
        ctx.drawImage(ov, box.x, box.y, box.w, box.h);
      }
    };
  }
};

export default withLocale(rustMode);