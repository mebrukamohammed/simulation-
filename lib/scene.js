// Lab background and the tool flask (shared by all engines).
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };

export function drawScene(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e9f6f8"); g.addColorStop(1, "#cfe6ee");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#b98b5e"; ctx.fillRect(40, 110, 200, 10); ctx.fillRect(740, 110, 180, 10);
  [[60, "#7bc4a6"], [110, "#e9a35b"], [160, "#8fb7e8"], [770, "#c79be0"], [830, "#7bc4a6"]].forEach(([x, c]) => {
    ctx.fillStyle = c; rr(ctx, x, 66, 30, 44, 6); ctx.fill(); ctx.fillRect(x + 10, 52, 10, 16);
  });
  ctx.fillStyle = "#b98b5e"; ctx.fillRect(0, 400, W, 140);
  ctx.fillStyle = "#946a43"; ctx.fillRect(0, 400, W, 8);
  ctx.fillStyle = "#5b7a8c"; rr(ctx, 284, 119, 392, 282, 18); ctx.fill();
  ctx.fillStyle = "#2f4858"; rr(ctx, 290, 125, 380, 270, 14); ctx.fill();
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
    ctx.font = "34px serif"; ctx.textAlign = "center"; ctx.fillText(tool.emoji, x, y - 10);
  }
}
