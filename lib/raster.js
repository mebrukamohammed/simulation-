// Turns an admin-uploaded SVG into a canvas the engines can read pixels from.
// The SVG is loaded through an <img>, so any script inside it can never run.
export async function rasterize(url, w, h, scale = 2) {
  const text = await (await fetch(url)).text();
  const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
  const vb = (svg.getAttribute("viewBox") || "0 0 300 210").trim().split(/[\s,]+/).map(Number);
  svg.setAttribute("width", vb[2]); svg.setAttribute("height", vb[3]);
  const blobUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = blobUrl; });
  const c = document.createElement("canvas"); c.width = w * scale; c.height = h * scale;
  const k = Math.min(c.width / vb[2], c.height / vb[3]), dw = vb[2] * k, dh = vb[3] * k;
  c.getContext("2d").drawImage(img, (c.width - dw) / 2, c.height - dh, dw, dh); // sits on the bench
  URL.revokeObjectURL(blobUrl);
  return c;
}
