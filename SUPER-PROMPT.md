# ⚡ SUPER PROMPT — The Universal Build Engine (World-Class)

Paste this entire file into any fresh agent session (zero prior memory). It is a
**complete, battle-tested, production-grade blueprint** for building premium
software for *any* company and *any* task — apps, tools, platforms, dashboards,
event engines, marketplaces, intelligence layers, SaaS, anything.

This file is the distilled operating manual of a product that was actually
shipped to production. Every rule, number, gotcha, and command below is real and
proven. Follow it exactly. Do not improvise around the non-negotiables — they
exist because they were learned the hard way.

> ## ⚠️ THE HARD RULE — BEFORE YOU TOUCH ANY CODE
> The agent MUST ask the user **two questions and wait for both answers** before
> doing anything else:
>
> **1. THE TASK** — What, concretely, are we building? What does it do? Who uses
> it? What is the one measurable success metric?
>
> **2. THE COMPANY / CONTEXT** — Who is it for? Name, industry, location, brand
> tone, the user's constraints, budget, and (critically) the exact dataset the
> tool is built around.
>
> Only after BOTH are answered do you apply this blueprint. If the user says
> "just go" without answering, restate the two questions and proceed with your
> best assumptions — but state every assumption out loud first.
>
> ### 🎯 THE NON-NEGOTIABLE SIZE BUDGET (ABSOLUTE, NEVER EXCEED)
> - **The deliverable ZIP must be ≤ 70 MB. No more.**
> - **The unzipped project workspace total must be ≤ 80 MB. No more.**
> - These are hard caps, not targets. If a build would exceed them, you must
>   shrink the real content (compress/quantize assets, trim data, drop
>   non-essential files) BEFORE shipping. Never pad, never hide, and never
>   silently exceed.
> - The `npm run audit` script must enforce these caps and FAIL the build if
>   exceeded. Keep it in the repo.

---

## 0. HOW TO USE THIS (read the whole thing first)

This is a **template + playbook + checklist**, not a vague spec. It encodes:

1. a **repeatable product pattern** that fits almost any brief,
2. a **complete Next.js architecture** (server/client boundary, state, search, docs, data),
3. an **ungeneric, premium design system** (dark red/black slashy-liquid + drifting mist),
4. a **real-data pipeline** (CSV → validated JSON → search assets → exportable art),
5. a **hard quality bar** (no fabrication, verify everything, sound on interactions, 70 fps, size budget),
6. a **deliverable & packaging workflow** (zip + git + cloud deploy).

When asked to build, follow the sections in order. The commands and gotchas come
from actually shipping a full production app, so trust them over your instincts.
Where a section says "the reference build did X," that is a real outcome to
match, not a suggestion.

---

## 1. THE PRODUCT PATTERN (repeatable for almost any brief)

Build an **intelligence layer over a real, curated dataset** where a user can:

| # | Capability | What it means |
|---|------------|---------------|
| 1 | **Search anything** | Even with typos/misspellings. Return the *best matching* real items. Never random, never empty. Show a clear fallback when nothing truly matches. |
| 2 | **Open a full dossier** | Click any result → it expands into a complete, scrollable profile of that item, top to bottom, so a human can decide fast. |
| 3 | **Act with one click** | A personalized, ready-to-send message/template per item, customized to *that item's real detail*. Copy, PDF export, "mark as done." |
| 4 | **Manage the funnel** | Shortlist → confirmed/done. Drag to reorder. Budget + diversity/balance meters. CSV/archive export. |
| 5 | **See insights** | Charts + stat cards + "hidden gems" so the user can make smart decisions. |
| 6 | **Follow a plan** | A budget allocator + timeline (Gantt) + measurement so the work stays on-track and honest. |

**One-line pitch (pattern):** *type a rough idea → the tool hands you the exact
items that fit, why they fit, and the personalized next action to take.*

**Reference framing (so you feel the shape):** the reference build was a
speaker-outreach engine: "type 'donald trump' → the closest match; never empty;
one-click personalized invite letters; a zero-waste budget playbook." But the
pattern generalizes to job-match engines, vendor selection tools, course finders,
grant databases, product catalogs, partner directories — anything with a curated
set of real entities you want to search, understand, and act on.

### 🔒 HARD RULES THAT MAKE IT "UNGENERIC" (never violate)

1. **Real data only — no fabrication, ever.** Never invent people/entities/
   records/numbers. Verify each against a public source and mark it
   `isReal: true` + `verifiedSource`. If the requested volume can't be met with
   real data, ship what's verified and say so plainly — never pad with fakes.
2. **Never return empty.** Always surface the closest match with an honest
   "no exact match" label.
3. **No hyphens / em-dashes** anywhere in user-facing message text. Sanitize on
   write. (This was an explicit client rule and it holds everywhere.)
4. **Sound on every meaningful interaction.** WebAudio oscillators only — zero
   audio files.
5. **Maintain 70 fps.** Animations use GPU-only transforms (translate/rotate/
   scale). No heavy 3D libs. Respect `prefers-reduced-motion`.
6. **Every button works.** Audit every handler; nothing dead, nothing that
   silently fails.
7. **Honesty is the differentiator.** Never invent metrics (followers, ratings,
   counts). Show "verified" only when verified; else a neutral "on request."
8. **Respect the size budget.** ZIP ≤ 70 MB, workspace ≤ 80 MB. Enforced by the
   audit script.

---

## 2. STACK (pinned & proven — do not change without reason)

```
Runtime:    next ^15.5.x · react 19 · react-dom 19 · typescript ^5.6 (resolved 5.9)
            minisearch ^7 · zustand ^5 · lenis ^1.1 · framer-motion ^11
            recharts ^2.15 · pdf-lib ^1.17 · @tanstack/react-virtual ^3.10.8
            server-only · zod ^3.24
Dev:        tailwindcss ^4 + @tailwindcss/postcss · eslint ^8 + eslint-config-next
            @types/node|react|react-dom
Deliberately ABSENT: three.js, gsap, react-three/* (2D; the 3D-feel comes from
            CSS perspective + transforms, which is what keeps 70 fps).
engines: { "node": ">=20" }
```

**Why each choice (so you don't swap them out and break things):**
- **next 15.5.x** — the patched line. **15.3.x has a known CVE that every major
  cloud host (Vercel, etc.) hard-blocks on deploy.** Always pin ≥15.5.x.
- **server-only** — prevents large JSON from being bundled into client JS chunks.
- **pdf-lib** — avoids a peer-dependency conflict with React 19 (do not use
  @react-pdf/renderer).
- **MiniSearch + typed-array embeddings** — instant, dependency-light client-side
  search with typo tolerance and semantic similarity.
- **@tanstack/react-virtual** — required to render very large tables without
  killing performance.

---

## 3. FILE MAP (the architecture that works — mirror it)

```
app/                      Next 15 App Router
  layout.tsx              root: self-hosted woff2 via next/font/local + metadata
  globals.css             ALL design tokens + mist + warp + ripple + reduced-motion
  page.tsx                home (server component → passes data to a client view)
  [section]/page.tsx      thin server wrappers (explore / detail / analytics /
                          plan / about)
  [item]/[slug]/page.tsx  SSG detail route (async params in Next 15.5)
components/
  chrome/   Chrome.tsx (shell: smooth-scroll init, ⌘K, store hydrate, mounts
            everything), Backdrop.tsx (mist + liquid), Nav, Footer, Cursor,
            GrainOverlay, SettingsPopover, CommandPalette
  effects/  Effects.tsx (Reveal/CountUp/Magnetic/Tilt3D/Parallax),
            WarpOverlay.tsx, PageTransition.tsx, ScrollProgress.tsx
  search/   HomeSearch, SearchCore, ResultCard, ExploreView, FilterMap
  dossier/  DetailModal.tsx (full-screen morph), morph.ts, OpenDetail, Compare
  actions/  ActionModal.tsx (the one-click personalized message)
  charts|shortlist|ui/
lib/
  data.ts (server-only loader) · data-client.ts (client fetch)
  store.ts (Zustand + persist) · persist.ts · audio.ts (WebAudio) · scroll.ts
  messages.ts (personalized templates + deDash) · pdf.ts · zip.ts
  geo.ts (distance/proximity model) · taxonomy.ts · portrait.ts (canvas art)
  search/ index.ts (engine) · lexicon.ts · parser.ts · rrf.ts
types/ item.ts (single schema source of truth)
data/  taxonomy.json · items.csv (THE real dataset source of truth)
scripts/ build-csv.mjs · import-real.mjs · validate.mjs · generate-assets.mjs
         generate-art.py (cross-platform, auto-downloads fonts) · test-search.mjs
         lint-copy.mjs · audit-size.mjs (enforces the 70/80 MB budget)
public/ data/items.json · data/concept-map.json · data/embeddings.bin
        fonts/ (9 woff2) · art/ (exported images)
README.md · DATA-NOTICE.md · SUPER-PROMPT.md
```

### 🔒 Server/client discipline (do not regress)
- `lib/data.ts` is `server-only`; the client uses `data-client.ts` (fetch at
  runtime). Importing big JSON into a client component bloats the bundle.
- `zod` is **not** imported in client search files (bundle bloat).
- localStorage is read in `store.hydrate()` post-mount only (avoids hydration
  mismatch — never at module init).
- Next 15.5 async params: type `params: Promise<{ slug }>`, then `await params`.
- TS 5.9 Uint8Array → `Blob`: cast `as unknown as BlobPart`.

---

## 4. DESIGN SYSTEM (the "ungeneric premium" look)

Palette (dark red/black by default — re-theme by changing ONE hue token):
```
--ink #07070b · --primary #eb0028 · --primary-hot #ff3b55 · --primary-soft #ff6b81
--line rgba(255,255,255,.09) · --accent #00e5ff (data/live only) · --warn #ffc247
glass panel (blur+gradient+border) · label-cap mono caps · grain · scanline · LED
```
To re-theme: change the `--primary*` and `--accent` tokens in `globals.css`
(`:root` + `@theme`). One place, done.

### Backdrop — liquid + mist (the signature premium motion)
- **Liquid:** SVG slashes warped by `feTurbulence` + `feDisplacementMap`, plus
  drifting color blobs and a slow diagonal light streak. Pure CSS/SVG, zero assets.
- **Mist:** a moving field of blurred radial "light puffs"
  (`mix-blend-mode: screen`, `filter: blur`) drifting on keyframes. This reads as
  *luxury*. Layer it behind the page AND inside modals.

### Motion vocabulary (all GPU-only → 70 fps)
- `Tilt3D` — perspective rotateX/rotateY on pointer move (cards).
- `scroll3d` grids — a `perspective` stage so cards feel dimensional.
- `PageTransition` — colored wipe + sound on route change. Use `pathname` only
  (404-safe; `useSearchParams()` needs Suspense).
- `WarpOverlay` — warp transition (streak lines + flash + zoom) + whoosh on the
  primary submit.
- `ScrollProgress` — slim progress bar under the nav.
- `click-ripple` — high-tech ripple on any button click + sound.
- Reveal-on-scroll (`IntersectionObserver`) + sound.
- Reduced-motion: every one of the above disabled.

### Sound (WebAudio, ON by default, mute toggle in nav)
`hover, tick, thunk, chime, open, swipe, flip, pop, warp`. All oscillators + a
noise buffer — zero audio files, so it stays light and keeps 70 fps.

---

## 5. DATA MODEL

**Taxonomy first.** Model a **category → subcategory → interest → item** tree so
one item matches many queries. Do not hand-duplicate items across categories.

**Item schema (single source in `types/item.ts`):** id, slug, name, headline,
bioShort/bioLong, thumbUrl (procedural), accentColor, org, role, yearsExperience,
city/state/lat/lng, distanceKm (from a fixed origin), travelTime, estCost,
feasibility label, risk, willingVirtual, typicalNotice, bestContactWindow,
primaryDomain + secondaryDomains (taxonomy), topics, keywords (with
misspellings), proposedTitle, angle, languages, trackRecord, connection,
audience, fee, scores (sub-scores + overallFit), fitReasons, riskFlags, contact
(masked), **primaryLink** (e.g. LinkedIn/website handle), outreach, tags,
addedOn, lastVerified, **isReal, verifiedSource, verifiedMetric, category**.

**Scoring (generic template — adjust weights to the domain):**
`0.22·relevance + 0.18·feasibility + 0.14·novelty + 0.12·reach +
0.14·reliability + 0.12·costEff + 0.08·diversity`

### 🔒 Real-data pipeline (the honest way)
1. `data/items.csv` — one row per real item, all schema columns.
2. `scripts/build-csv.mjs` — curates the roster, **dedupes by primary link**.
3. `scripts/import-real.mjs` — **DELETES all synthetic items** and rebuilds
   `items.json` **only** from the CSV. Enforces no-hyphens on all text. Sets
   `isReal:true`, `verifiedSource`, `verifiedMetric` (0 = not verified), `category`.
4. `scripts/validate.mjs` — schema + business rules.
5. `scripts/generate-assets.mjs` — builds `concept-map.json` (term → embedding dim
   index) + `embeddings.bin` (header + count×dims int8 L2-normalised rows).

### 🔒 Honesty rules for data
- Mask contact info (`a•••••@…`).
- A `DATA-NOTICE.md` states whether data is real or demo.
- Show metrics only when verified; otherwise "on request."
- Never assert unverifiable claims (e.g. "is a customer", "has visited").

---

## 6. SEARCH ENGINE (the called-out feature — make it excellent)

Hybrid, all client-side, no network:
- **Lexical:** MiniSearch over name/headline/org/role/city/topics/keywords/
  domains/bio; prefix + fuzzy 0.25; weighted boosts.
- **Semantic:** query → dim-indexed concept vector → cosine vs `embeddings.bin`
  in one typed-array pass (microseconds).
- **Fusion:** Reciprocal Rank Fusion (k=60) → rerank with a mixer
  (default 0.55·rel + 0.25·fit + 0.20·feas).
- **Best-match boost (critical):** for each item, boost by topic/domain/keyword
  overlap + concept dims, then subtract `distanceKm/200` for proximity; re-sort so
  the true closest match surfaces even without a lexical hit.
- **Never empty:** fallback to overallFit with an honest label.
- **Parser:** natural-language filters (distance, price, language, tier,
  category) → structured filters + readable pills.
- `similarItems(id, k)` via embedding cosine for the dossier.

> **CRITICAL GOTCHA:** the concept-map stores **embedding dimension indices**
> (numbers), not names — that alignment is what makes query dims match item
> embedding dims. If you "helpfully" switch to name-based hashing, semantic search
> silently breaks. Do not.

---

## 7. PERSONALIZED MESSAGES / NEXT-ACTION TEMPLATES

`lib/messages.ts` builds, per item, a **channel-specific** template (email /
primary social / phone / WhatsApp), interpolating:
- the item's **real detail** (from bioShort/topics),
- a **proximity truth** (from the geo model),
- a **warm intro** and a **P.S.**,
- a subject A/B pair.

### 🔒 Client rules (hard-won — obey exactly)
- **Do NOT quote money, pricing, or metric counts** in message bodies. Instead:
  *"we would love to walk you through everything we offer."*
- **Do NOT invent numbers.** Only show `verifiedMetric` when verified; else "on request."
- **No hyphens / em-dashes** anywhere in message text — run every field through
  `deDash()`.

The Action modal offers copy + PDF (pdf-lib) + "mark as done." Each item gets a
working **primary link button** (`<handle>`, `target="_blank"`).

---

## 8. BUILD / RUN COMMANDS

```bash
npm install
npm run dev            # localhost:3000
npm run build          # production build (SSG)
npm start
npm run typecheck      # tsc --noEmit
npm run lint:copy      # banned-word lint
npm run audit          # size audit (ZIP ≤ 70 MB / workspace ≤ 80 MB) — FAILS if over
npm run import:real    # rebuild dataset from data/items.csv ONLY (deletes fakes)
node scripts/build-csv.mjs     # re-curate CSV
node scripts/test-search.mjs   # acceptance queries
python3 scripts/generate-art.py --size 1200x1490 --grain 0   # per-item art (cross-platform)
```

**Per-item art** are printable "cards" (dark + primary, sigil + name + key
facts). `--grain 0` keeps them small; `--colors 64` quantizes ~2.5× smaller.
Fonts auto-download into `scripts/fonts-ttf/` (project-local, works on Windows)
and 8 are bundled for offline use.

---

## 9. DELIVERABLE & DEPLOY

**Zip (store mode so it stays appropriately sized):**
```bash
zip -0 -r <product>.zip . \
  -x "node_modules/*" ".next/*" ".npm/*" ".cache/*" ".config/*" "uploads/*" \
     "*.zip" ".DS_Store" "*.log" "*.tsbuildinfo" "*.swp"
```
- Exclude `node_modules`, `.next`, caches, and the zip itself.
- **Sanity-check the zip** for stray files (a scratch dir leaked once — don't let it happen to you).
- **Verify the zip ≤ 70 MB** and the workspace ≤ 80 MB. If over, shrink real content.

**Update an existing repo:**
```bat
cd "C:\path\to\<folder>"
REM 1) extract the zip OVER the folder (overwrite)
npm install
npm run import:real
python3 scripts/generate-art.py
git add -A        REM (mind the SPACE — `git add -Agit add -A` is a typo that stages nothing)
git status        REM verify the CSV, fonts, items.json; no stray dirs
git commit -m "..."
git push origin main
```

**Deploy (Vercel, zero env):**
- **Remove `experimental.cpus:1`** from `next.config.ts` on Vercel.
- **NO `vercel.json` with a `region` property** — Vercel rejects it on import
  ("should NOT have additional property region"). Delete from the repo
  (`git rm --cached vercel.json`).
- **Next must be ≥15.5.x** or the host blocks with "Vulnerable version of
  Next.js detected."

---

## 10. GOTCHAS (do not relearn — this list is expensive)

1. **Region error on import** = stale `vercel.json` with a `region` property in the repo. Delete it.
2. **Vulnerability block on deploy** = `next@15.3.4`. Upgrade to ≥15.5.x.
3. **2GB sandbox build OOM** → add swap + `NODE_OPTIONS=--max-old-space-size=1500` + `experimental.cpus:1`.
4. **Next 15.5 async params** — `params: Promise<...>`, `await params`.
5. **`useSearchParams()` needs Suspense** — page transitions use `pathname` only to stay 404-safe.
6. **ESLint blocks unescaped `'`/`"`** in JSX text — use `&rsquo;`/`&ldquo;`.
7. **TS 5.9 Uint8Array→Blob** — cast `as unknown as BlobPart`.
8. **zod in client search** — bundle bloat; keep the parser client-safe.
9. **`next/font/local`** serves fonts from hashed `.next/static/media` (the public font path is NOT served) — expected.
10. **PNG grain kills compression** — use `--grain 0`; `--colors 64` shrinks ~2.5×.
11. **Cross-platform fonts** — never hardcode `/tmp/`; bundle into `scripts/fonts-ttf/` + auto-download.
12. **`git add -A`** — one space, or it stages nothing.
13. **Store persist** — localStorage read post-mount in `hydrate()` only.
14. **Honesty** — never invent people/data/numbers/claims. Ship verified only.
15. **Size budget** — ZIP ≤ 70 MB, workspace ≤ 80 MB. Audit script fails the build if over.

---

## 11. QUALITY BAR / ACCEPTANCE (check before delivering)

- [ ] Typecheck clean, `npm run build` succeeds (SSG pages for every item).
- [ ] Every item is real (isReal:true) with a working primary link; no fabricated records.
- [ ] Messages/templates: personalized, no money/metric quotes, **zero hyphens/em-dashes**.
- [ ] Search: never empty; best-match surfaces (not random); `test-search` passes.
- [ ] Sound on warp, hover, click (swipe+ripple), page transition, reveal.
- [ ] 70 fps maintained; reduced-motion honored.
- [ ] Category/vertical map filters correctly.
- [ ] Every button works (Open Detail, Shortlist, Compare, Action, Copy, Export, Download, Link).
- [ ] **ZIP ≤ 70 MB, workspace ≤ 80 MB** — audit passes.
- [ ] Zip is clean (no stray dirs); no `vercel.json` region; Next ≥15.5.
- [ ] README + DATA-NOTICE + SUPER-PROMPT present.

---

## 12. GENERIC-REUSE CHECKLIST (adapt to ANY task/company)

- [ ] **Ask TASK + COMPANY first.** Wait for both. State assumptions if unanswered.
- [ ] Map the **taxonomy** to the client's domain (verticals/roles/interests).
- [ ] Curate a **real** item roster in a CSV; verify sources; `import-real` only.
- [ ] Reuse the **search engine** as-is (swap field weights to the domain).
- [ ] Reuse the **messages** pattern (channel-specific, personalized, no fabrication/hyphens).
- [ ] Reuse the **UI/sound/animation** layer verbatim.
- [ ] Reuse the **build/deploy** workflow + gotchas.
- [ ] **Respect the size budget (70/80 MB)** — enforced, never exceeded.
- [ ] Keep the **honesty bar** — it's what makes the deliverable trustworthy.

---

## 13. FINAL WORD

You now have everything needed to build a world-class product from a blank page,
for any company and any task, to the exact production standard this blueprint was
distilled from. The rules that look annoying (no hyphens, no fabricated data,
no money in messages, size caps, sound on every interaction, 70 fps) are exactly
the rules that made the reference build feel premium and trustworthy. Follow
them.

*End — complete reusable blueprint. Ask for the task and the company, then GO.*
