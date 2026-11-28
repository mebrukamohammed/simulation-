// BURN: the object's SVG pixels become a grid of cells. Fire spreads cell to cell.
import { withLocale } from "../lib/locales";
const DIRS = [[1, 0, 1], [-1, 0, 1], [0, -1, 1.8], [0, 1, .5]]; // fire climbs faster than it falls

const HUD = {
  en: (active, quiet) => `LAB // BURN  ACTIVE:${String(active).padStart(3, "0")}  T:${quiet.toFixed(1)}s`,
  am: (active, quiet) => `ላብ // ማቃጠል  ንቁ:${String(active).padStart(3, "0")}  ጊዜ:${quiet.toFixed(1)}s`,
  om: (active, quiet) => `LAABII // GUBUU  SOCHII:${String(active).padStart(3, "0")}  Y:${quiet.toFixed(1)}s`
};

const burnMode = {
  id: "burn",
  label: "Burn", icon: "🔥", answer: "chemical",
  why: "New stuff was made: ash and smoke. It can’t turn back.",
  clue: "Can ash turn back into the original?",
  svgHint: "Any flat shape: paper, cloth, a leaf, wood.",
  tool: { label: "Fire", color: "rgba(255,150,40,.6)", fire: true },

  create({ src, box, fx }) {
    const CS = 6, GW = Math.ceil(box.w / CS), GH = Math.ceil(box.h / CS), N = GW * GH, S = src.width / box.w;
    const d = src.getContext("2d").getImageData(0, 0, src.width, src.height).data;
    // cell state: 0 intact, 1 burning, 2 char, 3 ash, 4 empty (outside the shape)
    const st = new Uint8Array(N), tm = new Float32Array(N), du = new Float32Array(N),
          nz = new Float32Array(N), heat = new Float32Array(N), col = new Uint8Array(N * 3);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const i = y * GW + x, sx = Math.min(src.width - 1, ((x + .5) * CS * S) | 0), sy = Math.min(src.height - 1, ((y + .5) * CS * S) | 0), p = (sy * src.width + sx) * 4;
      st[i] = d[p + 3] > 60 ? 0 : 4;
      col[i * 3] = d[p]; col[i * 3 + 1] = d[p + 1]; col[i * 3 + 2] = d[p + 2];
      nz[i] = .55 + .6 * (.5 + .5 * Math.sin(x * .4 + y * .13) * Math.cos(y * .37 - x * .11)) + Math.random() * .35;
    }
    let started = false, quiet = 0;
    const ign = i => { st[i] = 1; tm[i] = 0; du[i] = fx.rnd(.6, 1.3); };

    const inst = {
      get done() { return started && quiet > 2.2; },

      apply(mx, my) {
        const cx = ((mx - box.x) / CS) | 0, cy = ((my - box.y) / CS) | 0;
        for (let r = 2; r <= 30 && !started; r += 3)
          for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
            if (x < 0 || y < 0 || x >= GW || y >= GH) continue;
            const i = y * GW + x; if (st[i] === 0) { ign(i); started = true; }
          }
      },
      update(dt) {
        if (!started) return;
        let b = 0;
        for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
          const i = y * GW + x, s = st[i];
          if (s === 1) {
            b++; tm[i] += dt;
            for (const [dx, dy, w] of DIRS) {
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
              const n = ny * GW + nx;
              if (st[n] === 0) { heat[n] = Math.min(1, heat[n] + dt * 3); if (Math.random() < dt * 7 * w * nz[n]) ign(n); }
            }
            if (tm[i] > du[i]) { st[i] = 2; tm[i] = 0; du[i] = fx.rnd(1.2, 3.5); }
            const cx = box.x + x * CS + CS / 2, cy = box.y + y * CS + CS / 2;
            if (Math.random() < .07) fx.flame(cx, cy);
            if (Math.random() < .03) fx.smoke(cx, cy);
            if (Math.random() < .01) fx.ember(cx, cy);
          } else if (s === 2) { tm[i] += dt; if (tm[i] > du[i]) st[i] = 3; }
        }
        quiet = b ? 0 : quiet + dt;
      },
      draw(ctx) {
        ctx.save();
        // Lab bench surface & subtle measurement grid in the background
        const pad = 18;
        const bx = box.x - pad, by = box.y - pad, bw = box.w + pad * 2, bh = box.h + pad * 2;
        ctx.fillStyle = "#141920";
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = "rgba(148, 180, 212, 0.08)";
        ctx.lineWidth = 1;
        const step = CS * 4;
        for (let gx = bx; gx <= bx + bw; gx += step) {
          ctx.beginPath(); ctx.moveTo(gx, by); ctx.lineTo(gx, by + bh); ctx.stroke();
        }
        for (let gy = by; gy <= by + bh; gy += step) {
          ctx.beginPath(); ctx.moveTo(bx, gy); ctx.lineTo(bx + bw, gy); ctx.stroke();
        }
        ctx.strokeStyle = "rgba(148, 180, 212, 0.25)";
        ctx.strokeRect(bx + .5, by + .5, bw - 1, bh - 1);

        for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
          const i = y * GW + x, s = st[i]; let c;
          if (s === 4) continue;
          if (s === 0) { const h = heat[i]; c = `rgb(${Math.max(0, col[i * 3] - h * 60) | 0},${Math.max(0, col[i * 3 + 1] - h * 100) | 0},${Math.max(0, col[i * 3 + 2] - h * 140) | 0})`; }
          else if (s === 1) c = ["#ffd23f", "#ff9a1f", "#ff6a1a"][Math.random() * 3 | 0];
          else if (s === 2) c = tm[i] / du[i] < .5 ? "#2b201b" : "#4a423d";
          else { if (nz[i] > 1.05) continue; c = "#8f8a85"; }
          ctx.fillStyle = c; ctx.fillRect(box.x + x * CS, box.y + y * CS, CS + .5, CS + .5);
        }

        // Dynamic warm glow under active fire + subtle lab sample readout
        let active = 0, sumX = 0, sumY = 0;
        for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
          if (st[y * GW + x] === 1) { active++; sumX += box.x + x * CS + CS / 2; sumY += box.y + y * CS + CS / 2; }
        }
        if (active > 0) {
          const ax = sumX / active, ay = sumY / active;
          const grad = ctx.createRadialGradient(ax, ay, CS, ax, ay, Math.max(box.w, box.h) * .45);
          grad.addColorStop(0, "rgba(255, 145, 35, 0.22)");
          grad.addColorStop(1, "rgba(255, 145, 35, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(bx, by, bw, bh);
        }
        const hudFn = HUD[burnMode.lang] || HUD.en;
        ctx.fillStyle = "rgba(180, 205, 230, 0.65)";
        ctx.font = "11px monospace";
        ctx.fillText(hudFn(active, quiet), bx + 8, by + 14);
        ctx.restore();
      }
    };

    return inst;
  }
};

export default withLocale(burnMode);