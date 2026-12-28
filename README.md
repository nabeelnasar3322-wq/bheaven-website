# B-Heaven 3D table preview

Standalone site (Vercel project `bheaven-tables`), separate from bheavendubai.com.
- `/` guest 3D view. `/staff/` staff page to mark tables reserved.
- `api/` reads and writes a private Vercel Blob store. Guests only ever receive table ids, never notes.
- `staff/tables.json` must match the tables in `index.html`.
- Forgotten staff password: delete `auth.json` in the Blob store and set a new setup code hash in `api/_lib.js`.

This branch shares no files or history with `main`; do not merge it.

`app.<hash>.js` is the minified build of `src/app.js` plus three.js (licence in `THREE-LICENSE`), bundled with esbuild.
