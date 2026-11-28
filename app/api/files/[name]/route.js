import fs from "node:fs/promises";
import path from "node:path";

const TYPES = { svg: "image/svg+xml", mp3: "audio/mpeg", ogg: "audio/ogg", wav: "audio/wav" };

export async function GET(_req, { params }) {
  const n = params.name;
  if (!/^[\w-]+\.(svg|mp3|ogg|wav)$/.test(n)) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(process.cwd(), "uploads", n));
    return new Response(buf, { headers: {
      "Content-Type": TYPES[n.split(".")[1]],
      "Cache-Control": "public, max-age=3600",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'"
    } });
  } catch { return new Response("Not found", { status: 404 }); }
}
