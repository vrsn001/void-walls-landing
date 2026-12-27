import { useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { FILMSTRIP_PLATES, WEB_APP_URL, type ProofPlate } from '../data/catalog';

const CATEGORIES = ['All', 'Cyberpunk', 'Cars', 'Tokyo Night', 'Abstract'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function FilmstripGallery() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [driftActive, setDriftActive] = useState<boolean>(false);
  const [focusedPlate, setFocusedPlate] = useState<ProofPlate>(FILMSTRIP_PLATES[0]);

  const filteredPlates =
    selectedCategory === 'All'
      ? FILMSTRIP_PLATES
      : FILMSTRIP_PLATES.filter((plate) => plate.category === selectedCategory);

  return (
    <section id="archive" className="border-t border-[#262420] pt-16 pb-16">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase tracking-[-0.02em] text-[#EDE8DF] sm:text-5xl">
            Live Catalog Proof Strip
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#A39C90]">
            Real WebP plates served straight from voidwalls.vercel.app. Filter by category or
            toggle reel drift to inspect any plate before opening the full 3,245+ archive.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter proof strip">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    const next =
                      category === 'All'
                        ? FILMSTRIP_PLATES[0]
                        : FILMSTRIP_PLATES.find((p) => p.category === category);
                    if (next) setFocusedPlate(next);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                    active
                      ? 'border border-[#EDE8DF] bg-[#1B1A17] text-[#EDE8DF]'
                      : 'border border-dashed border-[#3A3631] text-[#A39C90] hover:border-[#7A746A] hover:text-[#EDE8DF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              if (selectedCategory !== 'All') setSelectedCategory('All');
              setDriftActive((prev) => !prev);
            }}
            aria-pressed={driftActive}
            className="inline-flex items-center gap-1.5 border border-dashed border-[#3A3631] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#EDE8DF] hover:border-[#E8412C]"
          >
            {driftActive ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#E8412C]" aria-hidden="true" />
                Pause Drift
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#E8412C]" aria-hidden="true" />
                Drift Reel
              </>
            )}
          </button>
        </div>
      </div>

      {/* Unclipped 4-column contact sheet by default; continuous pan only when Drift Reel is toggled */}
      {selectedCategory === 'All' && driftActive ? (
        <div className="overflow-hidden border-y border-[#262420] bg-[#121210] py-4">
          <div className="strip-track flex w-max gap-4" data-paused="false">
            {[...FILMSTRIP_PLATES, ...FILMSTRIP_PLATES].map((plate, index) => {
              const isSelected = plate.id === focusedPlate.id;
              return (
                <button
                  key={`${plate.id}-${index}`}
                  type="button"
                  onClick={() => setFocusedPlate(plate)}
                  className={`group relative w-80 shrink-0 overflow-hidden text-left transition-colors ${
                    isSelected
                      ? 'border-2 border-solid border-[#E8412C]'
                      : 'border border-dashed border-[#3A3631] hover:border-[#EDE8DF]'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#151513]">
                    <img
                      src={plate.thumbUrl}
                      alt={`${plate.title} (${plate.category})`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 bg-[#0D0D0C] px-3.5 py-2.5">
                    <div className="flex items-center justify-between font-data text-[10px] uppercase tracking-[0.08em] text-[#A39C90]">
                      <span>FRAME {plate.frame}</span>
                      <span>{plate.category}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#EDE8DF]">{plate.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPlates.map((plate) => {
            const isSelected = plate.id === focusedPlate.id;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setFocusedPlate(plate)}
                className={`overflow-hidden text-left transition-colors ${
                  isSelected
                    ? 'border-2 border-solid border-[#E8412C]'
                    : 'border border-dashed border-[#3A3631] hover:border-[#EDE8DF]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#151513]">
                  <img
                    src={plate.thumbUrl}
                    alt={`${plate.title} (${plate.category})`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-0.5 bg-[#0D0D0C] px-3.5 py-2.5">
                  <div className="flex items-center justify-between font-data text-[10px] uppercase tracking-[0.08em] text-[#A39C90]">
                    <span>FRAME {plate.frame}</span>
                    <span>{plate.resolution}</span>
                  </div>
                  <span className="text-sm font-semibold text-[#EDE8DF]">{plate.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Inspection Loupe Detail Bar */}
      <div className="mt-6 grid grid-cols-1 items-center gap-6 border border-dashed border-[#3A3631] bg-[#151513] p-5 md:grid-cols-12">
        <div className="aspect-video overflow-hidden border border-[#262420] md:col-span-4">
          <img
            src={focusedPlate.thumbUrl}
            alt={`Selected plate ${focusedPlate.title}`}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-5">
          <h3 className="font-display text-3xl font-bold uppercase text-[#EDE8DF]">
            {focusedPlate.title}
          </h3>
          <p className="font-data text-xs text-[#A39C90]">
            FRAME {focusedPlate.frame} · {focusedPlate.category} · {focusedPlate.resolution} ·{' '}
            {focusedPlate.rawPath}
          </p>
        </div>
        <div className="flex md:col-span-3 md:justify-end">
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 border border-[#EDE8DF] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.06em] text-[#EDE8DF] transition-colors hover:bg-[#EDE8DF] hover:text-[#0D0D0C] md:w-auto"
          >
            Browse All 3,245+
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
