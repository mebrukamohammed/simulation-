import { kokebGameSdk } from "./kokebGameSdk";

export const OBJECTS_API_PATH = "/api/public/science-lab/objects";

/** The catalog managed in the Kokeb WebGL admin. Returns [] when the API is unreachable. */
export async function fetchRemoteObjects() {
  const base = (kokebGameSdk.apiBaseUrl || window.location.origin).replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(`${base}${OBJECTS_API_PATH}`, { headers: { Accept: "application/json" }, signal: controller.signal });
    if (!res.ok) return [];
    const body = await res.json();
    const list = Array.isArray(body) ? body : body.data || [];
    return list.map(o => ({
      id: o.id,
      name: o.name,
      translations: { am: o.name_am || "", om: o.name_om || "" },
      engine: o.engine,
      svg: "data:image/svg+xml;utf8," + encodeURIComponent(o.svg),
      audio: o.audio_url || null,
    }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}
