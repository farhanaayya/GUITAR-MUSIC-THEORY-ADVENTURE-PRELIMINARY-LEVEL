export type LevelId = 1 | 2 | 3 | 4 | 5 | 6;

export type GameMode = 'learn' | 'quiz' | 'challenge' | 'boss';

export type ScreenView = 'home' | 'learn' | 'play' | 'results';

export type PitchName =
  | 'B3'
  | 'C4'
  | 'D4'
  | 'E4'
  | 'F4'
  | 'F#4'
  | 'G4'
  | 'G#4'
  | 'A4'
  | 'Bb4'
  | 'B4'
  | 'C5'
  | 'D5'
  | 'E5'
  | 'F5'
  | 'G5'
  | 'A5';

export type NoteValueType = 'semibreve' | 'minim' | 'dotted-minim' | 'crotchet';
export type RestValueType = 'semibreve-rest' | 'minim-rest' | 'crotchet-rest';
export type RhythmTokenType = NoteValueType | RestValueType;

export type MusicalSymbolType =
  | 'treble-clef'
  | 'sharp'
  | 'flat'
  | 'natural'
  | 'semibreve'
  | 'minim'
  | 'dotted-minim'
  | 'crotchet'
  | 'semibreve-rest'
  | 'minim-rest'
  | 'crotchet-rest'
  | 'brace'
  | 'barline'
  | 'double-barline'
  | 'crescendo'
  | 'diminuendo'
  | 'slur'
  | 'tie'
  | 'staccato-dot'
  | 'staff'
  | 'time-2-4'
  | 'time-3-4'
  | 'time-4-4';

export type AudioDemoType =
  | 'crescendo'
  | 'diminuendo'
  | 'forte'
  | 'piano'
  | 'mezzo-forte'
  | 'mezzo-piano'
  | 'legato'
  | 'staccato'
  | 'moderato'
  | 'ritenuto';

export type QuestionKind =
  | 'multiple-choice'
  | 'order-scale'
  | 'build-triad'
  | 'rhythm-bar'
  | 'symbol-drop';

export interface NotationVisual {
  kind: 'staff-note' | 'staff-notes' | 'staff-triad' | 'staff-scale' | 'symbol' | 'score-excerpt' | 'none';
  notes?: PitchName[];
  noteType?: NoteValueType;
  symbol?: MusicalSymbolType;
  highlightIndex?: number;
  highlightSemitones?: [number, number][];
  timeSignature?: '2/4' | '3/4' | '4/4';
  showClef?: boolean;
  labelBelow?: string[];
  scoreMark?: 'barline' | 'double-barline' | 'slur' | 'tie' | 'staccato' | 'crescendo' | 'diminuendo' | 'brace';
}

export interface QuizOption {
  id: string;
  label: string;
  symbol?: MusicalSymbolType;
  sublabel?: string;
}

export interface Question {
  id: string;
  levelId: LevelId;
  topicTag: string;
  difficulty: 1 | 2 | 3;
  kind: QuestionKind;
  prompt: string;
  helperText?: string;
  visual?: NotationVisual;
  audioDemo?: AudioDemoType;
  audioNotes?: PitchName[];
  explanation: string;

  // For multiple-choice
  options?: QuizOption[];
  correctOptionId?: string;

  // For order-scale
  scaleDirection?: 'ascending' | 'descending';
  scaleTarget?: string[];
  scalePool?: string[];

  // For build-triad
  triadName?: string;
  triadTarget?: PitchName[];
  triadChoices?: PitchName[];

  // For rhythm-bar
  rhythmTargetBeats?: number;
  rhythmTimeSignature?: '2/4' | '3/4' | '4/4';
  rhythmPrefilled?: RhythmTokenType[];
  rhythmAllowedTokens?: RhythmTokenType[];

  // For symbol-drop
  dropTargetSymbol?: MusicalSymbolType;
  dropPool?: { symbol: MusicalSymbolType; label: string }[];
  dropScoreContext?: 'barline' | 'double-barline' | 'tie' | 'slur' | 'staccato' | 'crescendo' | 'diminuendo';
}

export interface LevelInfo {
  id: LevelId;
  title: string;
  shortTitle: string;
  subtitle: string;
  badgeName: string;
  accentColor: string;
  surfaceTint: string;
  topics: string[];
}

export interface RoundSummary {
  mode: GameMode;
  levelId: LevelId | 'boss';
  totalScore: number;
  baseScore: number;
  bonusScore: number;
  correctCount: number;
  incorrectCount: number;
  totalQuestions: number;
  percentage: number;
  stars: 0 | 1 | 2 | 3;
  timeTakenSec: number;
  completedTopics: string[];
  practiceTopics: string[];
  newlyUnlockedBadges: string[];
}

export interface PlayerProgress {
  totalPoints: number;
  starsByLevel: Record<number, number>;
  bestScoreByLevel: Record<number, number>;
  completedLevels: number[];
  unlockedBadges: string[];
  bossBestPercentage: number;
  bossStars: number;
  gamesPlayed: number;
  soundEnabled: boolean;
}
