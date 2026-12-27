---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["index.html","src/index.css"]
---

# Surface Brief — VOID//WALLS Landing (`src/App.tsx`)

- **Mode:** Persuade
- **Audience & Job:** Desktop ricers, OLED/AMOLED mobile customizers, and wallpaper collectors arriving to launch the live browser catalog or download the native Windows or Android app for their device.
- **Equal 3-Platform Task:** Route directly to **Web** (`https://voidwalls.vercel.app`), **Windows `.exe`** (Rust + Tauri 2 via `vrsn001/void-walls` GitHub Releases), and **Android `.apk`** (Kotlin + Compose via `vrsn001/void-walls` GitHub Releases) with zero bloat.
- **Proof on Hand:** Live WebP catalog thumbnails from `https://voidwalls.vercel.app/thumbnails/<cat>/<id>.webp`, live release version/size/asset URLs queried from `https://api.github.com/repos/vrsn001/void-walls/releases/latest` (fallback to `https://github.com/vrsn001/void-walls/releases/latest`), and real OS detection highlighting the visitor's active device.
- **Signature Interaction & Motion Grammar:** Interactive Darkroom Loupe & Aspect Crop Selector (`Web Full Grid` / `Win 16:9` / `Android 9:19.5`) switching solid registration frames (`border: 2px solid #EDE8DF` / `#E8412C`) against dashed sibling proof cuts, plus a scrubbed china-marker loupe ring that previews real wallpaper detail and exposes a persistent Pause/Resume ambient drift control.
- **Unresolved Decisions:** Final custom landing domain (deploys cleanly as static Vite bundle to Vercel or GitHub Pages).

## Direction contract

THESIS: A single-table silver-gelatin darkroom contact sheet where 3,245+ wallpapers appear as raw numbered proof plates and platform choice happens by locking the lit inspection loupe onto Web, Windows, or Android—refusing centered SaaS gradients, pill badges, and stacked three-card templates.

OWN-WORLD: Matte darkroom charcoal table (`#0D0D0C` ground, `#151513` elevated tray), warm archival contact-paper ink (`#EDE8DF`), muted silver-gray captions (`#9B9488`), and china-marker vermilion (`#E8412C`) reserved for active crop brackets, frame ticks, and primary launch ink; condensed uppercase grotesk mastheads (`Barlow Condensed`) paired with crisp `Manrope` body copy and tabular monospace frame metadata (`JetBrains Mono`), bordered strictly by dashed proof lines (`#3A3631`) when inactive and solid registration strokes when selected.

STORY: Within two seconds visitors see three platform plates sharing one 3,245+ dark-OLED archive, test how the Web grid, Windows `16:9` desktop engine, and Android `9:19.5` phone engine frame the same artwork, verify real live release versions from GitHub, and either launch `voidwalls.vercel.app` or download the exact `.exe` / `.apk` build in one click.

FIRST VIEWPORT: Top contact-strip header (`VOID//WALLS 虚無` wordmark left, 3-platform anchor links + GitHub Releases link right, no clutter). Left column (`~52%` desktop width) anchors an asymmetrical bleeding stacked headline (`ONE ARCHIVE. THREE ENGINES. ZERO BLOAT.` with `#E8412C` emphasis), compact subcopy, and an immediate solid-vs-dashed 3-platform selector bar (`WEB`, `WINDOWS .EXE`, `ANDROID .APK`) with one high-contrast vermilion launch/download primary CTA directly visible above the fold. Right column (`~48%` width) fills the full fold height with an interactive 4-frame contact sheet (`0259`, `0057`, `0163`, `0012`) featuring a live china-marker loupe ring, frame numbers, and aspect crop toggle synced to the selected platform. Below the fold paces into alternating engine breakdown strips, a live proof-strip filmstrip preview across categories, and an anchored colophon footer linking directly to every release track and `vrsn001/void-walls`.

FORM: Candidate 3 of 7 (`Darkroom Contact Sheet`, raised by colliding full-bleed plates, continuous tabletop ground, solid-vs-dashed active cuts, and borderless luminance hierarchy), seed:f2878d200095e5a2

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
