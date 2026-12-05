// Lab background and the tool flask (shared by all engines).
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };

export function drawScene(ctx, W, H) {
  // Kokeb night palette: navy wall, gold-lit bench.
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1d2038"); g.addColorStop(1, "#11121d");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#3a3f66"; ctx.fillRect(40, 110, 200, 8); ctx.fillRect(740, 110, 180, 8);
  [[60, "#3f8f7a"], [110, "#c98a3d"], [160, "#4f79b8"], [770, "#8a64b0"], [830, "#3f8f7a"]].forEach(([x, c]) => {
    ctx.fillStyle = c; rr(ctx, x, 66, 30, 44, 6); ctx.fill(); ctx.fillRect(x + 10, 52, 10, 16);
  });
  ctx.fillStyle = "#2a2d4d"; ctx.fillRect(0, 400, W, 140);
  ctx.fillStyle = "#ffd23f"; ctx.fillRect(0, 400, W, 3);
  ctx.fillStyle = "#4a4f80"; rr(ctx, 284, 119, 392, 282, 18); ctx.fill();
  ctx.fillStyle = "#2f4858"; rr(ctx, 290, 125, 380, 270, 14); ctx.fill();
}

// Small drawn symbol on the flask, one per tool.
function drawGlyph(ctx, kind, x, y) {
  ctx.save(); ctx.translate(x, y); ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.strokeStyle = ctx.fillStyle = "#ffffff";
  if (kind === "sun") {
    ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = "#ffd23f";
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); ctx.stroke(); }
  } else if (kind === "drop") {
    ctx.fillStyle = "#6ec3ea"; ctx.beginPath(); ctx.moveTo(0, -16); ctx.bezierCurveTo(14, 2, 12, 14, 0, 14); ctx.bezierCurveTo(-12, 14, -14, 2, 0, -16); ctx.fill();
  } else if (kind === "heat") {
    ctx.strokeStyle = "#ff6b4a";
    [-12, 0, 12].forEach(dx => { ctx.beginPath(); ctx.moveTo(dx, 14); ctx.bezierCurveTo(dx - 8, 6, dx + 8, -2, dx, -14); ctx.stroke(); });
  } else {
    [[-8, 8, 6], [7, 0, 8], [-2, -12, 5]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.stroke(); });
  }
  ctx.restore();
}

export function drawFlask(ctx, f, tool, time) {
  ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-14, 48); ctx.lineTo(-48, 126);
  ctx.quadraticCurveTo(-50, 134, -40, 134); ctx.lineTo(40, 134); ctx.quadraticCurveTo(50, 134, 48, 126);
  ctx.lineTo(14, 48); ctx.lineTo(14, 0); ctx.closePath();
  ctx.fillStyle = "rgba(190,230,245,.6)"; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = tool.color; ctx.fillRect(-60, 92, 120, 50); ctx.restore();
  ctx.lineWidth = 4; ctx.strokeStyle = "#6aa9c2"; ctx.stroke();
  ctx.fillStyle = "#6aa9c2"; ctx.fillRect(-18, -3, 36, 6);
  ctx.restore();
  const x = f.x, y = f.y - 2;
  if (tool.fire) { // the fire always points up, whatever the flask does
    const fl = 1 + .12 * Math.sin(time * 19) + .08 * Math.sin(time * 33), sw = 1 + .08 * Math.sin(time * 27);
    const g = ctx.createRadialGradient(x, y - 20, 5, x, y - 20, 60);
    g.addColorStop(0, "rgba(255,170,40,.4)"); g.addColorStop(1, "rgba(255,170,40,0)");
    ctx.fillStyle = g; ctx.fillRect(x - 70, y - 90, 140, 140);
    [["#ff7a1a", 1], ["#ffb52e", .7], ["#fff1a8", .4]].forEach(([c, s]) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s * sw, s * fl); ctx.fillStyle = c; ctx.beginPath();
      ctx.moveTo(0, -52); ctx.bezierCurveTo(22, -26, 22, -6, 0, 6); ctx.bezierCurveTo(-22, -6, -22, -26, 0, -52);
      ctx.fill(); ctx.restore();
    });
  } else {
    drawGlyph(ctx, tool.glyph, x, y - 14);
  }
}
