# Kokeb Simulation

Subject-first science simulations for kids (EN / Amharic / Afaan Oromoo).

**Subjects:** Chemistry · Physics · Biology · Geography · Earth & Space

| Subject | Simulations |
|---|---|
| Chemistry | Build an Atom, Chemical or Physical? |
| Biology | Human Body |
| Physics / Geography / Earth & Space | Coming soon |

    npm install
    npm run dev          # http://localhost:3000
    npm test             # atom model unit tests
    npm run package      # builds out/ and kokeb-science-lab-v1.0.0.zip

Deep links: `?subject=chemistry` · `?view=lab` · `?view=atom` · `?view=body`

Design / plan: `docs/superpowers/specs/2026-12-11-phet-chemistry-kids-design.md`

## Kokeb platform
- `lib/kokebGameSdk.js` is the same SDK the other Kokeb games use (URL params, guest limit, progress to the parent window or Flutter bridge).
- A finished experiment saves progress as `<experiment>:<objectId>`; a finished body saves `organs`.
- The logo loading screen is `components/KokebBoot.js`.

## Managing content
Experiment objects (drawing, names in three languages, sound) are managed in the Kokeb admin under
**WebGL Games > Science Lab**. The game reads them from `GET /api/public/science-lab/objects`.
If the API cannot be reached it falls back to the starter objects in `lib/starterObjects.js`.

## Add a new experiment (developer)
1. Copy `chemicalPhysical/melt.js` to `chemicalPhysical/yourthing.js` and change it.
2. Add it to `chemicalPhysical/index.js` and to `ENGINE_ART` in `components/art.js`.
3. Allow its id in the API (`scienceLabEngines` in `api/internal/handlers/science_lab_handler.go`).
