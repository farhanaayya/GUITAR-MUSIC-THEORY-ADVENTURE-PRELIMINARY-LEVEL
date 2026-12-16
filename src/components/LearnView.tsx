import React, { useState } from 'react';
import { ArrowLeft, Volume2, Play, Sparkles, Music } from 'lucide-react';
import { LEVELS, LESSONS_BY_LEVEL } from '../data/curriculum';
import { AudioDemoType, LevelId, PitchName } from '../types/game';
import { RestSymbolBadge, StaffNotation, SymbolIllustration } from './notation/MusicNotation';
import { soundEngine } from '../utils/audio';

interface LearnViewProps {
  levelId: LevelId;
  onBack: () => void;
  onStartQuiz: (levelId: LevelId) => void;
}

const EXPLORE_NOTES: { pitch: PitchName; label: string; hint: string }[] = [
  { pitch: 'B3', label: 'B', hint: 'Below Middle C' },
  { pitch: 'C4', label: 'Middle C', hint: 'Ledger line below staff' },
  { pitch: 'D4', label: 'D', hint: 'Space below line 1' },
  { pitch: 'E4', label: 'E', hint: 'Line 1 (Every)' },
  { pitch: 'F4', label: 'F', hint: 'Space 1 (F)' },
  { pitch: 'G4', label: 'G', hint: 'Line 2 (Good)' },
  { pitch: 'A4', label: 'A', hint: 'Space 2 (A)' },
  { pitch: 'B4', label: 'B', hint: 'Line 3 (Boy)' },
  { pitch: 'C5', label: 'C', hint: 'Space 3 (C)' },
  { pitch: 'D5', label: 'D', hint: 'Line 4 (Deserves)' },
  { pitch: 'E5', label: 'E', hint: 'Space 4 (E)' },
  { pitch: 'F5', label: 'F', hint: 'Line 5 (Fruit)' },
];

const AUDIO_TERM_CARDS: { term: string; abbr: string; meaning: string; demo: AudioDemoType }[] = [
  { term: 'Forte', abbr: 'f', meaning: 'Loud', demo: 'forte' },
  { term: 'Mezzo forte', abbr: 'mf', meaning: 'Moderately loud', demo: 'mezzo-forte' },
  { term: 'Mezzo piano', abbr: 'mp', meaning: 'Moderately soft', demo: 'mezzo-piano' },
  { term: 'Piano', abbr: 'p', meaning: 'Soft', demo: 'piano' },
  { term: 'Crescendo', abbr: 'cresc.', meaning: 'Gradually becoming louder', demo: 'crescendo' },
  { term: 'Diminuendo', abbr: 'dim.', meaning: 'Gradually becoming softer', demo: 'diminuendo' },
  { term: 'Legato', abbr: 'legato', meaning: 'Smooth and connected', demo: 'legato' },
  { term: 'Staccato', abbr: 'staccato', meaning: 'Short and detached', demo: 'staccato' },
  { term: 'Moderato', abbr: 'moderato', meaning: 'At a moderate speed', demo: 'moderato' },
  { term: 'Ritenuto', abbr: 'riten. / rit.', meaning: 'Immediately slower or held back', demo: 'ritenuto' },
];

export const LearnView: React.FC<LearnViewProps> = ({ levelId, onBack, onStartQuiz }) => {
  const level = LEVELS.find((l) => l.id === levelId)!;
  const lessons = LESSONS_BY_LEVEL[levelId] ?? [];
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [exploredPitch, setExploredPitch] = useState<PitchName>('C4');

  const currentLesson = lessons[activeLessonIndex];

  const handlePlayLessonNotes = () => {
    if (!currentLesson?.playableNotes) return;
    if (currentLesson.playableAsChord) {
      soundEngine.playTriad(currentLesson.playableNotes);
    } else {
      soundEngine.playSequence(currentLesson.playableNotes, 0.36);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop-in">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Levels
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {level.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Learn Mode · No timer · Take your time exploring examples
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartQuiz(levelId)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-all cursor-pointer shadow-xs whitespace-nowrap shrink-0"
        >
          <Play className="w-4 h-4" />
          Practice in Quiz Mode
        </button>
      </div>

      {/* Lesson Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {lessons.map((lesson, idx) => (
          <button
            key={lesson.id}
            type="button"
            onClick={() => {
              soundEngine.playClickSfx();
              setActiveLessonIndex(idx);
            }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
              idx === activeLessonIndex
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {idx + 1}. {lesson.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Active Lesson Card */}
      {currentLesson && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {currentLesson.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
              {currentLesson.summary}
            </p>
          </div>

          {/* Visual Notation */}
          {currentLesson.visual && (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-6 flex flex-col items-center gap-4">
              <StaffNotation visual={currentLesson.visual} />
              {currentLesson.playableNotes && (
                <button
                  type="button"
                  onClick={handlePlayLessonNotes}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  {currentLesson.playableAsChord ? 'Strum Chord' : 'Hear Guitar Sound'}
                </button>
              )}
            </div>
          )}

          {/* Symbol / Term Grid */}
          {currentLesson.symbolList && levelId !== 5 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentLesson.symbolList.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-center gap-4"
                >
                  <div className="w-20 h-16 bg-white rounded-lg border border-slate-200 flex items-center justify-center shrink-0">
                    {item.symbol === 'semibreve-rest' ||
                    item.symbol === 'minim-rest' ||
                    item.symbol === 'crotchet-rest' ? (
                      <RestSymbolBadge type={item.symbol} className="w-16 h-12" />
                    ) : (
                      <SymbolIllustration symbol={item.symbol} size="sm" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base">{item.name}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Level 5 Interactive Audio Terms Board */}
          {levelId === 5 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-700">
                Tap any musical term to hear a live guitar demonstration:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AUDIO_TERM_CARDS.map((card) => (
                  <button
                    key={card.term}
                    type="button"
                    onClick={() => soundEngine.playDemo(card.demo)}
                    className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50 hover:border-sky-300 text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-base text-slate-900">
                          {card.term}
                        </span>
                        <span className="font-mono text-xs font-semibold text-violet-700">
                          ({card.abbr})
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-0.5">{card.meaning}</p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-sky-600 shrink-0">
                      <Volume2 className="w-4 h-4" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tip Callout (Clean hairline border, no border-l-4) */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-900">Guitarist Tip</p>
              <p className="text-sm text-amber-900/90 mt-0.5">{currentLesson.tip}</p>
            </div>
          </div>

          {/* Level 1 Interactive Treble Staff Sandbox */}
          {levelId === 1 && (
            <div className="pt-2 border-t border-slate-200 space-y-4">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-sky-600" />
                <h3 className="font-display font-bold text-slate-900 text-base">
                  Interactive Staff Explorer — Tap a note to see and hear it!
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-6">
                  <StaffNotation
                    visual={{
                      kind: 'staff-note',
                      notes: [exploredPitch],
                      noteType: 'semibreve',
                      highlightIndex: 0,
                    }}
                  />
                  <p className="text-center text-sm font-semibold text-sky-700 mt-2">
                    {EXPLORE_NOTES.find((n) => n.pitch === exploredPitch)?.label} —{' '}
                    {EXPLORE_NOTES.find((n) => n.pitch === exploredPitch)?.hint}
                  </p>
                </div>
                <div className="md:col-span-6 grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {EXPLORE_NOTES.map((item) => (
                    <button
                      key={item.pitch}
                      type="button"
                      onClick={() => {
                        setExploredPitch(item.pitch);
                        soundEngine.playPitch(item.pitch, 0.7);
                      }}
                      className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                        exploredPitch === item.pitch
                          ? 'bg-sky-600 border-sky-600 text-white font-bold shadow-xs'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50'
                      }`}
                    >
                      <div className="font-display font-bold text-sm">{item.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer Lesson Prev / Next */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={activeLessonIndex === 0}
              onClick={() => setActiveLessonIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              Previous Topic
            </button>
            {activeLessonIndex < lessons.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveLessonIndex((i) => i + 1)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                Next Topic
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onStartQuiz(levelId)}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 cursor-pointer"
              >
                Ready for Quiz!
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
