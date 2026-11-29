
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { engineList } from "../../chemicalPhysical";
import { getObjects,deleteObject,addObject } from "../utils/storage";
import { DEFAULT_OBJECTS } from "../utils/defaultObjects";

export default function Admin() {
  const [name, setName] = useState("");
  const [translations, setTranslations] = useState({
    am: "",
    om: "",
  });

  const [engine, setEngine] = useState(engineList[0].id);
  const [svg, setSvg] = useState(null);
  const [audio, setAudio] = useState("");
  const [preview, setPreview] = useState(null);
  const [objects, setObjects] = useState([]);
  const [msg, setMsg] = useState("");

  const eng = engineList.find(e => e.id === engine);

  // Load objects from localStorage
  const load = () => {
    setObjects(getObjects());
  };

 useEffect(() => {
  // First visit only: save the starter objects, then show them.
  if (localStorage.getItem("defaultsSeeded")) { load(); return; }
  localStorage.setItem("defaultsSeeded", "1");
  (async () => {
    try {
      for (const d of DEFAULT_OBJECTS) {
        if (getObjects().some(o => o.name === d.name && o.engine === d.engine)) continue;
        await addObject({
          name: d.name,
          translations: d.translations,
          engine: d.engine,
          svg: new File([d.svg], `${d.id}.svg`, { type: "image/svg+xml" }),
          audio: "",
        });
      }
    } catch (err) {
      console.error(err);
      localStorage.removeItem("defaultsSeeded");
    }
    load();
  })();
}, []);

  // SVG preview
  useEffect(() => {
    if (!svg) {
      setPreview(null);
      return;
    }

    const u = URL.createObjectURL(svg);
    setPreview(u);

    return () => URL.revokeObjectURL(u);
  }, [svg]);

  // Handle translations
  const handleTranslation = (language, value) => {
    setTranslations(prev => ({
      ...prev,
      [language]: value,
    }));
  };

  // Save object
  const save = async e => {
    e.preventDefault();

    const form = e.currentTarget;

    if (!svg) {
      setMsg("✘ Choose an SVG file.");
      return;
    }

    try {
      setMsg("Saving…");

      await addObject({
        name,
        translations,
        engine,
        svg,
        audio,
      });

      setMsg("✔ Added. Open the lab to try it.");

      setName("");
      setTranslations({ am: "", om: "" });
      setSvg(null);
      setAudio(null);

      form.reset();
      load();
    } catch (error) {
      console.error(error);
      setMsg("✘ Could not save object. Storage may be full.");
    }
  };

  // Delete object
  const remove = o => {
    if (!confirm(`Delete "${o.name}"?`)) return;

    const updatedObjects = deleteObject(o.id);

    setObjects(updatedObjects);
  };

  return (
    <div className="wrap">
      <div className="top">
        <h1>Admin</h1>
        <Link className="iconbtn" href="/">← Lab</Link>
      </div>

      <form className="card" onSubmit={save}>
        <h2>Add an object</h2>

        <label>Name (what the student sees)</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          maxLength={40}
        />

        {/* Translations */}
        <div className="translation-section">
          <h3>Translations</h3>

          <label>Amharic (አማርኛ)</label>
          <input
            type="text"
            placeholder="e.g. ውሃ"
            value={translations.am}
            onChange={e =>
              handleTranslation("am", e.target.value)
            }
          />

          <label>Afaan Oromo</label>
          <input
            type="text"
            placeholder="e.g. Bishaan"
            value={translations.om}
            onChange={e =>
              handleTranslation("om", e.target.value)
            }
          />
        </div>

        <label>Engine</label>
        <select
          value={engine}
          onChange={e => setEngine(e.target.value)}
        >
          {engineList.map(x => (
            <option key={x.id} value={x.id}>
              {x.icon} {x.label}
            </option>
          ))}
        </select>

        <p className="hint">
          {eng.svgHint} Answer: <b>{eng.answer}</b> change.
        </p>

        <label>SVG drawing (viewBox 300×210 works best)</label>
        <input
          type="file"
          accept=".svg,image/svg+xml"
          onChange={e => setSvg(e.target.files[0] || null)}
          required
        />

        {preview && (
          <img
            className="prev"
            src={preview}
            alt="SVG preview"
          />
        )}

        <label>Sound </label>
     <label>Sound URL (optional)</label>
<input
  type="url"

  value={audio}
  onChange={e => setAudio(e.target.value)}
/>

        <p style={{ marginTop: 16 }}>
          <button className="btn" type="submit">
            Add object
          </button>
          <span>{msg}</span>
        </p>
      </form>

      <div className="card">
        <h2>Existing objects</h2>

        {engineList.map(x => (
          <div key={x.id}>
            <b>{x.icon} {x.label}</b>

            {objects.filter(o => o.engine === x.id).map(o => (
              <div className="row" key={o.id}>
                <img src={o.svg} alt="" />

                <span>
                  {o.name}
                  {o.audio ? " 🔊" : ""}
                </span>

                <button
                  className="btn del"
                  type="button"
                  onClick={() => remove(o)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
