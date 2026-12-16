import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { LEVELS } from '../data/curriculum';
import { buildRoundQuestions } from '../data/questionBank';
import { GameMode, LevelId, Question, RoundSummary } from '../types/game';
import { StaffNotation, SymbolIllustration, RestSymbolBadge } from './notation/MusicNotation';
import {
  RhythmBarExercise,
  ScaleOrderExercise,
  SymbolDropExercise,
  TriadBuildExercise,
} from './InteractiveExercises';
import { soundEngine } from '../utils/audio';

interface QuizEngineProps {
  levelId: LevelId | 'boss';
  mode: Exclude<GameMode, 'learn'>;
  onExit: () => void;
  onComplete: (summary: RoundSummary) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  levelId,
  mode,
  onExit,
  onComplete,
}) => {
  const [questions, setQuestions] = useState<Question[]>(() =>
    buildRoundQuestions(levelId, mode)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const [baseScore, setBaseScore] = useState(0);
  const [bonusScore, setBonusScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [topicResults, setTopicResults] = useState<Record<string, { right: number; wrong: number }>>({});

  // Timers
  const startTimeRef = useRef<number>(Date.now());
  const challengeSecondsTotal = mode === 'challenge' ? 180 : mode === 'boss' ? 420 : 0;
  const [timeLeft, setTimeLeft] = useState(challengeSecondsTotal);

  const currentQuestion = questions[currentIndex];
  const levelInfo =
    levelId === 'boss' ? null : LEVELS.find((l) => l.id === levelId) ?? null;

  const hasCountdown = mode === 'challenge' || mode === 'boss';

  // Countdown timer for Challenge and Boss modes
  useEffect(() => {
    if (!hasCountdown) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasCountdown]);

  // Auto-finish if countdown reaches zero
  useEffect(() => {
    if (hasCountdown && timeLeft === 0) {
      finishRound();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, hasCountdown]);

  const finishRound = (
    finalBase = baseScore,
    finalBonus = bonusScore,
    finalCorrect = correctCount,
    finalIncorrect = incorrectCount,
    finalTopics = topicResults
  ) => {
    const totalQ = questions.length;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const percentage = Math.round((finalCorrect / Math.max(1, totalQ)) * 100);
    const stars: 0 | 1 | 2 | 3 =
      percentage >= 90 ? 3 : percentage >= 70 ? 2 : percentage >= 50 ? 1 : 0;

    const completedTopics: string[] = [];
    const practiceTopics: string[] = [];
    Object.entries(finalTopics).forEach(([topic, counts]) => {
      if (counts.wrong === 0 && counts.right > 0) {
        completedTopics.push(topic);
      } else if (counts.wrong > 0 && counts.wrong >= counts.right) {
        practiceTopics.push(topic);
      } else if (counts.right > counts.wrong) {
        completedTopics.push(topic);
      }
    });

    onComplete({
      mode,
      levelId,
      totalScore: finalBase + finalBonus,
      baseScore: finalBase,
      bonusScore: finalBonus,
      correctCount: finalCorrect,
      incorrectCount: totalQ - finalCorrect,
      totalQuestions: totalQ,
      percentage,
      stars,
      timeTakenSec: elapsedSec,
      completedTopics,
      practiceTopics,
      newlyUnlockedBadges: [],
    });
  };

  const handleRestart = () => {
    soundEngine.playClickSfx();
    setQuestions(buildRoundQuestions(levelId, mode));
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setSubmitted(false);
    setIsCorrect(false);
    setBaseScore(0);
    setBonusScore(0);
    setStreak(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setTopicResults({});
    startTimeRef.current = Date.now();
    setTimeLeft(challengeSecondsTotal);
  };

  const recordAnswer = (correct: boolean) => {
    if (submitted) return; // Prevent duplicate scoring

    setSubmitted(true);
    setIsCorrect(correct);

    const topic = currentQuestion.topicTag;
    const updatedTopics = {
      ...topicResults,
      [topic]: {
        right: (topicResults[topic]?.right ?? 0) + (correct ? 1 : 0),
        wrong: (topicResults[topic]?.wrong ?? 0) + (correct ? 0 : 1),
      },
    };
    setTopicResults(updatedTopics);

    if (correct) {
      soundEngine.playCorrectSfx();
      const nextStreak = streak + 1;
      const streakBonus = nextStreak >= 2 ? Math.min(10, (nextStreak - 1) * 2) : 0;
      const challengeBonus = mode === 'challenge' ? 5 : mode === 'boss' ? 3 : 0;
      setStreak(nextStreak);
      setBaseScore((s) => s + 10);
      setBonusScore((b) => b + streakBonus + challengeBonus);
      setCorrectCount((c) => c + 1);
    } else {
      soundEngine.playIncorrectSfx();
      setStreak(0);
      setIncorrectCount((inc) => inc + 1);
    }
  };

  const handleSelectMcOption = (optionId: string) => {
    if (submitted) return;
    setSelectedOptionId(optionId);
    const correct = optionId === currentQuestion.correctOptionId;
    recordAnswer(correct);
  };

  const handleNext = () => {
    soundEngine.playClickSfx();
    if (currentIndex + 1 >= questions.length) {
      finishRound();
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOptionId(null);
    setSubmitted(false);
    setIsCorrect(false);
  };

  const handlePlayQuestionAudio = () => {
    if (!currentQuestion) return;
    if (currentQuestion.audioDemo) {
      soundEngine.playDemo(currentQuestion.audioDemo);
    } else if (currentQuestion.audioNotes) {
      if (currentQuestion.levelId === 3) {
        soundEngine.playTriad(currentQuestion.audioNotes);
      } else {
        soundEngine.playSequence(currentQuestion.audioNotes, 0.35);
      }
    }
  };

  if (!currentQuestion) return null;

  const progressPct = Math.round(((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100);
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top Game HUD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Exit
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart
          </button>
          <div className="hidden sm:block text-sm font-bold text-slate-800">
            {mode === 'boss'
              ? 'Boss Challenge · All 6 Levels'
              : `${levelInfo?.shortTitle} · ${mode === 'challenge' ? 'Challenge' : 'Quiz'}`}
          </div>
        </div>

        {/* Metrics */}
        <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
          <span className="text-slate-600">
            Question {currentIndex + 1}/{questions.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-sky-700 font-mono">
            Score: {baseScore + bonusScore}
          </span>
          {streak >= 2 && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-600">
                <Flame className="w-4 h-4" /> {streak}x Streak
              </span>
            </>
          )}
          {hasCountdown && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1 font-mono ${
                  timeLeft <= 25 ? 'text-rose-600' : 'text-slate-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                {mins}:{secs.toString().padStart(2, '0')}
              </span>
            </>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-500 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div key={currentQuestion.id} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-pop-in">
        {/* Topic metadata line (unboxed, clean) */}
        <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <span>
            Level {currentQuestion.levelId} · {currentQuestion.topicTag}
          </span>
          <span>
            {currentQuestion.difficulty === 1
              ? 'Warm-up'
              : currentQuestion.difficulty === 2
                ? 'Standard'
                : 'Challenge'}
          </span>
        </div>

        {/* Prompt */}
        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h2>
          {currentQuestion.helperText && (
            <p className="text-sm text-slate-600">{currentQuestion.helperText}</p>
          )}
        </div>

        {/* Visual Notation */}
        {currentQuestion.visual && currentQuestion.visual.kind !== 'none' && (
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col items-center gap-3">
            <StaffNotation visual={currentQuestion.visual} />
          </div>
        )}

        {/* Audio Play Button for Listen / Pitch / Scale questions */}
        {(currentQuestion.audioDemo || (currentQuestion.audioNotes && currentQuestion.kind === 'multiple-choice')) && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handlePlayQuestionAudio}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-all cursor-pointer shadow-xs"
            >
              <Volume2 className="w-5 h-5" />
              {currentQuestion.audioDemo ? 'Listen to Audio Demo' : 'Hear Guitar Sound'}
            </button>
          </div>
        )}

        {/* Answer Area by Question Kind */}
        {currentQuestion.kind === 'multiple-choice' && currentQuestion.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isRightOption = opt.id === currentQuestion.correctOptionId;

              let cardStyle =
                'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 text-slate-800';
              if (submitted) {
                if (isRightOption) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (isSelected && !isRightOption) {
                  cardStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                } else {
                  cardStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleSelectMcOption(opt.id)}
                  className={`min-h-[60px] p-4 rounded-xl border-2 flex items-center justify-between gap-3 text-left transition-all ${cardStyle} ${
                    submitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {opt.symbol && (
                      <div className="w-16 h-12 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        {opt.symbol === 'semibreve-rest' ||
                        opt.symbol === 'minim-rest' ||
                        opt.symbol === 'crotchet-rest' ? (
                          <RestSymbolBadge type={opt.symbol} className="w-14 h-10" />
                        ) : (
                          <SymbolIllustration symbol={opt.symbol} size="sm" />
                        )}
                      </div>
                    )}
                    <span className="font-display font-bold text-base sm:text-lg">
                      {opt.label}
                    </span>
                  </div>
                  {submitted && isRightOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {submitted && isSelected && !isRightOption && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {currentQuestion.kind === 'order-scale' && (
          <ScaleOrderExercise
            question={currentQuestion}
            submitted={submitted}
            onSubmitAnswer={recordAnswer}
          />
        )}

        {currentQuestion.kind === 'build-triad' && (
          <TriadBuildExercise
            question={currentQuestion}
            submitted={submitted}
            onSubmitAnswer={recordAnswer}
          />
        )}

        {currentQuestion.kind === 'rhythm-bar' && (
          <RhythmBarExercise
            question={currentQuestion}
            submitted={submitted}
            onSubmitAnswer={recordAnswer}
          />
        )}

        {currentQuestion.kind === 'symbol-drop' && (
          <SymbolDropExercise
            question={currentQuestion}
            submitted={submitted}
            onSubmitAnswer={recordAnswer}
          />
        )}

        {/* Instant Feedback Banner */}
        {submitted && (
          <div
            className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-display font-bold text-base">
                  {isCorrect
                    ? 'Awesome! That is correct (+10 pts)'
                    : 'Not quite — let’s learn why!'}
                </p>
                <p className="text-sm mt-0.5 leading-relaxed opacity-90">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              {currentIndex + 1 >= questions.length ? 'See Results' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
