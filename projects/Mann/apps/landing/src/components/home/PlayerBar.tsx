import { FEATURED_TRACK } from '@/lib/constants';
import { Waveform } from '@/components/ui/Waveform';

export function PlayerBar() {
  return (
    <div className="sticky top-[65px] z-40 border-y border-mann-border bg-mann-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3 lg:px-10">
        <div className="hidden min-w-0 sm:block sm:w-40">
          <p className="truncate text-sm font-medium">{FEATURED_TRACK.title}</p>
          <p className="truncate text-xs text-white/45">{FEATURED_TRACK.artist}</p>
        </div>

        <div className="flex flex-1 items-center justify-center gap-4">
          <div className="hidden items-center gap-3 text-white/40 sm:flex">
            <span className="text-lg">⏮</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mann-orange text-sm">
              ▶
            </span>
            <span className="text-lg">⏭</span>
          </div>
          <div className="hidden flex-1 items-center gap-3 md:flex">
            <span className="text-xs text-white/35">1:24</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/3 rounded-full bg-mann-orange" />
            </div>
            <span className="text-xs text-white/35">3:45</span>
          </div>
          <Waveform bars={16} className="md:hidden" />
        </div>

        <button
          type="button"
          className="shrink-0 rounded-full bg-mann-magenta px-4 py-2 text-xs font-semibold hover:bg-mann-magenta-hover"
        >
          Support Artist
        </button>
      </div>
    </div>
  );
}
