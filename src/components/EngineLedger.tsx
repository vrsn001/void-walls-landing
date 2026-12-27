import { ArrowUpRight, Check, Download, Globe, Monitor, Smartphone } from 'lucide-react';
import {
  GITHUB_RELEASES_URL,
  PLATFORM_SPECS,
  WEB_APP_URL,
  type PlatformId,
  type ReleaseLookupResult,
} from '../data/catalog';

interface EngineLedgerProps {
  activePlatform: PlatformId;
  detectedPlatform: PlatformId;
  releaseInfo: ReleaseLookupResult;
  windowsVariant: 'installer' | 'portable';
  onChangeWindowsVariant: (variant: 'installer' | 'portable') => void;
  onSelectPlatform: (platform: PlatformId) => void;
}

export function EngineLedger({
  activePlatform,
  detectedPlatform,
  releaseInfo,
  windowsVariant,
  onChangeWindowsVariant,
  onSelectPlatform,
}: EngineLedgerProps) {
  const chosenWindowsAsset =
    windowsVariant === 'portable'
      ? releaseInfo.windowsPortable ?? releaseInfo.windowsInstaller
      : releaseInfo.windowsInstaller ?? releaseInfo.windowsPortable;

  const rows: Array<{
    id: PlatformId;
    icon: typeof Globe;
    href: string;
    external: boolean;
    badgeText: string;
    actionLabel: string;
  }> = [
    {
      id: 'web',
      icon: Globe,
      href: WEB_APP_URL,
      external: true,
      badgeText: '3,245+ WALLPAPERS · LIVE',
      actionLabel: 'Launch Web App',
    },
    {
      id: 'windows',
      icon: Monitor,
      href: chosenWindowsAsset?.url ?? releaseInfo.releasePageUrl ?? GITHUB_RELEASES_URL,
      external: true,
      badgeText: chosenWindowsAsset
        ? `${releaseInfo.tagName ?? 'RELEASE'} · ${chosenWindowsAsset.sizeLabel}`
        : releaseInfo.status === 'loading'
          ? 'CHECKING GITHUB RELEASES…'
          : 'GITHUB RELEASES (.EXE)',
      actionLabel: chosenWindowsAsset
        ? `Download ${windowsVariant === 'portable' && releaseInfo.windowsPortable ? 'Portable .EXE' : 'Installer .EXE'}`
        : 'Get Windows .EXE',
    },
    {
      id: 'android',
      icon: Smartphone,
      href: releaseInfo.androidApk?.url ?? releaseInfo.releasePageUrl ?? GITHUB_RELEASES_URL,
      external: true,
      badgeText: releaseInfo.androidApk
        ? `${releaseInfo.tagName ?? 'RELEASE'} · ${releaseInfo.androidApk.sizeLabel}`
        : releaseInfo.status === 'loading'
          ? 'CHECKING GITHUB RELEASES…'
          : 'GITHUB RELEASES (.APK)',
      actionLabel: releaseInfo.androidApk ? 'Download .APK' : 'Get Android .APK',
    },
  ];

  return (
    <section id="engines" className="border-t border-[#262420] pt-16 pb-14">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="font-display text-4xl font-bold uppercase tracking-[-0.02em] text-[#EDE8DF] sm:text-5xl">
          Three Native Builds. One Shared Archive.
        </h2>
        <p className="max-w-[44ch] text-sm leading-relaxed text-[#A39C90]">
          Every build reads the exact same curated 3,245+ catalog without accounts, subscriptions,
          or duplicate wrappers.
        </p>
      </div>

      <div className="divide-y divide-[#262420] border-y border-[#262420]">
        {rows.map((row) => {
          const spec = PLATFORM_SPECS[row.id];
          const Icon = row.icon;
          const isSelected = activePlatform === row.id;
          const isDetected = detectedPlatform === row.id;

          return (
            <article
              key={row.id}
              className={`grid grid-cols-1 gap-6 px-4 py-8 transition-colors sm:px-6 lg:grid-cols-12 lg:items-start ${
                isSelected ? 'bg-[#151513]' : 'bg-transparent hover:bg-[#121210]'
              }`}
            >
              {/* Left track identity */}
              <div className="flex flex-col gap-2 lg:col-span-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectPlatform(row.id)}
                    className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                      isSelected
                        ? 'border-[#E8412C] bg-[#E8412C] text-[#0D0D0C]'
                        : 'border-dashed border-[#3A3631] text-[#EDE8DF] hover:border-[#EDE8DF]'
                    }`}
                    aria-label={`Select ${spec.name} preview`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-[0.01em] text-[#EDE8DF]">
                      {spec.name}
                    </h3>
                    <div className="font-data text-[11px] uppercase tracking-[0.08em] text-[#A39C90]">
                      {spec.architecture}
                      {isDetected ? ' · YOUR OS' : ''}
                    </div>
                  </div>
                </div>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-[#B9B2A5]">
                  {spec.summary}
                </p>
              </div>

              {/* Middle concrete capabilities */}
              <ul className="flex flex-col gap-2.5 lg:col-span-5 lg:pt-1">
                {spec.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#EDE8DF]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E8412C]"
                      aria-hidden="true"
                    />
                    <span className="max-w-[54ch] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Right launch / download control */}
              <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                <span className="font-data text-[11px] uppercase tracking-[0.08em] text-[#A39C90]">
                  {row.badgeText}
                </span>

                {row.id === 'windows' &&
                  releaseInfo.windowsInstaller &&
                  releaseInfo.windowsPortable && (
                    <div className="flex gap-1.5" role="group" aria-label="Windows build format">
                      <button
                        type="button"
                        onClick={() => onChangeWindowsVariant('installer')}
                        className={`px-2.5 py-1 font-data text-[11px] uppercase tracking-[0.06em] ${
                          windowsVariant === 'installer'
                            ? 'border border-[#EDE8DF] bg-[#1B1A17] text-[#EDE8DF]'
                            : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:text-[#EDE8DF]'
                        }`}
                      >
                        Installer
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeWindowsVariant('portable')}
                        className={`px-2.5 py-1 font-data text-[11px] uppercase tracking-[0.06em] ${
                          windowsVariant === 'portable'
                            ? 'border border-[#EDE8DF] bg-[#1B1A17] text-[#EDE8DF]'
                            : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:text-[#EDE8DF]'
                        }`}
                      >
                        Portable
                      </button>
                    </div>
                  )}

                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold uppercase tracking-[0.06em] transition-colors lg:w-auto ${
                    isSelected
                      ? 'bg-[#E8412C] text-[#0D0D0C] hover:bg-[#f2523e]'
                      : 'border border-[#EDE8DF] bg-transparent text-[#EDE8DF] hover:bg-[#EDE8DF] hover:text-[#0D0D0C]'
                  }`}
                >
                  {row.id === 'web' ? (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  {row.actionLabel}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
