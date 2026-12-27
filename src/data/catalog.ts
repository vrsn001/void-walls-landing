export type PlatformId = 'web' | 'windows' | 'android';

export interface ProofPlate {
  id: string;
  frame: string;
  title: string;
  category: 'Cyberpunk' | 'Cars' | 'Tokyo Night' | 'Abstract';
  resolution: string;
  thumbUrl: string;
  rawPath: string;
}

export interface PlatformSpec {
  id: PlatformId;
  name: string;
  formatLabel: string;
  cropLabel: string;
  aspectBadge: string;
  summary: string;
  architecture: string;
  highlights: string[];
  ctaVerb: string;
}

export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sizeLabel: string;
}

export interface ReleaseLookupResult {
  status: 'loading' | 'ready' | 'fallback';
  tagName: string | null;
  publishedDate: string | null;
  windowsInstaller: ReleaseAssetInfo | null;
  windowsPortable: ReleaseAssetInfo | null;
  androidApk: ReleaseAssetInfo | null;
  releasePageUrl: string;
}

export const WEB_APP_URL = 'https://voidwalls.vercel.app';
export const GITHUB_REPO_URL = 'https://github.com/vrsn001/void-walls';
export const GITHUB_RELEASES_URL = 'https://github.com/vrsn001/void-walls/releases/latest';
export const GITHUB_RELEASES_API = 'https://api.github.com/repos/vrsn001/void-walls/releases/latest';

export const PLATFORM_SPECS: Record<PlatformId, PlatformSpec> = {
  web: {
    id: 'web',
    name: 'Web Terminal',
    formatLabel: 'Zero-Install Browser Catalog',
    cropLabel: 'Full Multi-Column Grid',
    aspectBadge: 'GRID // WEBP',
    summary:
      'Open the entire 3,245+ wallpaper archive directly in any desktop or mobile browser with progressive WebP previews and instant lossless downloads.',
    architecture: 'Next.js Static Export · WebP Thumbnails',
    highlights: [
      'Progressive WebP streaming across 50+ curated categories',
      'Instant keyboard search, resolution badges, and live video previews',
      'Runs standalone at voidwalls.vercel.app with zero account gate',
    ],
    ctaVerb: 'Launch Web App',
  },
  windows: {
    id: 'windows',
    name: 'Windows Desktop',
    formatLabel: 'Rust + Tauri 2 Native .EXE',
    cropLabel: '16:9 Widescreen Frame',
    aspectBadge: '16:9 // WIN32',
    summary:
      'Lightweight desktop companion that sets multi-monitor wallpapers natively via Win32 SystemParametersInfoW, lives quietly in the tray, and responds to Ctrl+Alt+W.',
    architecture: 'Rust Backend + React WebView2 (.exe)',
    highlights: [
      'One-click Win32 wallpaper application (Fill, Fit, Span, Center)',
      'Global Ctrl+Alt+W spotlight shuffle + persistent system tray control',
      'Available as x64 installer (*setup.exe) and standalone portable binary',
    ],
    ctaVerb: 'Download Windows .EXE',
  },
  android: {
    id: 'android',
    name: 'Android OLED',
    formatLabel: 'Kotlin + Jetpack Compose .APK',
    cropLabel: '9:19.5 Portrait Crop',
    aspectBadge: '9:19.5 // OLED',
    summary:
      'Built from scratch for OLED displays with a true-black crusher, desktop-to-phone aspect cropper, procedural synth, and native live wallpaper engine.',
    architecture: 'Native Kotlin + Jetpack Compose + Coil 3 (.apk)',
    highlights: [
      'Black Crusher & Rice Forge color calibration for zero-pixel-glow AMOLED blacks',
      'Built-in desktop-to-phone 9:19.5 portrait cropper before applying',
      'Integrated VoidLiveWallpaperService and ambient background soundscape',
    ],
    ctaVerb: 'Download Android .APK',
  },
};

export const CONTACT_PLATES: ProofPlate[] = [
  {
    id: 'plate-0259',
    frame: '259A',
    title: 'Neon Precinct Midnight',
    category: 'Cyberpunk',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/cyberpunk/0259.webp`,
    rawPath: 'cyberpunk/0259.png',
  },
  {
    id: 'plate-0057',
    frame: '057B',
    title: 'Cockpit Wet Asphalt',
    category: 'Cars',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/cars/0057.webp`,
    rawPath: 'cars/0057.png',
  },
  {
    id: 'plate-0163',
    frame: '163C',
    title: 'Monolith Mist Grain',
    category: 'Abstract',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/misc/0163.webp`,
    rawPath: 'misc/0163.png',
  },
  {
    id: 'plate-0202',
    frame: '202D',
    title: 'Shinjuku Rain Overpass',
    category: 'Tokyo Night',
    resolution: '2560 × 1440',
    thumbUrl: `${WEB_APP_URL}/thumbnails/tokyo-night/0202.webp`,
    rawPath: 'tokyo-night/0202.png',
  },
];

export const FILMSTRIP_PLATES: ProofPlate[] = [
  ...CONTACT_PLATES,
  {
    id: 'plate-0279',
    frame: '279E',
    title: 'Sector 04 Rain Terminal',
    category: 'Cyberpunk',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/cyberpunk/0279.webp`,
    rawPath: 'cyberpunk/0279.png',
  },
  {
    id: 'plate-0204',
    frame: '204F',
    title: 'Midnight Express Coupe',
    category: 'Cars',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/cars/0204.webp`,
    rawPath: 'cars/0204.png',
  },
  {
    id: 'plate-catalina',
    frame: '310G',
    title: 'Tokyo Bay Overlook',
    category: 'Tokyo Night',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/tokyo-night/catalina_wallpaper.webp`,
    rawPath: 'tokyo-night/catalina_wallpaper.jpg',
  },
  {
    id: 'plate-liquid',
    frame: '007H',
    title: 'Suspended Obsidian Liquid',
    category: 'Abstract',
    resolution: '3840 × 2160',
    thumbUrl: `${WEB_APP_URL}/thumbnails/abstract/a_black_liquid_floating_in_the_air.webp`,
    rawPath: 'abstract/a_black_liquid_floating_in_the_air.jpg',
  },
];

export function detectVisitorPlatform(): PlatformId {
  if (typeof navigator === 'undefined') return 'web';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('android')) return 'android';
  if (ua.includes('windows')) return 'windows';
  return 'web';
}

function formatBytesToMb(bytes?: number): string {
  if (!bytes || !Number.isFinite(bytes)) return 'Latest build';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseLookupResult> {
  const fallback: ReleaseLookupResult = {
    status: 'fallback',
    tagName: null,
    publishedDate: null,
    windowsInstaller: null,
    windowsPortable: null,
    androidApk: null,
    releasePageUrl: GITHUB_RELEASES_URL,
  };

  try {
    const response = await fetch(GITHUB_RELEASES_API, {
      signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });
    if (!response.ok) return fallback;

    const payload = (await response.json()) as {
      tag_name?: string;
      published_at?: string;
      html_url?: string;
      assets?: Array<{
        name?: string;
        browser_download_url?: string;
        size?: number;
      }>;
    };

    const assets = Array.isArray(payload.assets) ? payload.assets : [];
    const exeAssets = assets.filter((a) => a.name?.toLowerCase().endsWith('.exe'));
    const installerAsset =
      exeAssets.find((a) => a.name?.toLowerCase().includes('setup')) ?? exeAssets[0];
    const portableAsset = exeAssets.find((a) => a.name?.toLowerCase().includes('portable'));
    const apkAsset = assets.find((a) => a.name?.toLowerCase().endsWith('.apk'));

    const publishedDate = payload.published_at
      ? new Date(payload.published_at).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : null;

    return {
      status: installerAsset || portableAsset || apkAsset ? 'ready' : 'fallback',
      tagName: payload.tag_name ?? null,
      publishedDate,
      windowsInstaller: installerAsset?.browser_download_url
        ? {
            name: installerAsset.name ?? 'VOID-WALLS-setup.exe',
            url: installerAsset.browser_download_url,
            sizeLabel: formatBytesToMb(installerAsset.size),
          }
        : null,
      windowsPortable: portableAsset?.browser_download_url
        ? {
            name: portableAsset.name ?? 'VOID-WALLS-portable.exe',
            url: portableAsset.browser_download_url,
            sizeLabel: formatBytesToMb(portableAsset.size),
          }
        : null,
      androidApk: apkAsset?.browser_download_url
        ? {
            name: apkAsset.name ?? 'VOID-WALLS.apk',
            url: apkAsset.browser_download_url,
            sizeLabel: formatBytesToMb(apkAsset.size),
          }
        : null,
      releasePageUrl: payload.html_url || GITHUB_RELEASES_URL,
    };
  } catch {
    return fallback;
  }
}
