# ZcashMe (Static Frontend + Vercel Serverless API)

This repo serves a static frontend from `public/` and provides backend API routes in `api/` that proxy Supabase. The frontend calls `/api/*` so keys never appear in the browser.

**Project Structure**
- `public/zcashme-live.html` Main UI
- `public/index.html` Root redirect to `zcashme-live.html`
- `api/_lib/supabase.js` Shared Supabase helper
- `api/count.js` Count endpoint
- `api/profiles.js` Profiles endpoint
- `api/check-username.js` Username availability
- `api/search.js` Search endpoint
- `vercel.json` Local dev command for Vercel
- `.env.example` Environment variable template
- `package.json` Scripts

**Scripts (package.json)**
- `dev`: `npx --yes serve public -l 3000`
- `vercel:dev`: `vercel dev`
- `build`: `echo "Static site"`
- `start`: `npx --yes serve public -l 3000`

**Vercel Dev Command (vercel.json)**
- `devCommand`: `npx --yes serve public -l 3000`

**Environment Variables**
- `SUPABASE_URL` Supabase project URL
- `SUPABASE_ANON` Supabase anon key

**API Endpoints**
- `GET /api/health`
- `GET /api/count`
- `GET /api/profiles`
- `GET /api/check-username`
- `GET /api/search`

**API Parameters**
- `GET /api/profiles`
- `limit`: integer string, max 50, default 12
- `GET /api/check-username`
- `name`: string, lowercased before check
- `GET /api/search`
- `q`: string

**API Responses**
- `GET /api/health`: `{ "ok": true }`
- `GET /api/count`: `{ "count": number|null }`
- `GET /api/profiles`: `Profile[]`
- `GET /api/check-username`: `{ "taken": boolean }`
- `GET /api/search`: `{ "found": boolean }`

**Profile Shape (returned by /api/profiles)**
- `id`
- `username`
- `slug`
- `display_name`
- `bio`
- `zaddr`
- `zcash_address`
- `avatar_url`
- `last_seen`
- `updated_at`
- `verified`

**Frontend Runtime Constants (public/zcashme-live.html)**
- `API_BASE`: `'/api'`
- `POSITIONS`: `['pc-b2', 'pc-b1', 'pc-front', 'pc-r1', 'pc-r2']`
- `CARD_DATA`: array of card objects, fields listed below
- `cardOrder`: `[0, 1, 2, 3, 4]`
- `TYPE_SPEED`: `75`
- `DELETE_SPEED`: `38`
- `PAUSE_AFTER`: `1600`
- `PAUSE_BEFORE`: `180`
- `CELL_H`: `28`
- `COL_SPACING`: `210`
- `ICONS`: `['🔐','🛡️','👁️','🔑','🕵️','🎭','🔒','🗝️','🧬','🌑','⚡','🪙','🔏','🧿','🌐','🕶️','📡','🛰️']`

**CARD_DATA Object Attributes**
- `name`
- `handle`
- `bio`
- `meta`
- `addr`
- `fullAddr`
- `links`

**CARD_DATA link attributes**
- `label`
- `domain`
- `url`

**CSS Variables (:root in public/zcashme-live.html)**
- `--g0`
- `--g1`
- `--g2`
- `--g3`
- `--gold`
- `--gold-bright`
- `--gold-deep`
- `--gold-faint`
- `--gold-soft`
- `--gold-mid`
- `--gold-border`
- `--text`
- `--text-2`
- `--text-3`
- `--display`
- `--mono`

**Key DOM IDs Used by JS**
- `bg-canvas`
- `memberCount`
- `heroCount`
- `claimInput`
- `claimHint`
- `profilesGrid`
- `rotating-name`

**Key DOM Classes Used by JS**
- `nav-search-wrap`
- `pc-unit`
- `pc-front`
- `p-card`

**Data Flow**
- Frontend calls `/api/count` to render the identity count.
- Frontend calls `/api/profiles` to render the grid.
- Frontend calls `/api/check-username` for availability.
- Frontend calls `/api/search` for search bar behavior.
- API routes proxy Supabase REST and add avatar URLs when missing.

**Local Development**
- Static frontend only: `npm run dev`
- Full API routes: `npx vercel dev`
- Open `http://localhost:3000/` or `http://localhost:3000/zcashme-live.html`

**Deployment (Vercel)**
- Add `SUPABASE_URL` and `SUPABASE_ANON` in Vercel project env vars.
- Deploy from this repo. Static files are served from `public/` and API routes from `api/`.

**Where To Edit**
- UI layout, styles, and JS are in `public/zcashme-live.html`.
- API logic is in `api/*.js`.
