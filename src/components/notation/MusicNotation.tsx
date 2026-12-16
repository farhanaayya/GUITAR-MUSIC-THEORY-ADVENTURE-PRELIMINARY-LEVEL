import React from 'react';
import {
  MusicalSymbolType,
  NotationVisual,
  NoteValueType,
  PitchName,
  RhythmTokenType,
} from '../../types/game';

/**
 * Maps a PitchName to diatonic step relative to B4 (middle line = step 0).
 * Even steps lie ON a line; odd steps lie IN a space.
 */
export const PITCH_TO_STEP: Record<PitchName, number> = {
  B3: -7,
  C4: -6, // Middle C (1st ledger line below)
  D4: -5,
  E4: -4, // Line 1
  F4: -3, // Space 1
  'F#4': -3,
  G4: -2, // Line 2
  'G#4': -2,
  A4: -1, // Space 2
  Bb4: 0,
  B4: 0, // Line 3 (Middle line)
  C5: 1, // Space 3
  D5: 2, // Line 4
  E5: 3, // Space 4
  F5: 4, // Line 5
  G5: 5, // Space above Line 5
  A5: 6, // 1st ledger line above
};

function getAccidental(pitch: PitchName): 'sharp' | 'flat' | null {
  if (pitch.includes('#')) return 'sharp';
  if (pitch.includes('b')) return 'flat';
  return null;
}

/**
 * Pure vector Treble Clef (G Clef) aligned so the inner curl wraps around Line 2 (G4).
 * Standard reference height: middleY = 90, lineGap = 16 -> G4 is at y = 106.
 */
export const TrebleClefSvg: React.FC<{ x: number; middleY: number; lineGap?: number; color?: string }> = ({
  x,
  middleY,
  lineGap = 16,
  color = '#1e293b',
}) => {
  const scale = lineGap / 16;
  const g4Y = middleY + lineGap; // Line 2
  return (
    <g transform={`translate(${x}, ${g4Y}) scale(${scale})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      {/* Main G-clef curve */}
      <path
        d="M 2 5
           C -8 5, -13 -3, -10 -11
           C -7 -19, 3 -21, 10 -15
           C 17 -8, 16 6, 6 12
           C -5 18, -19 11, -19 -4
           C -19 -19, -5 -30, 5 -43
           C 12 -52, 13 -66, 7 -74
           C 2 -80, -3 -75, -3 -65
           L 1 28
           C 2 38, -5 44, -12 41
           C -17 39, -18 33, -14 30
           C -10 28, -6 31, -8 35"
        strokeWidth="3.2"
      />
      {/* Terminal curl dot at bottom */}
      <circle cx="-11" cy="33" r="3" fill={color} stroke="none" />
      {/* Subtle thick accent on top loop */}
      <path d="M 6 -73 C 10 -66, 10 -53, 3 -43" strokeWidth="4.2" />
    </g>
  );
};

export const AccidentalSvg: React.FC<{
  type: 'sharp' | 'flat' | 'natural';
  x: number;
  y: number;
  scale?: number;
  color?: string;
}> = ({ type, x, y, scale = 1, color = '#1e293b' }) => {
  if (type === 'sharp') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={color} strokeLinecap="round">
        <line x1="-4" y1="-15" x2="-4" y2="15" strokeWidth="2.2" />
        <line x1="4" y1="-17" x2="4" y2="13" strokeWidth="2.2" />
        <line x1="-10" y1="-4" x2="10" y2="-8" strokeWidth="3.4" />
        <line x1="-10" y1="7" x2="10" y2="3" strokeWidth="3.4" />
      </g>
    );
  }
  if (type === 'flat') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="-5" y1="-21" x2="-5" y2="10" strokeWidth="2.5" />
        <path d="M -5 -2 C 5 -7, 9 -1, 6 5 C 3 9, -2 10, -5 10" strokeWidth="2.8" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={color} strokeLinecap="round">
      <line x1="-4.5" y1="-17" x2="-4.5" y2="7" strokeWidth="2.2" />
      <line x1="4.5" y1="-7" x2="4.5" y2="17" strokeWidth="2.2" />
      <line x1="-4.5" y1="-5" x2="4.5" y2="-8" strokeWidth="3.2" />
      <line x1="-4.5" y1="6" x2="4.5" y2="3" strokeWidth="3.2" />
    </g>
  );
};

export const CrotchetRestSvg: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = '#1e293b',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M -3 -20 L 5 -10 L -4 0 L 5 9 C -3 9, -6 14, -2 19 C 1 22, 4 22, 4 22"
      strokeWidth="3.4"
    />
    <path d="M 4 -11 L -3 -1" strokeWidth="5" />
  </g>
);

interface StaffNoteItem {
  pitch: PitchName;
  x: number;
  noteType?: NoteValueType;
  highlight?: boolean;
  staccato?: boolean;
  label?: string;
}

const NoteOnStaff: React.FC<{
  item: StaffNoteItem;
  middleY: number;
  lineGap: number;
  staffLeft: number;
  staffRight: number;
}> = ({ item, middleY, lineGap }) => {
  const step = PITCH_TO_STEP[item.pitch];
  const y = middleY - step * (lineGap / 2);
  const noteType = item.noteType ?? 'crotchet';
  const isHollow = noteType === 'semibreve' || noteType === 'minim' || noteType === 'dotted-minim';
  const hasStem = noteType !== 'semibreve';
  const hasDot = noteType === 'dotted-minim';
  const stemUp = step <= 0; // B4 and above stem down; below B4 stem up
  const color = item.highlight ? '#0284c7' : '#1e293b';
  const acc = getAccidental(item.pitch);

  // Ledger lines needed:
  // Below staff: step <= -6 (C4 is at -6, B3 is at -7 -> ledger line at -6)
  // Above staff: step >= 6 (A5 is at +6 -> ledger line at +6)
  const ledgerSteps: number[] = [];
  if (step <= -6) {
    for (let s = -6; s >= step; s -= 2) {
      ledgerSteps.push(s);
    }
  }
  if (step >= 6) {
    for (let s = 6; s <= step; s += 2) {
      ledgerSteps.push(s);
    }
  }

  return (
    <g>
      {/* Ledger lines */}
      {ledgerSteps.map((ls) => {
        const ly = middleY - ls * (lineGap / 2);
        return (
          <line
            key={ls}
            x1={item.x - 16}
            y1={ly}
            x2={item.x + 16}
            y2={ly}
            stroke="#334155"
            strokeWidth="2"
          />
        );
      })}

      {/* Accidental if present */}
      {acc && <AccidentalSvg type={acc} x={item.x - 20} y={y} scale={0.95} color={color} />}

      {/* Highlight halo when active */}
      {item.highlight && (
        <circle cx={item.x} cy={y} r={16} fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" opacity="0.85" />
      )}

      {/* Notehead */}
      <ellipse
        cx={item.x}
        cy={y}
        rx={9.5}
        ry={6.8}
        transform={`rotate(-18 ${item.x} ${y})`}
        fill={isHollow ? '#ffffff' : color}
        stroke={color}
        strokeWidth={isHollow ? 2.6 : 1.8}
      />

      {/* Stem */}
      {hasStem && (
        <line
          x1={stemUp ? item.x + 8.5 : item.x - 8.5}
          y1={y}
          x2={stemUp ? item.x + 8.5 : item.x - 8.5}
          y2={stemUp ? y - 42 : y + 42}
          stroke={color}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      )}

      {/* Augmentation dot */}
      {hasDot && <circle cx={item.x + 16} cy={y - 2} r={2.8} fill={color} />}

      {/* Staccato dot */}
      {item.staccato && (
        <circle
          cx={item.x}
          cy={stemUp ? y + 15 : y - 15}
          r={3}
          fill={color}
        />
      )}

      {/* Optional note label below staff */}
      {item.label && (
        <text
          x={item.x}
          y={middleY + lineGap * 4.5}
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#0f172a"
          className="font-display"
        >
          {item.label}
        </text>
      )}
    </g>
  );
};

export const StaffNotation: React.FC<{
  visual: NotationVisual;
  className?: string;
}> = ({ visual, className = '' }) => {
  if (visual.kind === 'none') return null;

  if (visual.kind === 'symbol' && visual.symbol) {
    return (
      <div className={`flex items-center justify-center py-2 ${className}`}>
        <SymbolIllustration symbol={visual.symbol} size="lg" />
      </div>
    );
  }

  const lineGap = 16;
  const middleY = 86;
  const staffLeft = 24;
  const isScale = visual.kind === 'staff-scale' || (visual.notes && visual.notes.length >= 6);
  const width = isScale ? 460 : 340;
  const height = visual.labelBelow ? 182 : 166;
  const staffRight = width - 24;
  const showClef = visual.showClef !== false;

  const notes = visual.notes ?? [];
  const noteType = visual.noteType ?? 'crotchet';

  // Compute x positions
  const startX = showClef ? 105 : 65;
  const usableWidth = staffRight - startX - 24;

  const notePositions: number[] =
    visual.kind === 'staff-triad'
      ? notes.map(() => width / 2 + 12)
      : notes.length === 1
        ? [width / 2 + 16]
        : notes.map((_, i) => startX + (usableWidth * i) / Math.max(1, notes.length - 1));

  return (
    <div className={`w-full flex justify-center ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[480px] h-auto select-none bg-white rounded-xl border border-slate-200"
        role="img"
        aria-label="Musical staff notation"
      >
        {/* 5 Staff lines: steps +4, +2, 0, -2, -4 */}
        {[4, 2, 0, -2, -4].map((step) => {
          const y = middleY - step * (lineGap / 2);
          return (
            <line
              key={step}
              x1={staffLeft}
              y1={y}
              x2={staffRight}
              y2={y}
              stroke="#64748b"
              strokeWidth="1.6"
            />
          );
        })}

        {/* Left start barline */}
        <line
          x1={staffLeft}
          y1={middleY - lineGap * 2}
          x2={staffLeft}
          y2={middleY + lineGap * 2}
          stroke="#334155"
          strokeWidth="2"
        />

        {/* Treble Clef */}
        {showClef && <TrebleClefSvg x={54} middleY={middleY} lineGap={lineGap} />}

        {/* Optional Time Signature */}
        {visual.timeSignature && (
          <g transform={`translate(${showClef ? 92 : 48}, ${middleY})`} fill="#0f172a" textAnchor="middle">
            <text y={-4} fontSize="26" fontWeight="800" className="font-display">
              {visual.timeSignature.split('/')[0]}
            </text>
            <text y={25} fontSize="26" fontWeight="800" className="font-display">
              {visual.timeSignature.split('/')[1]}
            </text>
          </g>
        )}

        {/* Stacked Triad */}
        {visual.kind === 'staff-triad' && (
          <g>
            {/* Ledger lines for any note needing them */}
            {notes.some((n) => PITCH_TO_STEP[n] <= -6) && (
              <line
                x1={width / 2 + 12 - 16}
                y1={middleY + 3 * lineGap}
                x2={width / 2 + 12 + 16}
                y2={middleY + 3 * lineGap}
                stroke="#334155"
                strokeWidth="2"
              />
            )}
            {notes.map((pitch, idx) => {
              const step = PITCH_TO_STEP[pitch];
              const y = middleY - step * (lineGap / 2);
              const cx = width / 2 + 12;
              const isHollow = noteType === 'semibreve' || noteType === 'minim';
              return (
                <ellipse
                  key={`${pitch}-${idx}`}
                  cx={cx}
                  cy={y}
                  rx={10}
                  ry={7}
                  transform={`rotate(-18 ${cx} ${y})`}
                  fill={isHollow ? '#ffffff' : '#0284c7'}
                  stroke="#0f172a"
                  strokeWidth="2.4"
                />
              );
            })}
          </g>
        )}

        {/* Horizontal Notes / Scale */}
        {visual.kind !== 'staff-triad' &&
          visual.kind !== 'score-excerpt' &&
          notes.map((pitch, idx) => (
            <NoteOnStaff
              key={`${pitch}-${idx}`}
              item={{
                pitch,
                x: notePositions[idx],
                noteType,
                highlight: visual.highlightIndex === idx,
                label: visual.labelBelow?.[idx],
              }}
              middleY={middleY}
              lineGap={lineGap}
              staffLeft={staffLeft}
              staffRight={staffRight}
            />
          ))}

        {/* Semitone brackets for Level 2 scales */}
        {visual.highlightSemitones &&
          visual.highlightSemitones.map(([i1, i2], idx) => {
            const x1 = notePositions[i1];
            const x2 = notePositions[i2];
            if (x1 == null || x2 == null) return null;
            const by = middleY - lineGap * 2.85;
            return (
              <g key={idx}>
                <path
                  d={`M ${x1} ${by + 8} L ${x1} ${by} L ${x2} ${by} L ${x2} ${by + 8}`}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="2"
                />
                <text
                  x={(x1 + x2) / 2}
                  y={by - 5}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#e11d48"
                >
                  Semitone
                </text>
              </g>
            );
          })}

        {/* Score Excerpt (Level 6) */}
        {visual.kind === 'score-excerpt' && (
          <ScoreExcerptContent
            scoreMark={visual.scoreMark}
            middleY={middleY}
            lineGap={lineGap}
            staffLeft={staffLeft}
            staffRight={staffRight}
          />
        )}

        {/* Right end barline */}
        {visual.scoreMark !== 'double-barline' && (
          <line
            x1={staffRight}
            y1={middleY - lineGap * 2}
            x2={staffRight}
            y2={middleY + lineGap * 2}
            stroke="#334155"
            strokeWidth="2"
          />
        )}
      </svg>
    </div>
  );
};

const ScoreExcerptContent: React.FC<{
  scoreMark?: NotationVisual['scoreMark'];
  middleY: number;
  lineGap: number;
  staffLeft: number;
  staffRight: number;
}> = ({ scoreMark, middleY, lineGap, staffRight }) => {
  const stepY = (step: number) => middleY - step * (lineGap / 2);

  if (scoreMark === 'barline') {
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'E4', x: 110, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'G4', x: 158, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {/* Highlighted Barline */}
        <line x1={202} y1={middleY - lineGap * 2} x2={202} y2={middleY + lineGap * 2} stroke="#0284c7" strokeWidth="3.5" />
        <NoteOnStaff item={{ pitch: 'C5', x: 245, noteType: 'semibreve' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
      </g>
    );
  }

  if (scoreMark === 'double-barline') {
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'G4', x: 120, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'C5', x: 190, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {/* Highlighted Final Double Barline */}
        <line x1={staffRight - 8} y1={middleY - lineGap * 2} x2={staffRight - 8} y2={middleY + lineGap * 2} stroke="#0284c7" strokeWidth="2" />
        <line x1={staffRight} y1={middleY - lineGap * 2} x2={staffRight} y2={middleY + lineGap * 2} stroke="#0284c7" strokeWidth="5.5" />
      </g>
    );
  }

  if (scoreMark === 'tie') {
    const yG4 = stepY(-2);
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'G4', x: 130, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <line x1={182} y1={middleY - lineGap * 2} x2={182} y2={middleY + lineGap * 2} stroke="#64748b" strokeWidth="2" />
        <NoteOnStaff item={{ pitch: 'G4', x: 234, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {/* Tie connecting same pitch G4 -> G4 */}
        <path
          d={`M 134 ${yG4 + 13} Q 182 ${yG4 + 34} 230 ${yG4 + 13}`}
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (scoreMark === 'slur') {
    const yC5 = stepY(1);
    const yE4 = stepY(-4);
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'E4', x: 120, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'G4', x: 175, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'C5', x: 230, noteType: 'minim' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {/* Legato Slur spanning different notes */}
        <path
          d={`M 122 ${yE4 - 46} Q 175 ${yC5 - 56} 232 ${yC5 - 24}`}
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (scoreMark === 'staccato') {
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'G4', x: 120, noteType: 'crotchet', staccato: true }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'A4', x: 175, noteType: 'crotchet', staccato: true }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'B4', x: 230, noteType: 'crotchet', staccato: true }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {/* Highlight ring around first staccato dot */}
        <circle cx={120} cy={stepY(-2) + 15} r={8} fill="none" stroke="#0284c7" strokeWidth="2" />
      </g>
    );
  }

  if (scoreMark === 'crescendo' || scoreMark === 'diminuendo') {
    const isCresc = scoreMark === 'crescendo';
    return (
      <g>
        <NoteOnStaff item={{ pitch: 'C4', x: 112, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'D4', x: 158, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'E4', x: 204, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        <NoteOnStaff item={{ pitch: 'F4', x: 250, noteType: 'crotchet' }} middleY={middleY} lineGap={lineGap} staffLeft={0} staffRight={0} />
        {isCresc ? (
          <path
            d={`M 254 ${middleY + 46} L 114 ${middleY + 54} L 254 ${middleY + 62}`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d={`M 114 ${middleY + 46} L 254 ${middleY + 54} L 114 ${middleY + 62}`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    );
  }

  return null;
};

export const SymbolIllustration: React.FC<{
  symbol: MusicalSymbolType;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}> = ({ symbol, size = 'md', color = '#1e293b' }) => {
  const dims =
    size === 'sm' ? 'w-14 h-12' : size === 'lg' ? 'w-44 h-28' : 'w-24 h-16';

  return (
    <svg viewBox="0 0 120 84" className={`${dims} select-none`} aria-hidden="true">
      {symbol === 'treble-clef' && (
        <g>
          {[-16, -8, 0, 8, 16].map((off) => (
            <line key={off} x1="16" y1={42 + off} x2="104" y2={42 + off} stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
          <TrebleClefSvg x={60} middleY={42} lineGap={8} color={color} />
        </g>
      )}

      {symbol === 'sharp' && <AccidentalSvg type="sharp" x={60} y={42} scale={1.7} color={color} />}
      {symbol === 'flat' && <AccidentalSvg type="flat" x={60} y={44} scale={1.7} color={color} />}
      {symbol === 'natural' && <AccidentalSvg type="natural" x={60} y={42} scale={1.7} color={color} />}

      {symbol === 'semibreve' && (
        <ellipse cx={60} cy={42} rx={17} ry={11} transform="rotate(-14 60 42)" fill="none" stroke={color} strokeWidth="4.2" />
      )}

      {symbol === 'minim' && (
        <g>
          <ellipse cx={54} cy={56} rx={13} ry={9} transform="rotate(-18 54 56)" fill="none" stroke={color} strokeWidth="3.5" />
          <line x1={66} y1={54} x2={66} y2={14} stroke={color} strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}

      {symbol === 'dotted-minim' && (
        <g>
          <ellipse cx={50} cy={56} rx={13} ry={9} transform="rotate(-18 50 56)" fill="none" stroke={color} strokeWidth="3.5" />
          <line x1={62} y1={54} x2={62} y2={14} stroke={color} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx={75} cy={56} r={4.2} fill={color} />
        </g>
      )}

      {symbol === 'crotchet' && (
        <g>
          <ellipse cx={54} cy={56} rx={13} ry={9} transform="rotate(-18 54 56)" fill={color} />
          <line x1={66} y1={54} x2={66} y2={14} stroke={color} strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}

      {symbol === 'semibreve-rest' && (
        <g>
          {[18, 30, 42, 54, 66].map((y, idx) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="100"
              y2={y}
              stroke={idx === 1 ? '#0284c7' : '#94a3b8'}
              strokeWidth={idx === 1 ? '2.4' : '1.5'}
            />
          ))}
          <rect x="46" y="30" width="28" height="6.5" fill={color} rx="1" />
        </g>
      )}

      {symbol === 'minim-rest' && (
        <g>
          {[18, 30, 42, 54, 66].map((y, idx) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="100"
              y2={y}
              stroke={idx === 2 ? '#0284c7' : '#94a3b8'}
              strokeWidth={idx === 2 ? '2.4' : '1.5'}
            />
          ))}
          <rect x="46" y="35.5" width="28" height="6.5" fill={color} rx="1" />
        </g>
      )}

      {symbol === 'crotchet-rest' && <CrotchetRestSvg x={60} y={42} scale={1.35} color={color} />}

      {symbol === 'brace' && (
        <g>
          {/* Two mini staves joined by brace */}
          {[16, 22, 28, 34, 40].map((y) => (
            <line key={y} x1="42" y1={y} x2="100" y2={y} stroke="#94a3b8" strokeWidth="1.3" />
          ))}
          {[52, 58, 64, 70, 76].map((y) => (
            <line key={y} x1="42" y1={y} x2="100" y2={y} stroke="#94a3b8" strokeWidth="1.3" />
          ))}
          <line x1="42" y1="16" x2="42" y2="76" stroke="#64748b" strokeWidth="1.8" />
          <path
            d="M 38 16 C 28 18, 33 40, 23 46 C 33 52, 28 74, 38 76"
            fill="none"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {symbol === 'barline' && (
        <g>
          {[22, 32, 42, 52, 62].map((y) => (
            <line key={y} x1="18" y1={y} x2="102" y2={y} stroke="#94a3b8" strokeWidth="1.5" />
          ))}
          <line x1="60" y1="22" x2="60" y2="62" stroke={color} strokeWidth="4" />
        </g>
      )}

      {symbol === 'double-barline' && (
        <g>
          {[22, 32, 42, 52, 62].map((y) => (
            <line key={y} x1="18" y1={y} x2="96" y2={y} stroke="#94a3b8" strokeWidth="1.5" />
          ))}
          <line x1="86" y1="22" x2="86" y2="62" stroke={color} strokeWidth="2.2" />
          <line x1="96" y1="22" x2="96" y2="62" stroke={color} strokeWidth="6" />
        </g>
      )}

      {symbol === 'crescendo' && (
        <path
          d="M 96 26 L 24 42 L 96 58"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {symbol === 'diminuendo' && (
        <path
          d="M 24 26 L 96 42 L 24 58"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {symbol === 'slur' && (
        <g>
          {[24, 34, 44, 54, 64].map((y) => (
            <line key={y} x1="16" y1={y} x2="104" y2={y} stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
          {/* Two different pitches connected by slur */}
          <ellipse cx="38" cy="54" rx="8" ry="6" transform="rotate(-18 38 54)" fill={color} />
          <ellipse cx="82" cy="34" rx="8" ry="6" transform="rotate(-18 82 34)" fill={color} />
          <path d="M 38 42 Q 60 16 82 24" fill="none" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {symbol === 'tie' && (
        <g>
          {[24, 34, 44, 54, 64].map((y) => (
            <line key={y} x1="16" y1={y} x2="104" y2={y} stroke="#cbd5e1" strokeWidth="1.2" />
          ))}
          {/* Two identical pitches connected by tie */}
          <ellipse cx="38" cy="44" rx="8" ry="6" transform="rotate(-18 38 44)" fill={color} />
          <ellipse cx="82" cy="44" rx="8" ry="6" transform="rotate(-18 82 44)" fill={color} />
          <path d="M 38 55 Q 60 72 82 55" fill="none" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {symbol === 'staccato-dot' && (
        <g>
          <ellipse cx={60} cy={38} rx={12} ry={8.5} transform="rotate(-18 60 38)" fill={color} />
          <line x1={71} y1={36} x2={71} y2={10} stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx={60} cy={57} r={4.5} fill="#0284c7" />
        </g>
      )}

      {symbol === 'staff' && (
        <g>
          {[22, 32, 42, 52, 62].map((y) => (
            <line key={y} x1="16" y1={y} x2="104" y2={y} stroke={color} strokeWidth="2.2" />
          ))}
        </g>
      )}

      {(symbol === 'time-2-4' || symbol === 'time-3-4' || symbol === 'time-4-4') && (
        <g fill={color} textAnchor="middle">
          <text x="60" y="38" fontSize="28" fontWeight="800" className="font-display">
            {symbol.split('-')[1]}
          </text>
          <text x="60" y="66" fontSize="28" fontWeight="800" className="font-display">
            {symbol.split('-')[2]}
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Corrects the visual distinction between semibreve rest (hangs from line 4) and minim rest (sits on line 3)
 * by exporting a dedicated crisp RestSymbol component used in both SymbolIllustration and RhythmBar.
 */
export const RestSymbolBadge: React.FC<{ type: 'semibreve-rest' | 'minim-rest' | 'crotchet-rest'; className?: string }> = ({
  type,
  className = 'w-20 h-14',
}) => {
  if (type === 'crotchet-rest') {
    return (
      <svg viewBox="0 0 100 72" className={className} aria-hidden="true">
        {[16, 26, 36, 46, 56].map((y) => (
          <line key={y} x1="14" y1={y} x2="86" y2={y} stroke="#cbd5e1" strokeWidth="1.4" />
        ))}
        <CrotchetRestSvg x={50} y={36} scale={0.95} color="#0f172a" />
      </svg>
    );
  }
  const isSemibreve = type === 'semibreve-rest';
  return (
    <svg viewBox="0 0 100 72" className={className} aria-hidden="true">
      {[14, 25, 36, 47, 58].map((y, idx) => {
        const lineNum = 5 - idx; // 5=top(14), 4=25, 3=36, 2=47, 1=58
        const highlight = (isSemibreve && lineNum === 4) || (!isSemibreve && lineNum === 3);
        return (
          <line
            key={y}
            x1="14"
            y1={y}
            x2="86"
            y2={y}
            stroke={highlight ? '#0284c7' : '#cbd5e1'}
            strokeWidth={highlight ? '2.2' : '1.4'}
          />
        );
      })}
      {/* Semibreve hangs DOWN from Line 4 (y=25 to 30.5); Minim sits ON Line 3 (y=30.5 to 36) */}
      {isSemibreve ? (
        <rect x="37" y="25" width="26" height="5.5" fill="#0f172a" rx="1" />
      ) : (
        <rect x="37" y="30.5" width="26" height="5.5" fill="#0f172a" rx="1" />
      )}
    </svg>
  );
};

export const RHYTHM_TOKEN_META: Record<
  RhythmTokenType,
  { label: string; beats: number; symbol: MusicalSymbolType }
> = {
  semibreve: { label: 'Semibreve', beats: 4, symbol: 'semibreve' },
  minim: { label: 'Minim', beats: 2, symbol: 'minim' },
  'dotted-minim': { label: 'Dotted Minim', beats: 3, symbol: 'dotted-minim' },
  crotchet: { label: 'Crotchet', beats: 1, symbol: 'crotchet' },
  'semibreve-rest': { label: 'Semibreve Rest', beats: 4, symbol: 'semibreve-rest' },
  'minim-rest': { label: 'Minim Rest', beats: 2, symbol: 'minim-rest' },
  'crotchet-rest': { label: 'Crotchet Rest', beats: 1, symbol: 'crotchet-rest' },
};
