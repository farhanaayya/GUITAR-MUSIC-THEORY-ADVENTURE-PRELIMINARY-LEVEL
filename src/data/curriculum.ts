import { AudioDemoType, LevelInfo, MusicalSymbolType, NotationVisual, PitchName } from '../types/game';

export const LEVELS: LevelInfo[] = [
  {
    id: 1,
    title: 'Level 1: Pitch & Treble Clef',
    shortTitle: 'Pitch & Staff',
    subtitle: 'Treble clef, lines, spaces, Middle C, and accidentals',
    badgeName: 'Treble Explorer',
    accentColor: '#0284c7',
    surfaceTint: '#e0f2fe',
    topics: ['Treble Clef', 'Line Notes E-G-B-D-F', 'Space Notes F-A-C-E', 'Middle C, B & D', 'Accidentals'],
  },
  {
    id: 2,
    title: 'Level 2: Scales',
    shortTitle: 'Scales',
    subtitle: 'C major, A natural minor, tones, semitones & scale degrees',
    badgeName: 'Scale Climber',
    accentColor: '#059669',
    surfaceTint: '#d1fae5',
    topics: ['C Major Scale', 'A Natural Minor Scale', 'Tones & Semitones', 'Scale Degrees 1–8'],
  },
  {
    id: 3,
    title: 'Level 3: Triads',
    shortTitle: 'Triads',
    subtitle: 'Root position tonic triads in C major and A minor',
    badgeName: 'Chord Builder',
    accentColor: '#d97706',
    surfaceTint: '#fef3c7',
    topics: ['C Major Tonic Triad', 'A Minor Tonic Triad', 'Root Position Stacking'],
  },
  {
    id: 4,
    title: 'Level 4: Time & Duration',
    shortTitle: 'Rhythm & Time',
    subtitle: 'Notes, rests, beat values, and 2/4, 3/4, 4/4 time signatures',
    badgeName: 'Rhythm Keeper',
    accentColor: '#e11d48',
    surfaceTint: '#ffe4e6',
    topics: ['Note Values', 'Rest Values', 'Time Signatures 2/4, 3/4, 4/4', 'Bar Completion'],
  },
  {
    id: 5,
    title: 'Level 5: Musical Terminology',
    shortTitle: 'Musical Terms',
    subtitle: 'Dynamics, tempo, and expression words with audio demos',
    badgeName: 'Expression Master',
    accentColor: '#7c3aed',
    surfaceTint: '#ede9fe',
    topics: ['Dynamics (f, mf, mp, p)', 'Gradual Changes (cresc., dim.)', 'Tempo & Articulation'],
  },
  {
    id: 6,
    title: 'Level 6: Signs & Symbols',
    shortTitle: 'Signs & Symbols',
    subtitle: 'Barlines, braces, slurs, ties, staccato dots & hairpins',
    badgeName: 'Score Detective',
    accentColor: '#0d9488',
    surfaceTint: '#ccfbf1',
    topics: ['Staff & Brace', 'Barlines & Double Barlines', 'Slur, Tie & Staccato', 'Dynamic Hairpins'],
  },
];

export interface LessonCard {
  id: string;
  title: string;
  summary: string;
  tip: string;
  visual?: NotationVisual;
  symbolList?: { symbol: MusicalSymbolType; name: string; detail: string }[];
  playableNotes?: PitchName[];
  playableAsChord?: boolean;
  audioDemo?: AudioDemoType;
}

export const LESSONS_BY_LEVEL: Record<number, LessonCard[]> = {
  1: [
    {
      id: 'l1-clef-staff',
      title: 'The Staff and Treble Clef (G Clef)',
      summary:
        'A musical staff (or stave) has 5 lines and 4 spaces counted from the bottom up. The Treble Clef curls around the 2nd line, which is the note G!',
      tip: 'Guitar music is written in the Treble Clef. Look for the curl around line 2!',
      visual: { kind: 'symbol', symbol: 'treble-clef' },
      playableNotes: ['G4'],
    },
    {
      id: 'l1-lines',
      title: 'The 5 Line Notes: E – G – B – D – F',
      summary:
        'Notes sitting right on a line go from bottom to top: E, G, B, D, F.',
      tip: 'Remember: "Every Good Boy Deserves Fruit!"',
      visual: {
        kind: 'staff-notes',
        notes: ['E4', 'G4', 'B4', 'D5', 'F5'],
        noteType: 'semibreve',
        labelBelow: ['E', 'G', 'B', 'D', 'F'],
      },
      playableNotes: ['E4', 'G4', 'B4', 'D5', 'F5'],
    },
    {
      id: 'l1-spaces',
      title: 'The 4 Space Notes: F – A – C – E',
      summary:
        'Notes sitting snugly inside the 4 spaces spell the word FACE from bottom to top!',
      tip: 'Space notes never have a line cutting through the middle of the notehead.',
      visual: {
        kind: 'staff-notes',
        notes: ['F4', 'A4', 'C5', 'E5'],
        noteType: 'semibreve',
        labelBelow: ['F', 'A', 'C', 'E'],
      },
      playableNotes: ['F4', 'A4', 'C5', 'E5'],
    },
    {
      id: 'l1-middle-c',
      title: 'Middle C and Its Neighbours B and D',
      summary:
        'Middle C sits on its own little ledger line below the staff. B sits just below Middle C, and D sits just above Middle C in the space under line 1.',
      tip: 'Think of B – C – D as three neighbours: B below, C on the line, D right above!',
      visual: {
        kind: 'staff-notes',
        notes: ['B3', 'C4', 'D4'],
        noteType: 'semibreve',
        highlightIndex: 1,
        labelBelow: ['B', 'Middle C', 'D'],
      },
      playableNotes: ['B3', 'C4', 'D4'],
    },
    {
      id: 'l1-accidentals',
      title: 'Accidentals: Sharp, Flat, and Natural',
      summary:
        'Accidentals are signs placed in front of a note to change its pitch slightly.',
      tip: 'Sharp (#) raises a note by a semitone. Flat (♭) lowers it by a semitone. Natural (♮) cancels a sharp or flat!',
      symbolList: [
        { symbol: 'sharp', name: 'Sharp (#)', detail: 'Raises the pitch 1 semitone higher' },
        { symbol: 'flat', name: 'Flat (♭)', detail: 'Lowers the pitch 1 semitone lower' },
        { symbol: 'natural', name: 'Natural (♮)', detail: 'Cancels a sharp or flat' },
      ],
    },
  ],

  2: [
    {
      id: 'l2-c-major-asc',
      title: 'C Major Scale (Ascending & Descending)',
      summary:
        'The C major scale uses 8 notes from C to C with no sharps or flats: C – D – E – F – G – A – B – C. Descending goes backwards: C – B – A – G – F – E – D – C.',
      tip: 'Listen for the bright, happy sound of C Major!',
      visual: {
        kind: 'staff-scale',
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        noteType: 'crotchet',
        labelBelow: ['1:C', '2:D', '3:E', '4:F', '5:G', '6:A', '7:B', '8:C'],
      },
      playableNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    },
    {
      id: 'l2-semitones',
      title: 'Tones and Semitones in C Major',
      summary:
        'A semitone is the smallest step between two notes. In C major, the semitones are between notes 3–4 (E–F) and notes 7–8 (B–C). All other steps are whole tones!',
      tip: 'Easy trick: E–F and B–C are the two semitone pairs in C major!',
      visual: {
        kind: 'staff-scale',
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        noteType: 'crotchet',
        highlightSemitones: [
          [2, 3],
          [6, 7],
        ],
        labelBelow: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'],
      },
      playableNotes: ['E4', 'F4', 'B4', 'C5'],
    },
    {
      id: 'l2-a-minor',
      title: 'A Natural Minor Scale',
      summary:
        'A natural minor starts and ends on A: A – B – C – D – E – F – G – A. Just like C major, it has no sharps or flats, but starting on A gives it a gentle, thoughtful mood.',
      tip: 'Descending A natural minor: A – G – F – E – D – C – B – A.',
      visual: {
        kind: 'staff-scale',
        notes: ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5'],
        noteType: 'crotchet',
        labelBelow: ['1:A', '2:B', '3:C', '4:D', '5:E', '6:F', '7:G', '8:A'],
      },
      playableNotes: ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5'],
    },
  ],

  3: [
    {
      id: 'l3-what-is-triad',
      title: 'What Is a Tonic Triad?',
      summary:
        'A triad is a 3-note chord stacked on top of each other using scale degrees 1, 3, and 5. In root position, the notes stack either line–line–line or space–space–space!',
      tip: 'Root position means the bottom note names the chord!',
      visual: {
        kind: 'staff-triad',
        notes: ['C4', 'E4', 'G4'],
        noteType: 'semibreve',
      },
      playableNotes: ['C4', 'E4', 'G4'],
      playableAsChord: true,
    },
    {
      id: 'l3-c-major-triad',
      title: 'C Major Tonic Triad: C – E – G',
      summary:
        'Built on C (1st), E (3rd), and G (5th) of C major. On the staff, all three notes sit on lines: Middle C ledger line, Line 1 (E), and Line 2 (G).',
      tip: 'Line – Line – Line: C, E, G!',
      visual: {
        kind: 'staff-triad',
        notes: ['C4', 'E4', 'G4'],
        noteType: 'semibreve',
      },
      playableNotes: ['C4', 'E4', 'G4'],
      playableAsChord: true,
    },
    {
      id: 'l3-a-minor-triad',
      title: 'A Minor Tonic Triad: A – C – E',
      summary:
        'Built on A (1st), C (3rd), and E (5th) of A minor. In treble clef, A4, C5, and E5 stack neatly in Spaces 2, 3, and 4!',
      tip: 'Space – Space – Space: A, C, E!',
      visual: {
        kind: 'staff-triad',
        notes: ['A4', 'C5', 'E5'],
        noteType: 'semibreve',
      },
      playableNotes: ['A4', 'C5', 'E5'],
      playableAsChord: true,
    },
  ],

  4: [
    {
      id: 'l4-note-values',
      title: 'Note Shapes and Beat Values',
      summary:
        'Each note shape tells guitarists how many beats to hold the sound.',
      tip: 'A dot after a minim adds half its value (2 + 1 = 3 beats)!',
      symbolList: [
        { symbol: 'semibreve', name: 'Semibreve (4 beats)', detail: 'Hollow oval, no stem' },
        { symbol: 'dotted-minim', name: 'Dotted Minim (3 beats)', detail: 'Hollow oval, stem + dot' },
        { symbol: 'minim', name: 'Minim (2 beats)', detail: 'Hollow oval + stem' },
        { symbol: 'crotchet', name: 'Crotchet (1 beat)', detail: 'Filled black oval + stem' },
      ],
    },
    {
      id: 'l4-rest-values',
      title: 'Musical Rests (Silent Beats)',
      summary:
        'Rests show silent beats where we pause playing. Every note value has a matching rest!',
      tip: 'Semibreve rest hangs DOWN from line 4 (like a heavy 4-beat block). Minim rest sits ON line 3 (like a 2-beat hat)!',
      symbolList: [
        { symbol: 'semibreve-rest', name: 'Semibreve Rest (4 beats)', detail: 'Hangs down from line 4' },
        { symbol: 'minim-rest', name: 'Minim Rest (2 beats)', detail: 'Sits on top of line 3' },
        { symbol: 'crotchet-rest', name: 'Crotchet Rest (1 beat)', detail: 'Squiggly 1-beat silence' },
      ],
    },
    {
      id: 'l4-time-sigs',
      title: 'Time Signatures: 2/4, 3/4, and 4/4',
      summary:
        'The top number tells us how many beats are in each bar. The bottom 4 means we count in crotchet (1-beat) pulses.',
      tip: '2/4 = 2 beats per bar · 3/4 = 3 beats per bar · 4/4 = 4 beats per bar.',
      symbolList: [
        { symbol: 'time-2-4', name: '2/4 Time', detail: '2 crotchet beats per bar' },
        { symbol: 'time-3-4', name: '3/4 Time', detail: '3 crotchet beats per bar' },
        { symbol: 'time-4-4', name: '4/4 Time', detail: '4 crotchet beats per bar' },
      ],
    },
  ],

  5: [
    {
      id: 'l5-dynamics',
      title: 'Dynamics: Loud and Soft',
      summary:
        'Italian words tell musicians how loudly or softly to pluck the guitar strings.',
      tip: 'Tap "Hear Demo" to listen to the difference between loud (forte) and soft (piano)!',
      symbolList: [
        { symbol: 'none' as unknown as MusicalSymbolType, name: 'Forte (f)', detail: 'Loud' },
        { symbol: 'none' as unknown as MusicalSymbolType, name: 'Mezzo forte (mf)', detail: 'Moderately loud' },
        { symbol: 'none' as unknown as MusicalSymbolType, name: 'Mezzo piano (mp)', detail: 'Moderately soft' },
        { symbol: 'none' as unknown as MusicalSymbolType, name: 'Piano (p)', detail: 'Soft' },
      ],
      audioDemo: 'forte',
    },
    {
      id: 'l5-gradual',
      title: 'Gradual Volume Changes',
      summary:
        'Crescendo (cresc.) means gradually becoming louder. Diminuendo (dim.) means gradually becoming softer.',
      tip: 'Listen to how the guitar melody slowly grows louder in a crescendo!',
      audioDemo: 'crescendo',
    },
    {
      id: 'l5-tempo-articulation',
      title: 'Speed & Playing Style',
      summary:
        'Moderato = at a moderate speed. Ritenuto (riten. / rit.) = immediately slower or held back. Legato = smooth and connected. Staccato = short and detached.',
      tip: 'Compare smooth connected notes (Legato) vs short bouncy notes (Staccato)!',
      audioDemo: 'staccato',
    },
  ],

  6: [
    {
      id: 'l6-structure',
      title: 'Staff, Brace, Barline & Double Barline',
      summary:
        'Barlines divide music into equal bars. A Double Barline (thin + thick line) marks the end of a piece. A Brace joins two staves together.',
      tip: 'Always check the end of a piece for the thick Double Barline!',
      symbolList: [
        { symbol: 'staff', name: 'Staff or Stave', detail: '5 lines and 4 spaces for writing music' },
        { symbol: 'brace', name: 'Brace', detail: 'Curved bracket joining staves together' },
        { symbol: 'barline', name: 'Barline', detail: 'Single vertical line dividing bars' },
        { symbol: 'double-barline', name: 'Double Barline', detail: 'Marks the end of a piece or section' },
      ],
    },
    {
      id: 'l6-expression-signs',
      title: 'Slur, Tie, Staccato Dot & Hairpins',
      summary:
        'A Tie joins two notes of the SAME pitch into one long sound. A Legato Slur joins DIFFERENT pitches smoothly. A Staccato dot makes a note short and detached.',
      tip: 'Remember: Tie = SAME pitch. Slur = DIFFERENT pitches. Hairpins (< and >) show crescendo and diminuendo!',
      symbolList: [
        { symbol: 'tie', name: 'Tie', detail: 'Curved line joining two notes of the same pitch' },
        { symbol: 'slur', name: 'Legato Slur', detail: 'Curved line over different notes played smoothly' },
        { symbol: 'staccato-dot', name: 'Staccato Dot', detail: 'Dot above/below notehead meaning short & detached' },
        { symbol: 'crescendo', name: 'Crescendo Sign', detail: 'Opens wider: gradually louder' },
        { symbol: 'diminuendo', name: 'Diminuendo Sign', detail: 'Closes to a point: gradually softer' },
      ],
    },
  ],
};
