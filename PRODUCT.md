# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Vite + React + Tailwind CSS (fast static bundle for Vercel or GitHub Pages)

## Users
Desktop ricers, OLED/AMOLED phone customizers, and wallpaper collectors arriving to either launch the web catalog immediately or install the native Windows or Android app for their device.

## Product Purpose
Standalone sister landing website (`C:\Users\HP\Projects\void-walls-landing`) acting as the front door to the VOID//WALLS ecosystem. Routes visitors cleanly across all three platforms with equal prominence: launching the live web app (`https://voidwalls.vercel.app`), downloading the Windows native `.exe`, or downloading the Android native `.apk`.

## Positioning
A single fast, static gateway linking three purpose-built implementations over one shared 3,245+ wallpaper archive (`vrsn001/void-walls`): instant WebP browsing on web (`voidwalls.vercel.app`), a native Rust + Tauri 2 desktop companion on Windows (direct Win32 wallpaper application, system tray, global shortcut), and a native Kotlin + Jetpack Compose Android app (OLED black-crusher, phone cropper, live wallpaper & audio engines).

## Operating Context
Maintained in its own sister repository separate from `wallsbyme-repo`. Deploys as a static Vite bundle to Vercel or GitHub Pages. Windows `.exe` and Android `.apk` links resolve dynamically via the GitHub Releases API (`https://api.github.com/repos/vrsn001/void-walls/releases/latest`) with a direct fallback to `https://github.com/vrsn001/void-walls/releases/latest`. Launching Web opens `https://voidwalls.vercel.app`, which stays untouched at `/` in `wallsbyme-repo`.

## Capabilities and Constraints
- Equal 3-platform routing: **Web** (`https://voidwalls.vercel.app`), **Windows** (`.exe` installer & portable), and **Android** (`.apk`).
- Client-side GitHub Releases lookup with clear loading/error fallback so downloads never dead-end if API rate limits hit.
- Optional OS detection to highlight the visitor's active platform while keeping all three platforms equally accessible.
- Static SPA/bundle architecture with zero server dependencies.
- Custom domain / final landing deployment URL: undecided.

## Brand Commitments
- Name: `VOID//WALLS` (`虚無`).
- Shared catalog & source repository: `https://github.com/vrsn001/void-walls` and `https://voidwalls.vercel.app`.
- Must never replace or alter `https://voidwalls.vercel.app` `/` web app functionality.

## Evidence on Hand
- Live web wallpaper terminal at `https://voidwalls.vercel.app` serving 3,245 wallpaper entries (`837` CDN-backed, `11` video wallpapers).
- Live WebP thumbnails accessible at `https://voidwalls.vercel.app/thumbnails/<category>/<id>.webp` (e.g., `cyberpunk/0259.webp`, `cars/0057.webp`, `misc/0163.webp`) and raw files via `https://raw.githubusercontent.com/vrsn001/void-walls/main/...`.
- Native Windows (`windows/`, Rust + Tauri 2) and Android (`android/`, Kotlin + Jetpack Compose) builds distributed via `vrsn001/void-walls` GitHub Releases.
- Absences not to invent: no fabricated user counts, download metrics, store ratings, benchmarks, testimonials, or press quotes.

## Product Principles
1. Give Web, Windows, and Android equal first-class weight in navigation and decision flow.
2. Keep launch-to-wallpaper friction near zero for web visitors heading to `voidwalls.vercel.app`.
3. Ground every visual preview and download action in real catalog thumbnails and live GitHub Releases metadata with resilient fallbacks.
4. Match the speed and lightness of the underlying apps—no heavy frameworks or gratuitous blocking scripts.

## Accessibility & Inclusion
Respect `prefers-reduced-motion`, full keyboard accessibility across platform switchers and download controls, sufficient text contrast across dark/light surfaces, and explicit pause control for any continuous ambient motion.
