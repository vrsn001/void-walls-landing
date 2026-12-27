---
name: VOID//WALLS
description: Darkroom contact sheet gateway uniting the Web terminal, Windows desktop companion, and Android OLED app over a single wallpaper archive.
colors:
  china-marker: "#E8412C"
  china-marker-hover: "#F2523E"
  table-ground: "#0D0D0C"
  tray-recessed: "#121210"
  tray-inactive: "#141412"
  tray-elevated: "#151513"
  tray-active: "#1B1A17"
  paper-ink: "#EDE8DF"
  silver-copy: "#B9B2A5"
  silver-muted: "#A39C90"
  proof-dash-hover: "#7A746A"
  proof-dash: "#3A3631"
  proof-hairline: "#262420"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.85rem, 5.9vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: '"tnum" 1'
rounded:
  none: "0px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  "2xl": "32px"
  "3xl": "48px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.china-marker}"
    textColor: "{colors.table-ground}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.china-marker-hover}"
    textColor: "{colors.table-ground}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-ink}"
    textColor: "{colors.table-ground}"
  platform-tab-active:
    backgroundColor: "{colors.tray-active}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
    padding: "14px"
  platform-tab-inactive:
    backgroundColor: "{colors.tray-inactive}"
    textColor: "{colors.silver-muted}"
    rounded: "{rounded.none}"
    padding: "14px"
  chip-active:
    backgroundColor: "{colors.tray-active}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  chip-inactive:
    backgroundColor: "transparent"
    textColor: "{colors.silver-muted}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  card-plate:
    backgroundColor: "{colors.tray-elevated}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
  card-inspection-bar:
    backgroundColor: "{colors.tray-elevated}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  loupe-ring:
    backgroundColor: "{colors.table-ground}"
    rounded: "{rounded.full}"
    width: "80px"
    height: "80px"
---

# Design System: VOID//WALLS

## Overview

**Creative North Star: "The Darkroom Contact Sheet"**

VOID//WALLS treats the browser viewport as a matte black darkroom proof table (`#0D0D0C`) laid with raw silver-gelatin contact prints (`#EDE8DF`). Artwork never sits inside rounded SaaS cards, soft drop-shadow stacks, or neon gradient halos; instead, full-bleed proof plates lock onto the tabletop through sharp zero-radius geometry and deliberate registration borders.

State and selection behave like physical proofing marks on film. Unselected plates, inactive filters, and sibling options recede behind dashed grease-pencil lines (`#3A3631`), while the active selection locks into solid archival paper (`#EDE8DF`) or china-marker vermilion (`#E8412C`) strokes. Condensed uppercase display type sets an industrial editorial tempo, leaving maximum luminance headroom for dark OLED imagery.

**Key Characteristics:**
- Matte darkroom charcoal tabletop (`#0D0D0C`) with tight stepped tray luminance (`#121210` to `#1B1A17`) rather than ambient shadows
- China-marker vermilion (`#E8412C`) strictly rationed for active frame registration, optical loupe crosshairs, and primary launch actions
- Solid-vs-dashed border grammar distinguishing locked selections (`#EDE8DF` / `#E8412C` solid) from unlit siblings (`#3A3631` dashed)
- Compressed uppercase grotesk headlines (`Barlow Condensed`) paired with crisp neutral body copy (`Manrope`) and tabular monospace frame data (`JetBrains Mono`)
- Sharp rectilinear zero-radius cuts (`0px`) everywhere except optical loupe lenses and OS-status micro-dots (`9999px`)

## Colors

A restrained darkroom palette anchored by warm archival paper against soot-matte charcoal, punctuated by a single china-marker vermilion accent.

### Primary
- **China-Marker Vermilion** (`#E8412C`): Active proof-plate registration borders, optical loupe ring and crosshair ticks, OS-match dot, active navigation underline, primary CTA fills, and key headline emphasis.
- **China-Marker Hover** (`#F2523E`): Hover state fill for primary vermilion action buttons, providing immediate tactile feedback without shifting hue family.

### Neutral
- **Darkroom Table Ground** (`#0D0D0C`): Root canvas background, scrollbar track, loupe lens backing, and high-contrast ink on vermilion or archival-paper button fills.
- **Recessed Proof Strip** (`#121210`): Filmstrip drift track well and subtle row hover state across engine ledger rows.
- **Inactive Track Tray** (`#141412`): Resting surface for unselected platform switcher tabs before inspection.
- **Elevated Light Tray** (`#151513`): Selected ledger row surface, primary action bar container, plate image loading well, and inspection detail panel.
- **Locked Registration Tray** (`#1B1A17`): Active surface for locked platform tabs, active crop aspect buttons, selected filter chips, and variant toggles.
- **Archival Contact Paper** (`#EDE8DF`): Primary body/heading ink, active registration borders, secondary button strokes, and hover-inverted button fills.
- **Silver Lead Copy** (`#B9B2A5`): Secondary narrative paragraphs in hero introductions and engine summaries where softer contrast preserves hierarchy beneath display headlines.
- **Muted Silver Caption** (`#A39C90`): Monospace frame metadata, resting navigation links, inactive filter labels, and architectural annotations.
- **Hover Proof Tick** (`#7A746A`): Hover border highlight on dashed proof plates, inactive tabs, and unlit filter chips.
- **Dashed Proof Cut** (`#3A3631`): Dashed registration strokes on inactive plates/controls, inline link underlines, and resting scrollbar thumb.
- **Table Hairline Rule** (`#262420`): Structural 1px horizontal rules dividing header, major sections, ledger rows, and footer.

### Named Rules
**The One Voice Rule.** China-marker vermilion (`#E8412C`) is the sole chromatic accent and stays below 10% of surface area, appearing only on active registration marks, loupe optics, and primary actions.

**The Solid-vs-Dashed Registration Rule.** Unselected interactive frames carry dashed borders (`1px dashed #3A3631`); locking or activating a selection snaps the stroke to solid archival paper (`#EDE8DF`) or vermilion (`#E8412C`).

## Typography

**Display Font:** `Barlow Condensed` (`sans-serif` fallback, weights `400` and `700`)
**Body Font:** `Manrope` (`system-ui, sans-serif` fallback, variable weight `400`–`800`)
**Label/Mono Font:** `JetBrains Mono` (`ui-monospace, monospace` fallback, variable weight `400`–`700`)

**Character:** Tightly compressed, high-impact uppercase condensed display type establishes an industrial archive masthead, balanced by clean geometric human-scale body prose and strictly tabular monospace metadata for frame numbers, aspect ratios, and build sizes.

### Hierarchy
- **Display** (`700`, `clamp(2.85rem, 5.9vw, 5.4rem)`, line-height `0.88`, tracking `-0.025em`): Uppercase hero thesis headline set in `Barlow Condensed`, constrained to ~14ch so lines stack cleanly without orphan words.
- **Headline** (`700`, `3rem` / `48px` desktop and `2.25rem` / `36px` mobile, line-height `1`, tracking `-0.02em`): Uppercase section headings for major darkroom bands.
- **Title** (`700`, `1.875rem` / `30px` on ledger/inspection headings; `1.125rem`–`1.75rem` on header wordmark and tab titles, line-height `1.1`, tracking `0.01em`–`0.04em`): Uppercase `Barlow Condensed` titles for individual engine rows, focused plates, and navigation masthead.
- **Body** (`400`, `0.875rem` / `14px` in ledger/section prose up to `0.9375rem`–`1.125rem` / `15px`–`18px` in hero lead copy, line-height `1.625`): `Manrope` running copy capped at `40ch`–`54ch` measure for scannable legibility on dark surfaces.
- **Label** (`400`–`800`, `0.625rem`–`0.75rem` / `10px`–`12px`, line-height `1.4`, tracking `0.06em`–`0.12em`, uppercase): `JetBrains Mono` with `font-variant-numeric: tabular-nums` for frame codes, resolutions, and release tags; `Manrope` uppercase `600`–`800` for navigation links, filter chips, and button verbs.

### Named Rules
**The Tabular Frame Ledger Rule.** Every numeric frame ID, resolution, aspect ratio, and release byte size uses `JetBrains Mono` with `tabular-nums` so metadata aligns cleanly across switching states.

**The Compressed Display Authority Rule.** Display and headline levels always render uppercase in `Barlow Condensed` (`700`) with negative letter spacing (`-0.02em` to `-0.025em`) and tight leading (`0.88`–`1.0`) to preserve vertical fold density.

## Layout

The entire layout rests on one continuous `#0D0D0C` canvas centered within a `1380px` max-width container (`px-5` `20px` mobile, `sm:px-8` `32px` tablet, `lg:px-12` `48px` desktop). Sections stack vertically with `64px` top/bottom breathing room (`pt-16 pb-16`) separated by crisp `1px solid #262420` hairline dividers rather than boxed section wrappers.

Desktop viewports (`lg: 1024px+`) split into a 12-column grid: the hero pairs a 6-column left control column with a 6-column right 2x2 contact sheet (`gap-3` `12px`, `252px` row height); the engine ledger breaks each platform row into 4-column identity, 5-column capability list, and 3-column build action; the proof gallery switches between a 4-column unclipped grid (`gap-4` `16px`) and an opt-in horizontal marquee reel (`320px` fixed card width, `42s` linear drift). Mobile viewports collapse cleanly to single-column flow (`4:3` proof plates, 3-column compact switcher tabs) with zero horizontal overflow.

### Named Rules
**The Full-Bleed Contact Table Rule.** Artwork fills its rectilinear proof plate edge-to-edge (`object-cover`) without inner card padding, floating only minimal `#0D0D0C`/90% corner tags so photographic contrast remains unobstructed.

## Elevation & Depth

Surfaces are flat by default—depth is constructed solely through tight tonal stepping across charcoal trays (`#0D0D0C` ground, `#121210` recessed strip, `#151513` elevated tray, `#1B1A17` active tray), hairline borders (`#262420`), and solid-vs-dashed stroke weight (`1px` vs `2px`). Diffused drop shadows are prohibited on cards, buttons, navigation bars, and layout containers.

### Shadow Vocabulary
- **Win32 Crop Mask** (`box-shadow: 0 0 0 999px rgba(13, 13, 12, 0.52)`): Dims the surrounding proof plate outside the active `16:9` aspect registration frame.
- **OLED Portrait Crop Mask** (`box-shadow: 0 0 0 999px rgba(13, 13, 12, 0.62)`): Deepens surrounding dimming outside the narrow `9:19.5` portrait crop frame on lit plates.
- **Optical Loupe Lens** (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7)`): Separates the floating `80px` circular magnifier ring from the magnified wallpaper plate underneath.

### Named Rules
**The Flat-By-Default Rule.** Cards, rows, buttons, and tabs never cast ambient drop shadows; box shadows appear exclusively as darkroom optical masks (`rgba(13, 13, 12, 0.52)`–`0.62`) or directly under the floating inspection loupe lens.

## Shapes

Every structural element—buttons, platform tabs, filter chips, action bars, proof plates, crop overlays, and ledger containers—uses strict zero-radius corners (`0px`). Perimeter contrast relies on `1px solid #262420` hairlines for structural containers, `1px dashed #3A3631` for unlit/inactive options, and `1px` or `2px solid` (`#EDE8DF` or `#E8412C`) for active registration.

Circular geometry (`9999px`) is restricted to two optical/status micro-elements: the `80px × 80px` circular inspection loupe (`border: 2px solid #E8412C`) with centered `12px` crosshair ticks, and the `6px × 6px` OS-detection indicator dot inside platform tabs.

## Components

Controls feel tactile, crisp, and mechanical—snapping between dashed resting states and solid registered states in `150ms` with `2px solid #E8412C` keyboard focus rings (`outline-offset: 3px`).

### Buttons
- **Shape:** Sharp rectangular cut (`0px` radius).
- **Primary:** Solid china-marker vermilion (`#E8412C`) background with darkroom ground ink (`#0D0D0C`), `800` weight uppercase `Manrope` (`14px`, `0.06em` tracking), `14px 24px` padding (`px-6 py-3.5`), paired with a `16px` action icon.
- **Hover / Focus:** Primary fill shifts to `#F2523E`; keyboard focus renders a `2px solid #E8412C` outline offset by `3px`.
- **Secondary / Ghost:** Transparent fill with `1px solid #EDE8DF` border and `#EDE8DF` ink (`12px 20px` padding), inverting cleanly to `#EDE8DF` fill and `#0D0D0C` ink on hover.

### Platform Tabs & Variant Toggles
- **Platform Tab:** 3-column equal selector (`14px` padding on tablet/desktop, `10px` mobile) pairing `Barlow Condensed` uppercase label (`18px`–`20px`) with a `10px`–`11px` monospace aspect badge, `14px`–`16px` platform icon, and optional `6px` vermilion OS-match dot. Active tab locks to `2px solid #EDE8DF` on `#1B1A17`; inactive tabs stay `1px dashed #3A3631` on `#141412` (`hover:border-[#7A746A]`).
- **Build / Aspect Toggle:** Compact `10px 4px` (`px-2.5 py-1`) monospace or uppercase micro-buttons switching between `1px solid #EDE8DF` (or `#E8412C` for crop frames) on `#1B1A17` when active and `1px dashed #3A3631` when inactive.

### Chips
- **Style:** Rectilinear `0px` filter controls (`6px 12px` padding, `12px` uppercase `Manrope` `600`, `0.06em` tracking).
- **State:** Active chip sits on `#1B1A17` with `1px solid #EDE8DF` and `#EDE8DF` text; inactive chips use transparent background, `#A39C90` ink, and `1px dashed #3A3631` border (`hover:border-[#7A746A]`).

### Cards / Containers
- **Corner Style:** Zero radius (`0px`).
- **Background:** `#151513` for active ledger rows, action bars, plate wells, and inspection detail strips; `#0D0D0C` for plate caption strips; `#121210` for the drift reel container.
- **Shadow Strategy:** Flat tonal stepping; no card drop shadows.
- **Border:** Proof plates use `2px solid #E8412C` when lit and `1px dashed #3A3631` when unlit; static containers (action bar, ledger rows, colophon) use `1px solid #262420`; inspection detail bar uses `1px dashed #3A3631`.
- **Internal Padding:** `0px` around plate imagery (edge-to-edge bleed), `16px` (`p-4`) on action bars, `20px` (`p-5`) on the inspection detail bar, and `32px 24px` (`py-8 px-6`) on desktop ledger rows.

### Navigation
- **Top Contact-Strip Header:** Flex row separated from content by `1px solid #262420` (`py-4 sm:py-6`), anchoring the `Barlow Condensed` `24px`–`28px` wordmark left (`VOID//WALLS` in `#EDE8DF` with `虚無` in `#E8412C`) and `12px` uppercase `Manrope` `600` links (`0.07em` tracking) right. The primary Web App link carries a `2px solid #E8412C` bottom border; sibling links transition `#A39C90` → `#EDE8DF`.
- **Colophon Footer:** Anchored by `1px solid #262420` (`py-10`), pairing wordmark + monospace release metadata left with uppercase direct platform and source links right.

### Optical Inspection Loupe & Crop Frame
- **Signature Component:** Interactive `80px × 80px` circular magnifier (`border-radius: 9999px`, `border: 2px solid #E8412C`, `background-size: 260% 260%`) gliding over the lit proof plate (`150ms ease-out`) with centered `12px` `1px`-wide vermilion crosshair ticks. Synced aspect overlays render `2px solid #EDE8DF` frames (`16:9` widescreen or `9:19.5` portrait) with darkroom vignette masks and `#0D0D0C` monospace labels (`9px`–`10px`).

## Do's and Don'ts

### Do:
- Do keep all containers, buttons, tabs, chips, and proof plates at `0px` border radius, reserving `9999px` solely for the `80px` optical loupe ring and `6px` OS-match dot.
- Do distinguish active/locked selections from inactive siblings using the solid (`#EDE8DF` or `#E8412C`) versus dashed (`1px dashed #3A3631`) border contract.
- Do preserve `tabular-nums` (`JetBrains Mono`) on every frame code, resolution, aspect ratio, and release file size.
- Do honor `prefers-reduced-motion: reduce` by disabling smooth scroll, stopping the `42s` filmstrip marquee animation, and clamping transition durations to `0.01ms`.
- Do maintain a visible `2px solid #E8412C` focus ring (`outline-offset: 3px`) across every interactive tab, plate, button, chip, and link.

### Don't:
- Don't add rounded corners (`4px`, `8px`, `12px`, or pill chips) to buttons, cards, or proof plates.
- Don't apply ambient drop shadows, glassmorphism blur, or SaaS gradient backgrounds to darkroom surfaces or cards.
- Don't introduce secondary or tertiary brand accent colors alongside `#E8412C`; keep `#E8412C` strictly below 10% of any viewport.
- Don't wrap proof plate artwork inside padded card frames that break edge-to-edge bleed.
- Don't run continuous reel drift automatically on load; keep the marquee paused until explicitly toggled by the visitor.
