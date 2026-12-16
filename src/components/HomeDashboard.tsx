import React from 'react';
import { Award, BookOpen, Compass, Flame, Play, Star, Trophy, Zap } from 'lucide-react';
import { LEVELS } from '../data/curriculum';
import { GameMode, LevelId, PlayerProgress } from '../types/game';

interface HomeDashboardProps {
  progress: PlayerProgress;
  onStartLevel: (levelId: LevelId, mode: Exclude<GameMode, 'boss'>) => void;
  onStartBoss: () => void;
  onOpenBadges: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  progress,
  onStartLevel,
  onStartBoss,
  onOpenBadges,
}) => {
  const totalStars =
    Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0) + progress.bossStars;
  const maxStars = 21; // 6 levels * 3 + 3 for Boss

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-700 tracking-wide">
              ANZCA Music Theory · Pathway to Preliminary
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
              Guitar Music Theory Adventure
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Learn treble clef notes, scales, triads, rhythm bars, musical terms, and score symbols through interactive puzzles and live guitar sounds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLevel(1, 'learn')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-all cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              Start Level 1 Lesson
            </button>
            <button
              type="button"
              onClick={onStartBoss}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-all cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Trophy className="w-4 h-4" />
              Try 30-Question Boss Exam
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[220px] rounded-2xl overflow-hidden border border-slate-200 bg-amber-50">
            <img
              src="/src/assets/images/guitar_mascot_hero_1797433188904.jpg"
              alt="Smiling acoustic guitar mascot surrounded by musical notes and stars"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Progress & Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Total Points</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {progress.totalPoints}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shrink-0">
            <Star className="w-5 h-5 fill-amber-400" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Stars Earned</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {totalStars} / {maxStars}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBadges}
          className="bg-white rounded-2xl border border-slate-200 hover:border-violet-300 p-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Badges Unlocked</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {progress.unlockedBadges.length} / 7
            </p>
          </div>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Levels Mastered</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {progress.completedLevels.length} / 6
            </p>
          </div>
        </div>
      </section>

      {/* Level Selection Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Choose Your Adventure Level
          </h2>
          <p className="text-sm text-slate-500">
            Learn Mode (untimed) · Quiz Mode (10 questions) · Challenge Mode (15 timed questions)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEVELS.map((lvl) => {
            const stars = progress.starsByLevel[lvl.id] ?? 0;
            const bestScore = progress.bestScoreByLevel[lvl.id] ?? 0;
            const isCompleted = progress.completedLevels.includes(lvl.id);

            return (
              <div
                key={lvl.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  {/* Top Row: Level Number + Stars */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold tracking-wide"
                      style={{ color: lvl.accentColor }}
                    >
                      0{lvl.id} · {lvl.badgeName}
                    </span>
                    <div className="flex items-center gap-0.5" aria-label={`${stars} out of 3 stars`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-200 fill-slate-100'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
                      {lvl.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {lvl.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500">
                    {isCompleted ? `Completed · Best Score: ${bestScore}` : 'Not completed yet · Ready to play'}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onStartLevel(lvl.id, 'learn')}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Learn
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartLevel(lvl.id, 'quiz')}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartLevel(lvl.id, 'challenge')}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    Challenge
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Boss Challenge Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-3 flex justify-center">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 shrink-0">
            <img
              src="/src/assets/images/music_star_trophy_1797433188868.jpg"
              alt="Golden treble clef trophy star"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 space-y-2">
          <p className="text-xs font-bold text-amber-400 tracking-wide">
            Final Examination · 30 Randomized Questions
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold [text-wrap:balance]">
            Preliminary Boss Challenge
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Test everything you have learned across pitch, scales, triads, rhythm bars, musical terms, and score symbols in one complete 30-question exam!
          </p>
          {progress.bossBestPercentage > 0 && (
            <p className="text-xs text-amber-300 font-semibold pt-1">
              Personal Best: {progress.bossBestPercentage}% · {progress.bossStars}/3 Stars
            </p>
          )}
        </div>
        <div className="lg:col-span-3 flex lg:justify-end">
          <button
            type="button"
            onClick={onStartBoss}
            className="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-base transition-colors cursor-pointer whitespace-nowrap"
          >
            Start Boss Exam
          </button>
        </div>
      </section>
    </div>
  );
};
