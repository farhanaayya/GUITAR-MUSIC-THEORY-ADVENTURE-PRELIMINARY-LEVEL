import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'guitar_theory_adventure_prelim_v1';

export const DEFAULT_PROGRESS: PlayerProgress = {
  totalPoints: 0,
  starsByLevel: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  },
  bestScoreByLevel: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  },
  completedLevels: [],
  unlockedBadges: [],
  bossBestPercentage: 0,
  bossStars: 0,
  gamesPlayed: 0,
  soundEnabled: true,
};

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      starsByLevel: {
        ...DEFAULT_PROGRESS.starsByLevel,
        ...(parsed.starsByLevel || {}),
      },
      bestScoreByLevel: {
        ...DEFAULT_PROGRESS.bestScoreByLevel,
        ...(parsed.bestScoreByLevel || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function resetProgress(): PlayerProgress {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return { ...DEFAULT_PROGRESS };
}
