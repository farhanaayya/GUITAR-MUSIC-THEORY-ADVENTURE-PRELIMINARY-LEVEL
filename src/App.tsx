import { useEffect, useState } from 'react';
import { LEVELS } from './data/curriculum';
import { GameMode, LevelId, PlayerProgress, RoundSummary, ScreenView } from './types/game';
import { soundEngine } from './utils/audio';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { TopBar } from './components/TopBar';
import { HomeDashboard } from './components/HomeDashboard';
import { LearnView } from './components/LearnView';
import { QuizEngine } from './components/QuizEngine';
import { ResultsScreen } from './components/ResultsScreen';
import { BadgesModal } from './components/BadgesModal';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenView>('home');
  const [activeLevel, setActiveLevel] = useState<LevelId | 'boss'>(1);
  const [activeMode, setActiveMode] = useState<GameMode>('learn');
  const [roundKey, setRoundKey] = useState(0);
  const [lastSummary, setLastSummary] = useState<RoundSummary | null>(null);
  const [showBadges, setShowBadges] = useState(false);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    saveProgress(progress);
  }, [progress]);

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextEnabled = !prev.soundEnabled;
      soundEngine.setEnabled(nextEnabled);
      if (nextEnabled) {
        soundEngine.playClickSfx();
      }
      return { ...prev, soundEnabled: nextEnabled };
    });
  };

  const handleStartLevel = (levelId: LevelId, mode: Exclude<GameMode, 'boss'>) => {
    soundEngine.playClickSfx();
    setActiveLevel(levelId);
    setActiveMode(mode);
    if (mode === 'learn') {
      setScreen('learn');
    } else {
      setRoundKey((k) => k + 1);
      setScreen('play');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartBoss = () => {
    soundEngine.playClickSfx();
    setActiveLevel('boss');
    setActiveMode('boss');
    setRoundKey((k) => k + 1);
    setScreen('play');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    soundEngine.playClickSfx();
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoundComplete = (summary: RoundSummary) => {
    const unlockedNow: string[] = [];

    setProgress((prev) => {
      const nextUnlockedBadges = [...prev.unlockedBadges];
      const nextCompletedLevels = [...prev.completedLevels];
      const nextStarsByLevel = { ...prev.starsByLevel };
      const nextBestByLevel = { ...prev.bestScoreByLevel };
      let nextBossBest = prev.bossBestPercentage;
      let nextBossStars = prev.bossStars;

      if (summary.levelId === 'boss') {
        nextBossBest = Math.max(nextBossBest, summary.percentage);
        nextBossStars = Math.max(nextBossStars, summary.stars);
        if (summary.stars >= 1 && !nextUnlockedBadges.includes('Preliminary Guitar Star')) {
          nextUnlockedBadges.push('Preliminary Guitar Star');
          unlockedNow.push('Preliminary Guitar Star');
        }
      } else {
        const lvlId = summary.levelId;
        nextStarsByLevel[lvlId] = Math.max(nextStarsByLevel[lvlId] ?? 0, summary.stars);
        nextBestByLevel[lvlId] = Math.max(nextBestByLevel[lvlId] ?? 0, summary.totalScore);

        if (summary.stars >= 1) {
          if (!nextCompletedLevels.includes(lvlId)) {
            nextCompletedLevels.push(lvlId);
          }
          const badgeName = LEVELS.find((l) => l.id === lvlId)?.badgeName;
          if (badgeName && !nextUnlockedBadges.includes(badgeName)) {
            nextUnlockedBadges.push(badgeName);
            unlockedNow.push(badgeName);
          }
        }
      }

      return {
        ...prev,
        totalPoints: prev.totalPoints + summary.totalScore,
        starsByLevel: nextStarsByLevel,
        bestScoreByLevel: nextBestByLevel,
        completedLevels: nextCompletedLevels,
        unlockedBadges: nextUnlockedBadges,
        bossBestPercentage: nextBossBest,
        bossStars: nextBossStars,
        gamesPlayed: prev.gamesPlayed + 1,
      };
    });

    setLastSummary({
      ...summary,
      newlyUnlockedBadges: unlockedNow,
    });
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayAgain = () => {
    soundEngine.playClickSfx();
    setRoundKey((k) => k + 1);
    setScreen('play');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
        onGoHome={handleGoHome}
        onOpenBadges={() => setShowBadges(true)}
        onStartBoss={handleStartBoss}
      />

      <main className="flex-1">
        {screen === 'home' && (
          <HomeDashboard
            progress={progress}
            onStartLevel={handleStartLevel}
            onStartBoss={handleStartBoss}
            onOpenBadges={() => setShowBadges(true)}
          />
        )}

        {screen === 'learn' && activeLevel !== 'boss' && (
          <LearnView
            levelId={activeLevel}
            onBack={handleGoHome}
            onStartQuiz={(lvl) => handleStartLevel(lvl, 'quiz')}
          />
        )}

        {screen === 'play' && activeMode !== 'learn' && (
          <QuizEngine
            key={`${activeLevel}-${activeMode}-${roundKey}`}
            levelId={activeLevel}
            mode={activeMode}
            onExit={handleGoHome}
            onComplete={handleRoundComplete}
          />
        )}

        {screen === 'results' && lastSummary && (
          <ResultsScreen
            summary={lastSummary}
            onPlayAgain={handlePlayAgain}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Guitar Music Theory Adventure – Preliminary Level</span>
          <span>Aligned with ANZCA Music Theory – Pathway to Preliminary</span>
        </div>
      </footer>

      {showBadges && (
        <BadgesModal
          progress={progress}
          onClose={() => setShowBadges(false)}
          onResetProgress={handleResetAll}
        />
      )}
    </div>
  );
}
