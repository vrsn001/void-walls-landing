import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Globe, Monitor, Smartphone } from 'lucide-react';
import { ContactSheetHero } from './components/ContactSheetHero';
import { EngineLedger } from './components/EngineLedger';
import { FilmstripGallery } from './components/FilmstripGallery';
import {
  detectVisitorPlatform,
  fetchLatestRelease,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  PLATFORM_SPECS,
  WEB_APP_URL,
  type PlatformId,
  type ReleaseLookupResult,
} from './data/catalog';

const PLATFORM_ORDER: PlatformId[] = ['web', 'windows', 'android'];

export function App() {
  const [detectedPlatform] = useState<PlatformId>(() => detectVisitorPlatform());
  const [activePlatform, setActivePlatform] = useState<PlatformId>(() => detectVisitorPlatform());
  const [windowsVariant, setWindowsVariant] = useState<'installer' | 'portable'>('installer');
  const [releaseInfo, setReleaseInfo] = useState<ReleaseLookupResult>({
    status: 'loading',
    tagName: null,
    publishedDate: null,
    windowsInstaller: null,
    windowsPortable: null,
    androidApk: null,
    releasePageUrl: GITHUB_RELEASES_URL,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);

    fetchLatestRelease(controller.signal).then((result) => {
      setReleaseInfo(result);
      window.clearTimeout(timer);
    });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const activeSpec = PLATFORM_SPECS[activePlatform];
  const chosenWinAsset =
    windowsVariant === 'portable'
      ? releaseInfo.windowsPortable ?? releaseInfo.windowsInstaller
      : releaseInfo.windowsInstaller ?? releaseInfo.windowsPortable;

  const getPrimaryHref = (platform: PlatformId): string => {
    if (platform === 'web') return WEB_APP_URL;
    if (platform === 'windows') {
      return chosenWinAsset?.url ?? releaseInfo.releasePageUrl ?? GITHUB_RELEASES_URL;
    }
    return releaseInfo.androidApk?.url ?? releaseInfo.releasePageUrl ?? GITHUB_RELEASES_URL;
  };

  const getPrimaryMeta = (platform: PlatformId): string => {
    if (platform === 'web') return 'voidwalls.vercel.app · WebP stream';
    if (platform === 'windows') {
      if (chosenWinAsset) {
        return `${releaseInfo.tagName ?? 'Latest'} · ${chosenWinAsset.sizeLabel} · Win32 .EXE`;
      }
      return releaseInfo.status === 'loading'
        ? 'Checking GitHub Releases…'
        : 'GitHub Releases · x64 .EXE';
    }
    if (releaseInfo.androidApk) {
      return `${releaseInfo.tagName ?? 'Latest'} · ${releaseInfo.androidApk.sizeLabel} · Android .APK`;
    }
    return releaseInfo.status === 'loading'
      ? 'Checking GitHub Releases…'
      : 'GitHub Releases · Android .APK';
  };

  return (
    <div className="min-h-screen bg-[#0D0D0C] text-[#EDE8DF]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Darkroom Contact-Strip Navigation Bar */}
        <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-[#262420] py-4 sm:py-6">
          <a
            href="#"
            className="font-display text-2xl font-bold tracking-[0.04em] text-[#EDE8DF] no-underline sm:text-3xl"
          >
            VOID//WALLS<span className="ml-1.5 text-[#E8412C]">虚無</span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
            <a
              href="#engines"
              className="text-xs font-semibold uppercase tracking-[0.07em] text-[#A39C90] transition-colors hover:text-[#EDE8DF]"
            >
              Platforms
            </a>
            <a
              href="#archive"
              className="hidden text-xs font-semibold uppercase tracking-[0.07em] text-[#A39C90] transition-colors hover:text-[#EDE8DF] sm:inline"
            >
              Proof Strip
            </a>
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b-2 border-[#E8412C] pb-0.5 text-xs font-semibold uppercase tracking-[0.07em] text-[#EDE8DF] hover:text-[#E8412C]"
            >
              Web App
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.07em] text-[#A39C90] transition-colors hover:text-[#EDE8DF]"
            >
              Releases
            </a>
          </nav>
        </header>

        <main>
          {/* First Viewport: Asymmetrical Darkroom Proof Sheet */}
          <section className="grid grid-cols-1 items-stretch gap-8 py-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
            {/* Left Thesis & Platform Switcher */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <h1
                id="hero-thesis"
                className="font-display max-w-[14ch] text-[clamp(2.85rem,5.9vw,5.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.025em] text-[#EDE8DF]"
              >
                ONE ARCHIVE. <br />
                THREE <span className="text-[#E8412C]">ENGINES</span>. <br />
                ZERO BLOAT.
              </h1>

              <p className="mt-3.5 max-w-[50ch] text-base leading-relaxed text-[#B9B2A5] sm:mt-5 sm:text-lg">
                3,245+ dark OLED and desktop wallpapers stored in one curated archive. Launch the
                live browser catalog on <span className="text-[#EDE8DF]">voidwalls.vercel.app</span>{' '}
                or grab the native Windows and Android installers built specifically for your
                screen.
              </p>

              {/* Solid-vs-Dashed Equal 3-Platform Track Selector */}
              <div
                className="mt-5 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-3"
                role="tablist"
                aria-label="Choose your VOID//WALLS platform"
              >
                {PLATFORM_ORDER.map((id) => {
                  const spec = PLATFORM_SPECS[id];
                  const isActive = activePlatform === id;
                  const isOsMatch = detectedPlatform === id;
                  const Icon = id === 'web' ? Globe : id === 'windows' ? Monitor : Smartphone;

                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePlatform(id)}
                      className={`flex h-full flex-col justify-between gap-1.5 p-2.5 text-left transition-colors sm:p-3.5 ${
                        isActive
                          ? 'border-2 border-solid border-[#EDE8DF] bg-[#1B1A17]'
                          : 'border border-dashed border-[#3A3631] bg-[#141412] hover:border-[#7A746A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-display text-lg font-bold uppercase tracking-[0.03em] text-[#EDE8DF] sm:text-xl">
                          {id === 'web' ? 'WEB' : id === 'windows' ? 'WINDOWS' : 'ANDROID'}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          {isOsMatch && (
                            <span
                              title="Detected current platform"
                              aria-label="Detected current platform"
                              className="h-1.5 w-1.5 rounded-full bg-[#E8412C]"
                            />
                          )}
                          <Icon
                            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isActive ? 'text-[#E8412C]' : 'text-[#A39C90]'}`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <span className="font-data whitespace-nowrap text-xs tracking-[-0.03em] text-[#A39C90] sm:tracking-normal">
                        {spec.aspectBadge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Primary Action + Sibling Direct Shortcuts */}
              <div className="mt-4 flex flex-col gap-3 border border-[#262420] bg-[#151513] p-3.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                <div>
                  <div className="text-sm font-bold text-[#EDE8DF]">{activeSpec.formatLabel}</div>
                  <div className="font-data mt-0.5 text-xs text-[#A39C90]">
                    {getPrimaryMeta(activePlatform)}
                  </div>
                </div>

                <a
                  id="primary-platform-action"
                  href={getPrimaryHref(activePlatform)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#E8412C] px-6 py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-[#0D0D0C] transition-colors hover:bg-[#f2523e]"
                >
                  {activePlatform === 'web' ? (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  {activeSpec.ctaVerb}
                </a>
              </div>

              {/* Direct one-line access for the two sibling platforms */}
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A39C90]">
                <span>Direct links:</span>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#EDE8DF] underline decoration-[#3A3631] hover:decoration-[#E8412C]"
                >
                  voidwalls.vercel.app
                </a>
                <a
                  href={chosenWinAsset?.url ?? GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#EDE8DF] underline decoration-[#3A3631] hover:decoration-[#E8412C]"
                >
                  Windows .EXE
                </a>
                <a
                  href={releaseInfo.androidApk?.url ?? GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#EDE8DF] underline decoration-[#3A3631] hover:decoration-[#E8412C]"
                >
                  Android .APK
                </a>
              </div>
            </div>

            {/* Right Interactive 4-Frame Darkroom Contact Sheet */}
            <div className="lg:col-span-6">
              <ContactSheetHero
                activePlatform={activePlatform}
                onSelectPlatform={setActivePlatform}
              />
            </div>
          </section>

          <EngineLedger
            activePlatform={activePlatform}
            detectedPlatform={detectedPlatform}
            releaseInfo={releaseInfo}
            windowsVariant={windowsVariant}
            onChangeWindowsVariant={setWindowsVariant}
            onSelectPlatform={setActivePlatform}
          />

          <FilmstripGallery />
        </main>

        {/* Anchored Colophon Footer */}
        <footer className="border-t border-[#262420] py-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#EDE8DF]">
                VOID//WALLS <span className="text-[#E8412C]">虚無</span>
              </div>
              <p className="font-data mt-1 text-balance text-xs uppercase tracking-[0.08em] text-[#A39C90] sm:whitespace-nowrap">
                {releaseInfo.tagName
                  ? `LATEST RELEASE ${releaseInfo.tagName}${releaseInfo.publishedDate ? ` · ${releaseInfo.publishedDate}` : ''}`
                  : 'ARCHIVE: vrsn001/void-walls'}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-[0.07em] text-[#A39C90]">
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EDE8DF] hover:text-[#E8412C]"
              >
                Launch Web
              </a>
              <a
                href={chosenWinAsset?.url ?? GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EDE8DF] hover:text-[#E8412C]"
              >
                Windows .EXE
              </a>
              <a
                href={releaseInfo.androidApk?.url ?? GITHUB_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EDE8DF] hover:text-[#E8412C]"
              >
                Android .APK
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EDE8DF]"
              >
                GitHub Source
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
