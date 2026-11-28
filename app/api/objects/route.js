import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { engines } from "../../../chemicalPhysical";

export const dynamic = "force-dynamic";
const DB = path.join(process.cwd(), "data", "objects.json");
const UP = path.join(process.cwd(), "uploads");
const AUDIO = { "audio/mpeg": "mp3", "audio/ogg": "ogg", "audio/wav": "wav", "audio/x-wav": "wav" };
const read = async () => JSON.parse(await fs.readFile(DB, "utf8").catch(() => "[]"));
const write = list => fs.writeFile(DB, JSON.stringify(list, null, 2));
const authed = req => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function GET() { return Response.json(await read()); }

export async function POST(req) {
  if (!authed(req)) return fail("Wrong admin key.", 401);
  const f = await req.formData();
  const name = String(f.get("name") || "").trim().slice(0, 40), engine = String(f.get("engine") || "");
  const svg = f.get("svg"), audio = f.get("audio");
  if (!name || !engines[engine]) return fail("Name and engine are required.");

  let translations = { am: "", om: "" };
  const rawTranslations = f.get("translations");
  if (typeof rawTranslations === "string" && rawTranslations.trim()) {
    try {
      const parsed = JSON.parse(rawTranslations);
      translations = {
        am: typeof parsed?.am === "string" ? parsed.am.trim().slice(0, 40) : "",
        om: typeof parsed?.om === "string" ? parsed.om.trim().slice(0, 40) : "",
      };
    } catch {
      return fail("Invalid translations format.");
    }
  }

  if (!svg || typeof svg === "string" || svg.size > 300_000) return fail("Add an SVG file under 300 KB.");
  const text = await svg.text();
  if (!/<svg[\s>]/i.test(text) || /<script|foreignObject|<image|\son\w+\s*=|javascript:|(?:href|src)\s*=\s*["']\s*(?!#)/i.test(text))
    return fail("SVG must be a simple self-contained drawing (no scripts, links or embedded images).");

  const hasAudio = audio && typeof audio !== "string" && audio.size > 0;
  const ext = hasAudio ? AUDIO[audio.type] : null;
  if (hasAudio && (!ext || audio.size > 2_000_000)) return fail("Audio must be mp3, ogg or wav under 2 MB.");

  const id = crypto.randomUUID().slice(0, 8);
  const item = {
    id,
    name,
    translations,
    engine,
    svg: `/api/files/${id}.svg`,
    audio: null,
  };
  await fs.mkdir(UP, { recursive: true });
  await fs.writeFile(path.join(UP, `${id}.svg`), text);
  if (hasAudio) {
    await fs.writeFile(path.join(UP, `${id}.${ext}`), Buffer.from(await audio.arrayBuffer()));
    item.audio = `/api/files/${id}.${ext}`;
  }
  const list = await read(); list.push(item); await write(list);
  return Response.json(item);
}

export async function DELETE(req) {
  if (!authed(req)) return fail("Wrong admin key.", 401);
  const id = new URL(req.url).searchParams.get("id"), list = await read(), item = list.find(o => o.id === id);
  if (!item) return fail("Not found.", 404);
  for (const u of [item.svg, item.audio]) if (u) await fs.unlink(path.join(UP, path.basename(u))).catch(() => {});
  await write(list.filter(o => o.id !== id));
  return Response.json({ ok: true });
}
