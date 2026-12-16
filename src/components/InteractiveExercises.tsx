import React, { useState } from 'react';
import { RotateCcw, Check, Volume2 } from 'lucide-react';
import {
  MusicalSymbolType,
  PitchName,
  Question,
  RhythmTokenType,
} from '../types/game';
import {
  RHYTHM_TOKEN_META,
  RestSymbolBadge,
  StaffNotation,
  SymbolIllustration,
  TrebleClefSvg,
} from './notation/MusicNotation';
import { soundEngine } from '../utils/audio';

interface InteractiveProps {
  question: Question;
  submitted: boolean;
  onSubmitAnswer: (isCorrect: boolean) => void;
}

const PITCH_DISPLAY: Record<PitchName, string> = {
  B3: 'B',
  C4: 'C (Middle)',
  D4: 'D',
  E4: 'E',
  F4: 'F',
  'F#4': 'F#',
  G4: 'G',
  'G#4': 'G#',
  A4: 'A',
  Bb4: 'Bb',
  B4: 'B',
  C5: 'C',
  D5: 'D',
  E5: 'E',
  F5: 'F',
  G5: 'G',
  A5: 'A',
};

/**
 * LEVEL 2: Interactive Ascending / Descending Scale Order Exercise
 */
export const ScaleOrderExercise: React.FC<InteractiveProps> = ({
  question,
  submitted,
  onSubmitAnswer,
}) => {
  const target = question.scaleTarget ?? [];
  const pool = question.scalePool ?? [];
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

  const chosenLetters = selectedIndices.map((idx) => pool[idx]);

  const handlePickTile = (poolIndex: number) => {
    if (submitted || selectedIndices.includes(poolIndex)) return;
    soundEngine.playClickSfx();
    setSelectedIndices((prev) => [...prev, poolIndex]);
  };

  const handleRemoveAt = (slotIdx: number) => {
    if (submitted) return;
    soundEngine.playClickSfx();
    setSelectedIndices((prev) => prev.filter((_, i) => i !== slotIdx));
  };

  const handleReset = () => {
    if (submitted) return;
    soundEngine.playClickSfx();
    setSelectedIndices([]);
  };

  const handleCheck = () => {
    if (submitted || chosenLetters.length !== target.length) return;
    const isCorrect = chosenLetters.every((letter, i) => letter === target[i]);
    onSubmitAnswer(isCorrect);
  };

  return (
    <div className="space-y-5">
      {/* Answer Slots */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-slate-600">
            Your Scale ({question.scaleDirection === 'ascending' ? 'Low to High' : 'High to Low'}):
          </p>
          {!submitted && selectedIndices.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {target.map((_, idx) => {
            const letter = chosenLetters[idx];
            const isSlotCorrect = submitted && letter === target[idx];
            const isSlotWrong = submitted && letter !== target[idx];
            return (
              <button
                key={idx}
                type="button"
                disabled={submitted || !letter}
                onClick={() => handleRemoveAt(idx)}
                className={`h-14 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                  letter
                    ? submitted
                      ? isSlotCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : isSlotWrong
                          ? 'bg-rose-50 border-rose-500 text-rose-800'
                          : 'bg-sky-50 border-sky-400 text-sky-900'
                      : 'bg-sky-50 border-sky-400 text-sky-900 hover:bg-sky-100 cursor-pointer'
                    : 'bg-slate-50 border-dashed border-slate-300 text-slate-400'
                }`}
              >
                <span className="text-[11px] font-mono tabular-nums text-slate-400">{idx + 1}</span>
                <span className="font-display text-lg font-bold">{letter ?? '—'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Note Tile Pool */}
      <div>
        <p className="text-xs font-medium text-slate-500 mb-2">Tap notes in order to fill the 8 slots:</p>
        <div className="flex flex-wrap gap-2.5">
          {pool.map((letter, idx) => {
            const used = selectedIndices.includes(idx);
            return (
              <button
                key={`${letter}-${idx}`}
                type="button"
                disabled={submitted || used}
                onClick={() => handlePickTile(idx)}
                className={`min-w-[52px] h-12 px-4 rounded-xl font-display text-lg font-bold border transition-all ${
                  used
                    ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-default'
                    : 'bg-white border-slate-300 text-slate-800 hover:border-sky-500 hover:bg-sky-50 active:scale-95 cursor-pointer shadow-xs'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          {question.audioNotes && (
            <button
              type="button"
              onClick={() => soundEngine.playSequence(question.audioNotes!, 0.32)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-sky-600" />
              Hear Scale Hint
            </button>
          )}
          <button
            type="button"
            disabled={chosenLetters.length !== target.length}
            onClick={handleCheck}
            className={`ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              chosenLetters.length === target.length
                ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer shadow-xs'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Check Scale
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * LEVEL 3: Interactive Triad Stacker Exercise
 */
export const TriadBuildExercise: React.FC<InteractiveProps> = ({
  question,
  submitted,
  onSubmitAnswer,
}) => {
  const target = question.triadTarget ?? [];
  const choices = question.triadChoices ?? [];
  const [selectedNotes, setSelectedNotes] = useState<PitchName[]>([]);

  const toggleNote = (pitch: PitchName) => {
    if (submitted) return;
    soundEngine.playPitch(pitch, 0.65);
    setSelectedNotes((prev) => {
      if (prev.includes(pitch)) {
        return prev.filter((p) => p !== pitch);
      }
      if (prev.length >= 3) return prev;
      return [...prev, pitch];
    });
  };

  const handleCheck = () => {
    if (submitted || selectedNotes.length !== 3) return;
    const isCorrect =
      target.length === 3 &&
      target.every((n) => selectedNotes.includes(n));
    if (isCorrect) {
      soundEngine.playTriad(target);
    }
    onSubmitAnswer(isCorrect);
  };

  return (
    <div className="space-y-5">
      {/* Live Triad Staff Preview */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
        <p className="text-xs font-medium text-slate-500 text-center mb-2">
          Live Staff Preview ({selectedNotes.length}/3 notes stacked)
        </p>
        <StaffNotation
          visual={{
            kind: 'staff-triad',
            notes: selectedNotes,
            noteType: 'semibreve',
          }}
        />
      </div>

      {/* Note Choices */}
      <div>
        <p className="text-xs font-medium text-slate-500 mb-2">
          Tap 3 notes to stack on the staff:
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {choices.map((pitch) => {
            const active = selectedNotes.includes(pitch);
            const isTarget = target.includes(pitch);
            return (
              <button
                key={pitch}
                type="button"
                disabled={submitted}
                onClick={() => toggleNote(pitch)}
                className={`py-3 px-2 rounded-xl font-display font-bold text-base border-2 transition-all cursor-pointer ${
                  submitted
                    ? isTarget
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : active
                        ? 'bg-rose-50 border-rose-500 text-rose-800'
                        : 'bg-white border-slate-200 text-slate-400'
                    : active
                      ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50'
                }`}
              >
                {PITCH_DISPLAY[pitch]}
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex items-center justify-end gap-3 pt-1">
          {selectedNotes.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedNotes([])}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          )}
          <button
            type="button"
            disabled={selectedNotes.length !== 3}
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              selectedNotes.length === 3
                ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer shadow-xs'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Check Triad
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * LEVEL 4: Interactive Drag-and-Drop / Tap-to-Add Rhythm Bar Builder
 */
export const RhythmBarExercise: React.FC<InteractiveProps> = ({
  question,
  submitted,
  onSubmitAnswer,
}) => {
  const prefilled = question.rhythmPrefilled ?? [];
  const allowed = question.rhythmAllowedTokens ?? ['crotchet', 'minim', 'crotchet-rest'];
  const targetBeats = question.rhythmTargetBeats ?? 4;
  const timeSig = question.rhythmTimeSignature ?? '4/4';

  const [addedTokens, setAddedTokens] = useState<RhythmTokenType[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const allTokens = [...prefilled, ...addedTokens];
  const currentBeats = allTokens.reduce((sum, t) => sum + RHYTHM_TOKEN_META[t].beats, 0);

  const addToken = (token: RhythmTokenType) => {
    if (submitted) return;
    if (allTokens.length >= 6) return;
    soundEngine.playClickSfx();
    setAddedTokens((prev) => [...prev, token]);
  };

  const removeAddedToken = (idx: number) => {
    if (submitted) return;
    soundEngine.playClickSfx();
    setAddedTokens((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const token = e.dataTransfer.getData('text/rhythm-token') as RhythmTokenType;
    if (token && RHYTHM_TOKEN_META[token]) {
      addToken(token);
    }
  };

  const handleCheck = () => {
    if (submitted) return;
    const isCorrect = currentBeats === targetBeats;
    onSubmitAnswer(isCorrect);
  };

  const renderTokenVisual = (token: RhythmTokenType) => {
    if (token === 'semibreve-rest' || token === 'minim-rest' || token === 'crotchet-rest') {
      return <RestSymbolBadge type={token} className="w-14 h-12" />;
    }
    return <SymbolIllustration symbol={RHYTHM_TOKEN_META[token].symbol} size="sm" />;
  };

  return (
    <div className="space-y-5">
      {/* Interactive Rhythm Bar Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!submitted) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`rounded-xl border-2 p-4 transition-colors ${
          dragOver
            ? 'border-sky-500 bg-sky-50'
            : submitted
              ? currentBeats === targetBeats
                ? 'border-emerald-500 bg-emerald-50/50'
                : 'border-rose-400 bg-rose-50/50'
              : 'border-slate-300 bg-white'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-500">
            Rhythm Bar ({timeSig} Time)
          </span>
          <span
            className={`font-mono tabular-nums text-sm font-bold ${
              currentBeats === targetBeats
                ? 'text-emerald-600'
                : currentBeats > targetBeats
                  ? 'text-rose-600'
                  : 'text-sky-600'
            }`}
          >
            {currentBeats} / {targetBeats} beats
          </span>
        </div>

        {/* Visual Staff Bar */}
        <div className="relative flex items-center gap-3 min-h-[92px] px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
          {/* Time Signature */}
          <div className="flex flex-col items-center justify-center font-display font-extrabold text-2xl leading-none text-slate-900 pr-3 border-r-2 border-slate-400 shrink-0">
            <span>{timeSig.split('/')[0]}</span>
            <span>{timeSig.split('/')[1]}</span>
          </div>

          {/* Prefilled notes/rests (locked) */}
          {prefilled.map((token, idx) => (
            <div
              key={`pre-${idx}`}
              className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-lg bg-slate-200/70 border border-slate-300 shrink-0"
              title={`${RHYTHM_TOKEN_META[token].label} (${RHYTHM_TOKEN_META[token].beats} beats)`}
            >
              {renderTokenVisual(token)}
              <span className="text-[11px] font-mono tabular-nums font-semibold text-slate-600">
                {RHYTHM_TOKEN_META[token].beats}b
              </span>
            </div>
          ))}

          {/* User-added notes/rests (removable) */}
          {addedTokens.map((token, idx) => (
            <button
              key={`add-${idx}`}
              type="button"
              disabled={submitted}
              onClick={() => removeAddedToken(idx)}
              className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-lg bg-sky-100 border border-sky-400 hover:bg-rose-50 hover:border-rose-400 transition-colors shrink-0 cursor-pointer"
              title="Click to remove"
            >
              {renderTokenVisual(token)}
              <span className="text-[11px] font-mono tabular-nums font-semibold text-sky-900">
                {RHYTHM_TOKEN_META[token].beats}b
              </span>
            </button>
          ))}

          {!submitted && currentBeats < targetBeats && (
            <div className="flex-1 min-w-[100px] h-16 border-2 border-dashed border-sky-300 rounded-lg flex items-center justify-center text-xs font-medium text-sky-600 px-3 text-center">
              Drop or tap notes here
            </div>
          )}

          {/* End Barline */}
          <div className="ml-auto h-16 w-1 bg-slate-700 rounded-full shrink-0" />
        </div>
      </div>

      {/* Draggable / Tappable Note & Rest Palette */}
      <div>
        <p className="text-xs font-medium text-slate-500 mb-2">
          Drag onto the bar above, or tap a note/rest to add it:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {allowed.map((token) => {
            const meta = RHYTHM_TOKEN_META[token];
            return (
              <button
                key={token}
                type="button"
                disabled={submitted}
                draggable={!submitted}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/rhythm-token', token);
                }}
                onClick={() => addToken(token)}
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white hover:border-sky-500 hover:bg-sky-50 active:scale-95 transition-all cursor-grab active:cursor-grabbing disabled:opacity-50"
              >
                {renderTokenVisual(token)}
                <span className="text-xs font-semibold text-slate-800 mt-1">{meta.label}</span>
                <span className="text-[11px] font-mono tabular-nums text-slate-500">
                  {meta.beats} {meta.beats === 1 ? 'beat' : 'beats'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex items-center justify-end gap-3">
          {addedTokens.length > 0 && (
            <button
              type="button"
              onClick={() => setAddedTokens([])}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Clear Added
            </button>
          )}
          <button
            type="button"
            disabled={addedTokens.length === 0}
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              addedTokens.length > 0
                ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer shadow-xs'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Check Bar
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * LEVEL 6: Interactive Drag-and-Drop Musical Symbol into Staff Score
 */
export const SymbolDropExercise: React.FC<InteractiveProps> = ({
  question,
  submitted,
  onSubmitAnswer,
}) => {
  const targetSymbol = question.dropTargetSymbol ?? 'barline';
  const pool = question.dropPool ?? [];
  const context = question.dropScoreContext ?? 'barline';

  const [placedSymbol, setPlacedSymbol] = useState<MusicalSymbolType | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleSelectSymbol = (sym: MusicalSymbolType) => {
    if (submitted) return;
    soundEngine.playClickSfx();
    setPlacedSymbol(sym);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const sym = e.dataTransfer.getData('text/musical-symbol') as MusicalSymbolType;
    if (sym) {
      handleSelectSymbol(sym);
    }
  };

  const handleCheck = () => {
    if (submitted || !placedSymbol) return;
    onSubmitAnswer(placedSymbol === targetSymbol);
  };

  // Position of drop target box in viewBox="0 0 380 150"
  const dropZoneCoords =
    context === 'barline'
      ? { x: 180, y: 36, w: 48, h: 72 }
      : context === 'double-barline'
        ? { x: 312, y: 36, w: 50, h: 72 }
        : { x: 130, y: 108, w: 160, h: 36 };

  return (
    <div className="space-y-5">
      {/* Interactive Staff Drop Canvas */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!submitted) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className="w-full flex justify-center"
      >
        <div className="relative w-full max-w-[440px] bg-white rounded-xl border border-slate-200 p-3">
          <svg viewBox="0 0 380 155" className="w-full h-auto select-none">
            {/* 5 Staff lines */}
            {[40, 56, 72, 88, 104].map((y) => (
              <line key={y} x1="20" y1={y} x2="360" y2={y} stroke="#64748b" strokeWidth="1.6" />
            ))}
            <line x1="20" y1="40" x2="20" y2="104" stroke="#334155" strokeWidth="2" />
            <TrebleClefSvg x={48} middleY={72} lineGap={16} />

            {/* Sample notes on staff */}
            {[
              { cx: 110, cy: 88 },
              { cx: 148, cy: 72 },
              { cx: 256, cy: 64 },
              { cx: 292, cy: 80 },
            ].map((n, i) => (
              <g key={i}>
                <ellipse cx={n.cx} cy={n.cy} rx="9" ry="6.5" transform={`rotate(-18 ${n.cx} ${n.cy})`} fill="#1e293b" />
                <line x1={n.cx + 8} y1={n.cy} x2={n.cx + 8} y2={n.cy - 36} stroke="#1e293b" strokeWidth="2.2" />
              </g>
            ))}

            {/* Highlighted Drop Zone */}
            <rect
              x={dropZoneCoords.x}
              y={dropZoneCoords.y}
              width={dropZoneCoords.w}
              height={dropZoneCoords.h}
              rx="8"
              fill={
                submitted
                  ? placedSymbol === targetSymbol
                    ? '#dcfce7'
                    : '#ffe4e6'
                  : dragOver
                    ? '#bae6fd'
                    : '#e0f2fe'
              }
              stroke={
                submitted
                  ? placedSymbol === targetSymbol
                    ? '#10b981'
                    : '#f43f5e'
                  : '#0284c7'
              }
              strokeWidth="2.2"
              strokeDasharray="5 4"
            />

            {/* Placed symbol preview inside drop zone */}
            {placedSymbol === 'barline' && (
              <line
                x1={dropZoneCoords.x + dropZoneCoords.w / 2}
                y1={40}
                x2={dropZoneCoords.x + dropZoneCoords.w / 2}
                y2={104}
                stroke="#0f172a"
                strokeWidth="4"
              />
            )}
            {placedSymbol === 'double-barline' && (
              <g>
                <line
                  x1={dropZoneCoords.x + dropZoneCoords.w / 2 - 4}
                  y1={40}
                  x2={dropZoneCoords.x + dropZoneCoords.w / 2 - 4}
                  y2={104}
                  stroke="#0f172a"
                  strokeWidth="2.2"
                />
                <line
                  x1={dropZoneCoords.x + dropZoneCoords.w / 2 + 5}
                  y1={40}
                  x2={dropZoneCoords.x + dropZoneCoords.w / 2 + 5}
                  y2={104}
                  stroke="#0f172a"
                  strokeWidth="6"
                />
              </g>
            )}
            {placedSymbol === 'crescendo' && (
              <path
                d={`M ${dropZoneCoords.x + 140} ${dropZoneCoords.y + 8} L ${dropZoneCoords.x + 20} ${dropZoneCoords.y + 18} L ${dropZoneCoords.x + 140} ${dropZoneCoords.y + 28}`}
                fill="none"
                stroke="#0f172a"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            )}
            {placedSymbol === 'diminuendo' && (
              <path
                d={`M ${dropZoneCoords.x + 20} ${dropZoneCoords.y + 8} L ${dropZoneCoords.x + 140} ${dropZoneCoords.y + 18} L ${dropZoneCoords.x + 20} ${dropZoneCoords.y + 28}`}
                fill="none"
                stroke="#0f172a"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            )}
            {placedSymbol &&
              !['barline', 'double-barline', 'crescendo', 'diminuendo'].includes(placedSymbol) && (
                <text
                  x={dropZoneCoords.x + dropZoneCoords.w / 2}
                  y={dropZoneCoords.y + dropZoneCoords.h / 2 + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {pool.find((p) => p.symbol === placedSymbol)?.label ?? placedSymbol}
                </text>
              )}

            {!placedSymbol && (
              <text
                x={dropZoneCoords.x + dropZoneCoords.w / 2}
                y={dropZoneCoords.y + dropZoneCoords.h / 2 + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0284c7"
              >
                Drop Here
              </text>
            )}
          </svg>
        </div>
      </div>

      {/* Draggable / Tappable Symbol Choices */}
      <div>
        <p className="text-xs font-medium text-slate-500 mb-2">
          Drag a symbol onto the highlighted box (or tap to place it):
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {pool.map((item) => {
            const active = placedSymbol === item.symbol;
            return (
              <button
                key={item.symbol}
                type="button"
                disabled={submitted}
                draggable={!submitted}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/musical-symbol', item.symbol);
                }}
                onClick={() => handleSelectSymbol(item.symbol)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-grab active:cursor-grabbing ${
                  submitted
                    ? item.symbol === targetSymbol
                      ? 'bg-emerald-50 border-emerald-500'
                      : active
                        ? 'bg-rose-50 border-rose-500'
                        : 'bg-white border-slate-200 opacity-60'
                    : active
                      ? 'bg-sky-50 border-sky-500 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                }`}
              >
                <SymbolIllustration symbol={item.symbol} size="sm" />
                <span className="text-xs font-semibold text-slate-800 mt-1">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!placedSymbol}
            onClick={handleCheck}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
              placedSymbol
                ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer shadow-xs'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4" />
            Check Placement
          </button>
        </div>
      )}
    </div>
  );
};
