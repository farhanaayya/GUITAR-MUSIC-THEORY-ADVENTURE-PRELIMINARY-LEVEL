import React, { useState } from 'react';
import { Award, Lock, Star, Trash2, Trophy, X } from 'lucide-react';
import { LEVELS } from '../data/curriculum';
import { PlayerProgress } from '../types/game';

interface BadgesModalProps {
  progress: PlayerProgress;
  onClose: () => void;
  onResetProgress: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  progress,
  onClose,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const allBadges = [
    ...LEVELS.map((l) => ({
      name: l.badgeName,
      subtitle: l.title,
      stars: progress.starsByLevel[l.id] ?? 0,
      unlocked: progress.unlockedBadges.includes(l.badgeName),
    })),
    {
      name: 'Preliminary Guitar Star',
      subtitle: 'Complete the 30-Question Boss Exam (50%+)',
      stars: progress.bossStars,
      unlocked: progress.unlockedBadges.includes('Preliminary Guitar Star'),
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Badges and Progress"
    >
      <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-pop-in">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-amber-500" />
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Badges & Progress
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close badges dialog"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {allBadges.map((b) => (
            <div
              key={b.name}
              className={`rounded-2xl border p-4 flex items-center gap-3.5 ${
                b.unlocked
                  ? 'bg-amber-50/70 border-amber-300'
                  : 'bg-slate-50 border-slate-200 opacity-75'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  b.unlocked
                    ? 'bg-amber-400 text-white'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {b.unlocked ? <Award className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-slate-900 text-base truncate">
                  {b.name}
                </p>
                <p className="text-xs text-slate-600 truncate">{b.subtitle}</p>
                <div className="flex items-center gap-0.5 mt-1">
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        n <= b.stars
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer py-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Saved Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Erase all stars and badges?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer ml-auto"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
