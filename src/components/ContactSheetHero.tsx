import { useState } from 'react';
import { Maximize2, Monitor, Smartphone, Globe } from 'lucide-react';
import { CONTACT_PLATES, type PlatformId, type ProofPlate } from '../data/catalog';

interface ContactSheetHeroProps {
  activePlatform: PlatformId;
  onSelectPlatform: (platform: PlatformId) => void;
}

export function ContactSheetHero({
  activePlatform,
  onSelectPlatform,
}: ContactSheetHeroProps) {
  const [selectedPlateId, setSelectedPlateId] = useState<string>(CONTACT_PLATES[0].id);
  const [loupePos, setLoupePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 76,
    y: 58,
    active: false,
  });

  const activePlate: ProofPlate =
    CONTACT_PLATES.find((p) => p.id === selectedPlateId) ?? CONTACT_PLATES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(12, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    setLoupePos({ x, y, active: true });
  };

  const activeX = loupePos.active ? loupePos.x : 76;
  const activeY = loupePos.active ? loupePos.y : 58;

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Aspect Calibration Strip above Proof Sheet */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262420] pb-2.5">
        <div className="font-data text-xs uppercase tracking-[0.1em] text-[#A39C90]">
          FRAME {activePlate.frame} <span className="text-[#5C574E]">/</span> {activePlate.resolution}
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Preview crop frame">
          <button
            type="button"
            onClick={() => onSelectPlatform('web')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
              activePlatform === 'web'
                ? 'border border-[#EDE8DF] bg-[#1B1A17] text-[#EDE8DF]'
                : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:border-[#7A746A] hover:text-[#EDE8DF]'
            }`}
          >
            <Globe className="h-3 w-3" aria-hidden="true" />
            Grid
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatform('windows')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
              activePlatform === 'windows'
                ? 'border border-[#E8412C] bg-[#1B1A17] text-[#EDE8DF]'
                : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:border-[#7A746A] hover:text-[#EDE8DF]'
            }`}
          >
            <Monitor className="h-3 w-3" aria-hidden="true" />
            16:9
          </button>
          <button
            type="button"
            onClick={() => onSelectPlatform('android')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
              activePlatform === 'android'
                ? 'border border-[#E8412C] bg-[#1B1A17] text-[#EDE8DF]'
                : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:border-[#7A746A] hover:text-[#EDE8DF]'
            }`}
          >
            <Smartphone className="h-3 w-3" aria-hidden="true" />
            9:19.5
          </button>
        </div>
      </div>

      {/* Interactive 4-Plate Contact Grid sized to balance full fold height */}
      <div className="grid flex-1 grid-cols-2 gap-3 lg:auto-rows-[252px]">
        {CONTACT_PLATES.map((plate, index) => {
          const isLit = plate.id === activePlate.id;
          const isPrimaryHero = index === 0;

          return (
            <div
              key={plate.id}
              role="button"
              tabIndex={0}
              aria-pressed={isLit}
              aria-label={`Inspect proof frame ${plate.frame}: ${plate.title}`}
              onClick={() => setSelectedPlateId(plate.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPlateId(plate.id);
                }
              }}
              onPointerMove={isLit ? handlePointerMove : undefined}
              onPointerLeave={
                isLit ? () => setLoupePos((prev) => ({ ...prev, active: false })) : undefined
              }
              className={`group relative aspect-[4/3] cursor-pointer overflow-hidden bg-[#151513] text-left transition-colors lg:aspect-auto lg:h-full ${
                isLit
                  ? 'border-2 border-solid border-[#E8412C]'
                  : 'border border-dashed border-[#3A3631] hover:border-[#7A746A]'
              }`}
            >
              <img
                src={plate.thumbUrl}
                alt={`${plate.category} wallpaper frame ${plate.frame}: ${plate.title}`}
                loading="eager"
                decoding={isPrimaryHero ? 'sync' : 'async'}
                fetchPriority={isPrimaryHero ? 'high' : 'auto'}
                className={`h-full w-full object-cover transition-transform duration-300 ${
                  isLit ? 'scale-[1.01]' : 'opacity-85 group-hover:opacity-100'
                }`}
              />

              {/* Platform-specific active crop registration overlay */}
              {isLit && activePlatform === 'windows' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2.5 top-1/2 -translate-y-1/2 aspect-video border-2 border-[#EDE8DF] shadow-[0_0_0_999px_rgba(13,13,12,0.52)]"
                >
                  <span className="font-data absolute left-1.5 top-1.5 bg-[#0D0D0C]/90 px-1.5 py-0.5 text-xs tracking-[0.04em] text-[#EDE8DF]">
                    16:9 WIN32 FILL
                  </span>
                </div>
              )}

              {isLit && activePlatform === 'android' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 left-1/2 -translate-x-1/2 aspect-[9/19.5] border-2 border-[#EDE8DF] shadow-[0_0_0_999px_rgba(13,13,12,0.62)]"
                >
                  <span className="font-data absolute left-1/2 top-1.5 -translate-x-1/2 whitespace-nowrap bg-[#0D0D0C]/95 px-1.5 py-0.5 text-xs tracking-[0.02em] text-[#EDE8DF]">
                    9:19.5 OLED
                  </span>
                </div>
              )}

              {/* True optical magnification inside the china-marker loupe ring */}
              {isLit && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-12 w-12 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-[#E8412C] bg-[#0D0D0C] shadow-[0_8px_24px_rgba(0,0,0,0.7)] transition-[left,top] duration-150 ease-out"
                  style={{
                    left: `${activeX}%`,
                    top: `${activeY}%`,
                    backgroundImage: `url("${plate.thumbUrl}")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '260% 260%',
                    backgroundPosition: `${activeX}% ${activeY}%`,
                  }}
                >
                  <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[#E8412C]/85" />
                  <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-[#E8412C]/85" />
                </div>
              )}

              {/* Compact floating corner frame tag so artwork bleeds cleanly to plate edges */}
              <div className="pointer-events-none absolute bottom-1.5 left-1.5 inline-flex items-center gap-1.5 bg-[#0D0D0C]/90 px-1.5 py-0.5 sm:bottom-2 sm:left-2 sm:px-2 sm:py-1">
                <span className="font-data whitespace-nowrap text-xs uppercase tracking-[0.04em] text-[#EDE8DF] sm:tracking-[0.06em]">
                  {plate.frame} · {plate.category}
                </span>
                {isLit && (
                  <Maximize2 className="h-3 w-3 text-[#E8412C]" aria-hidden="true" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lit Frame Ledger Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262420] pt-2.5 text-xs text-[#A39C90]">
        <span>
          Active plate: <strong className="font-semibold text-[#EDE8DF]">{activePlate.title}</strong>
        </span>
        <span className="font-data text-xs uppercase tracking-[0.06em]">
          {activePlatform === 'web' && 'FULL CATALOG STREAM'}
          {activePlatform === 'windows' && 'CTRL+ALT+W HOTKEY READY'}
          {activePlatform === 'android' && 'TRUE-BLACK OLED CRUSHER'}
        </span>
      </div>
    </div>
  );
}
