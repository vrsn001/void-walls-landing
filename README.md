# VOID//WALLS (虚無) — Multi-Platform Landing Gateway

Standalone front-door landing site for the **VOID//WALLS** ecosystem, giving every visitor an equal, zero-bloat entry point across all three platforms over the shared `3,245+` wallpaper archive (`vrsn001/void-walls`).

- **Live Landing Site:** https://void-walls-landing.vercel.app
- **Sister Web App:** https://voidwalls.vercel.app
- **Source Ecosystem Monorepo:** https://github.com/vrsn001/void-walls
- **Latest Binary Releases:** https://github.com/vrsn001/void-walls/releases/latest

---

## Platform Routing

| Platform | Implementation | Destination / Distribution |
| :--- | :--- | :--- |
| **Web Terminal** | Next.js Static Catalog (`voidwalls.vercel.app`) | Direct launch in browser with progressive WebP thumbnails and live video loops |
| **Windows Desktop** | Rust + Tauri 2 (`windows/`) | Direct `.exe` download (`*setup.exe` installer & `*portable.exe` toggle) resolved dynamically via GitHub Releases API |
| **Android OLED** | Kotlin + Jetpack Compose (`android/`) | Direct `.apk` download resolved dynamically via GitHub Releases API |

If the GitHub Releases API (`https://api.github.com/repos/vrsn001/void-walls/releases/latest`) is unreachable or rate-limited, all binary download controls automatically fall back to `https://github.com/vrsn001/void-walls/releases/latest`.

---

## Visual System & Interactive Features

Built in **Vite + React + Tailwind CSS** around the documented **Darkroom Contact Sheet** system ([DESIGN.md](./DESIGN.md), [PRODUCT.md](./PRODUCT.md)):

- **Automatic OS Detection:** Detects Windows, Android, or browser visitors on load to pre-highlight the matching track without hiding or demoting the other two platforms.
- **Interactive Contact Sheet & Optical Loupe:** Four verified WebP proof plates from `voidwalls.vercel.app` with solid-vs-dashed active registration frames switching live between **Grid**, **16:9 WIN32 FILL**, and **9:19.5 OLED** crop overlays plus a `260%` magnified china-marker loupe ring.
- **Engine Breakdown Ledger:** Side-by-side capability overview and release size badges across Web, Windows, and Android.
- **Proof Strip & Reduced Motion:** Category filters (`All`, `Cyberpunk`, `Cars`, `Tokyo Night`, `Abstract`) with a Pause/Resume `Drift Reel` toggle and full `@media (prefers-reduced-motion: reduce)` support.
- **Self-Hosted Typography:** Zero external font network dependency — `Barlow Condensed`, `Manrope`, and `JetBrains Mono` `.woff2` files ship directly inside `public/fonts/`.

---

## Project Structure

```text
void-walls-landing/
├── index.html                        # Font preloads & root HTML entry
├── package.json
├── vite.config.ts
├── PRODUCT.md                        # Product scope & verified constraints
├── DESIGN.md                         # Design system tokens & rules
├── .impeccable/
│   ├── config.json
│   ├── design.json                   # Token extensions & component snippets
│   └── surfaces/src-app-tsx.md       # Route surface brief
├── public/fonts/                     # Self-hosted WOFF2 typography
└── src/
    ├── App.tsx                       # Main landing layout & OS release wiring
    ├── index.css                     # Self-hosted @font-face & theme surfaces
    ├── data/catalog.ts               # Verified thumbnail catalog & GitHub Releases client
    └── components/
        ├── ContactSheetHero.tsx      # 4-plate crop sheet & 260% optical loupe
        ├── EngineLedger.tsx          # Equal 3-platform capability ledger
        └── FilmstripGallery.tsx      # Filterable archive strip + inspection bar
```

---

## Local Development

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run typecheck   # TypeScript verification (tsc -b)
npm run build       # Production check & Vite bundle into dist/
npm run preview     # Serve built dist/ locally on port 4173
```

---

## Deployment

Connected directly to Vercel (`laksh-rohillas-projects/void-walls-landing`) on `main`: pushes to `https://github.com/vrsn001/void-walls-landing` trigger automatic production deployments to https://void-walls-landing.vercel.app.
