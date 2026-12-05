# Kokeb Science Lab

Two science games for kids: **Chemical or Physical?** (burn, melt, evaporate, rust) and **Human Body** (place each organ).
Next.js 14, one static page, English / Amharic / Afaan Oromoo.

    npm install
    npm run dev          # http://localhost:3000
    npm run package      # builds out/ and kokeb-science-lab-v1.0.0.zip, ready to upload

Open a game directly with `?view=lab` or `?view=body`.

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
