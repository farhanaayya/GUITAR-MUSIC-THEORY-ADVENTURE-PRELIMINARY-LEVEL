import React, { useEffect } from 'react';
import { Award, CheckCircle2, Clock, Home, RotateCcw, Star, Target } from 'lucide-react';
import { LEVELS } from '../data/curriculum';
import { RoundSummary } from '../types/game';
import { soundEngine } from '../utils/audio';

interface ResultsScreenProps {
  summary: RoundSummary;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  summary,
  onPlayAgain,
  onGoHome,
}) => {
  useEffect(() => {
    if (summary.stars >= 1) {
      soundEngine.playVictorySfx();
    }
  }, [summary.stars]);

  const getEncouragingMessage = (pct: number) => {
    if (pct >= 90) return "Amazing! You've Mastered This Level!";
    if (pct >= 75) return "Excellent! You're a Music Star!";
    if (pct >= 50) return 'Great Job! Keep Practicing!';
    return 'Almost There! Try Again!';
  };

  const levelTitle =
    summary.levelId === 'boss'
      ? 'Preliminary Boss Challenge'
      : LEVELS.find((l) => l.id === summary.levelId)?.title ?? 'Music Adventure';

  const mins = Math.floor(summary.timeTakenSec / 60);
  const secs = summary.timeTakenSec % 60;
  const formattedTime = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  const confettiPieces = summary.stars >= 2
    ? [
        { left: '12%', bg: '#f59e0b', delay: '0ms' },
        { left: '24%', bg: '#0284c7', delay: '120ms' },
        { left: '38%', bg: '#10b981', delay: '60ms' },
        { left: '54%', bg: '#f43f5e', delay: '180ms' },
        { left: '68%', bg: '#8b5cf6', delay: '90ms' },
        { left: '84%', bg: '#f59e0b', delay: '150ms' },
      ]
    : [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="relative overflow-hidden bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 space-y-8 animate-pop-in">
        {/* Celebratory Confetti Particles */}
        {confettiPieces.map((piece, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 w-3 h-3 rounded-sm animate-confetti"
            style={{
              left: piece.left,
              backgroundColor: piece.bg,
              animationDelay: piece.delay,
            }}
          />
        ))}

        {/* Trophy & Title */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-28 h-28 rounded-2xl overflow-hidden border border-amber-200 bg-amber-50 animate-float-slow">
            <img
              src="/src/assets/images/music_star_trophy_1797433188868.jpg"
              alt="Musical Star Trophy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-sky-700 tracking-wide">
              {levelTitle} · {summary.mode.toUpperCase()}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {getEncouragingMessage(summary.percentage)}
            </h1>
          </div>

          {/* 1–3 Stars */}
          <div className="flex items-center gap-2 py-1" aria-label={`Earned ${summary.stars} out of 3 stars`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-10 h-10 transition-transform ${
                  n <= summary.stars
                    ? 'text-amber-400 fill-amber-400 scale-105'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Newly Unlocked Badge Callout */}
        {summary.newlyUnlockedBadges.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-center justify-center gap-3 text-center">
            <Award className="w-6 h-6 text-amber-600 shrink-0" />
            <p className="font-display font-bold text-amber-950 text-base">
              New Badge Unlocked: {summary.newlyUnlockedBadges.join(', ')}!
            </p>
          </div>
        )}

        {/* Key Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">Total Score</p>
            <p className="font-display text-2xl font-extrabold text-sky-700 tabular-nums mt-0.5">
              {summary.totalScore}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">Correct</p>
            <p className="font-display text-2xl font-extrabold text-emerald-600 tabular-nums mt-0.5">
              {summary.correctCount}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">Incorrect</p>
            <p className="font-display text-2xl font-extrabold text-rose-600 tabular-nums mt-0.5">
              {summary.incorrectCount}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">Accuracy</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
              {summary.percentage}%
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">Time</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5 inline-flex items-center gap-1">
              <Clock className="w-4 h-4 text-slate-400" />
              {formattedTime}
            </p>
          </div>
        </div>

        {/* Topic Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 font-display font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Topics Completed Well
            </div>
            {summary.completedTopics.length > 0 ? (
              <ul className="space-y-1 text-sm text-emerald-950">
                {summary.completedTopics.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">Keep practicing to master these topics!</p>
            )}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-display font-bold text-sm">
              <Target className="w-4 h-4 text-amber-600" />
              Topics to Practice More
            </div>
            {summary.practiceTopics.length > 0 ? (
              <ul className="space-y-1 text-sm text-amber-950">
                {summary.practiceTopics.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-700 font-medium">
                None — you aced every topic in this round!
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Level Selection
          </button>
        </div>
      </div>
    </div>
  );
};
