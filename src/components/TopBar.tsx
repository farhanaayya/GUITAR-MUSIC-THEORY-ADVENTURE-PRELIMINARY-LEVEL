import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onOpenBadges: () => void;
  onStartBoss: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  soundEnabled,
  onToggleSound,
  onGoHome,
  onOpenBadges,
  onStartBoss,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 hover:text-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
        >
          Guitar Theory Adventure
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5"
          >
            Levels
          </button>
          <button
            type="button"
            onClick={onOpenBadges}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5"
          >
            Badges
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onStartBoss}
            className="px-4 py-2 text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600 active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Boss Exam
          </button>
        </div>
      </div>
    </header>
  );
};
