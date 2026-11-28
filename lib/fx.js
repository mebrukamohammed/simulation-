// Tiny particle system shared by all engines.
export function makeFx() {
  const parts = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const add = (k, x, y, vx, vy, life, r) => {
    if (parts.length < 1200) parts.push({ k, x, y, vx, vy, life, max: life, r, ph: Math.random() * 6 });
  };
  return {
    rnd,
    flame: (x, y) => add("f", x + rnd(-3, 3), y, rnd(-12, 12), rnd(-110, -50), rnd(.4, .8), rnd(4, 8)),
    smoke: (x, y) => add("s", x, y, rnd(-10, 10), rnd(-45, -20), rnd(2, 3.2), rnd(5, 9)),
    ember: (x, y) => add("e", x, y, rnd(-40, 40), rnd(-130, -60), rnd(1, 2), 1.8),
    vapor: (x, y) => add("v", x, y, rnd(-8, 8), rnd(-45, -25), rnd(1.5, 2.5), rnd(6, 12)),
    bubble: (x, y) => add("b", x, y, rnd(-10, 10), rnd(-80, -40), rnd(.8, 1.6), rnd(3, 7)),
    drop: (x, y) => add("d", x, y, rnd(-8, 8), rnd(120, 180), rnd(.5, .9), rnd(2, 3.5)),
    update(dt) {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.life -= dt;
        if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
        p.x += p.vx * dt + Math.sin(p.life * 9 + p.ph) * 8 * dt; p.y += p.vy * dt;
        if (p.k === "s" || p.k === "v") p.r += dt * 8;
      }
    },
    draw(ctx) {
      for (const p of parts) {
        const a = p.life / p.max;
        ctx.beginPath();
        if (p.k === "b") {
          ctx.strokeStyle = `rgba(255,255,255,${(a * .9).toFixed(2)})`; ctx.lineWidth = 1.5;
          ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.stroke(); continue;
        }
        ctx.fillStyle = p.k === "f" ? `rgba(255,${90 + 150 * a | 0},${20 + 40 * a | 0},${(a * .7).toFixed(2)})`
          : p.k === "s" ? `rgba(90,90,95,${(a * .35).toFixed(2)})`
          : p.k === "v" ? `rgba(255,255,255,${(a * .3).toFixed(2)})`
          : p.k === "d" ? `rgba(80,150,230,${a.toFixed(2)})`
          : `rgba(255,${60 + 150 * a | 0},40,${a.toFixed(2)})`;
        ctx.arc(p.x, p.y, p.k === "f" ? p.r * (.4 + .6 * a) : p.r, 0, 6.3); ctx.fill();
      }
    }
  };
}
