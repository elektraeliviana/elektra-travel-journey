# How to Update — Elektra's Wanderings

**Elektra's Wanderings** is a zero-install, static travel writing site built with plain HTML, CSS, and Vanilla JavaScript. There is no Node.js, no `npm`, and no build step.

---

## 1. Open Locally in 1 Second

- Double-click **`index.html`** in your project folder to open the site directly in any modern browser.
- Every chapter, theme toggle (**Paper / Twilight**), font-size control (`A− / A+`), and photo lightbox works cleanly via `file://` as well as on live hosting.

---

## 2. Paste Your Ciwidey (or Osaka) Writing

1. Open **`content/ciwidey.js`** (or **`content/osaka.js`**) in any text editor (Notepad, VS Code, etc.).
2. Search for **`// EDIT HERE:`** — every editable slot is clearly marked:
   - **`status`** & **`teaser`** — shown on the homepage showcase card.
   - **`epigraph`** — opening quote and attribution at the top of the Reading Room.
   - **`fieldNotes`** — the four compact sensory notes (`Sky & Weather`, `Scent`, `Sound`, `Light`).
   - **`sections`** — replace the prompt strings inside `paragraphs: [ "..." ]` with your own paragraphs (add as many strings as you like, separated by commas).
   - **`pullQuote`** — highlight a favorite sentence, or set `pullQuote: null` to omit it.
3. Once your finished prose is in place:
   - Set **`isTemplate: false`** near the top of the chapter file (hides the subtle open-manuscript banner).
   - Set **`isPrompt: false`** on each finished section (removes the dashed draft styling and slot pill so your essay renders as clean book typography).
4. Save the file and refresh your browser.

---

## 3. Swap Placeholder Art with Your Personal Photos

1. Drop your photos into the ready-made folders:
   - Ciwidey photos → **`assets/images/ciwidey/`**
   - Osaka photos → **`assets/images/osaka/`**
   *(Tip: use lowercase filenames with hyphens and no spaces, e.g. `morning-tea-hills.jpg`, ideally ~1600–2000px wide.)*
2. Open **`content/ciwidey.js`** (or **`content/osaka.js`**) and update the image entry:
   ```js
   src: "assets/images/ciwidey/morning-tea-hills.jpg",
   alt: "Morning mist drifting across the Ciwidey tea terraces",
   caption: "Your own photo caption here.",
   locationNote: "Rancabali · 06:40",
   aspectRatio: "16 / 9", // "16 / 9", "16 / 10", or "4 / 3"
   isPlaceholder: false
   ```
3. Setting **`isPlaceholder: false`** automatically removes the **`Placeholder Art · Swap Ready`** badge from both the card/plate and the full-screen lightbox.
4. **Wide vs. Diptych Layout:** Inside any section's `platesAfter: [ ... ]` array:
   - **1 photo** renders as a generous **wide single frame**.
   - **2 photos** automatically render side-by-side as a balanced **editorial diptych**.
5. To replace the homepage hero horizon image, update `window.WANDERINGS_DATA.site.hero` inside **`content/places.js`**.

---

## 4. Add Chapter III (and Beyond)

1. Duplicate **`content/osaka.js`** and rename it (for example: **`content/kyoto.js`**).
2. Inside the new file, change:
   - `window.WANDERINGS_DATA.places.osaka` → `window.WANDERINGS_DATA.places.kyoto`
   - `slug: "kyoto"`, `chapterNumeral: "III"`, `chapterLabel: "Chapter III"`, `title: "Kyoto"`, plus its metadata, prose, and photos.
3. Add its `<script>` tag right after `content/osaka.js` in **both** `index.html` and `reading-room.html`:
   ```html
   <script src="content/kyoto.js"></script>
   ```
4. Open **`content/places.js`** and append `"kyoto"` to the ordered chapter list:
   ```js
   window.WANDERINGS_DATA.order = ["ciwidey", "osaka", "kyoto"];
   ```
5. Refresh — your new chapter automatically appears on the Curated Index and wires seamlessly into the Reading Room's Previous / Next chapter navigation.

---

## 5. Deploy to Vercel in 1 Minute

Because the site is 100% static with no build step:

- **Option A — GitHub + Vercel (Recommended):**
  1. Push this project folder to a GitHub repository.
  2. Go to [vercel.com/new](https://vercel.com/new), import the repository, keep **Framework Preset: Other** (Build Command empty, Output Directory `.`), and click **Deploy**.
  3. Every future edit you push goes live automatically in seconds.
- **Option B — Vercel CLI (if installed):**
  Run `vercel --prod` from the project root folder.

---

*Written & curated by Elektra Eliviana.*
