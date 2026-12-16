import { AudioDemoType, PitchName } from '../types/game';

const PITCH_FREQUENCIES: Record<PitchName, number> = {
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  G4: 392.0,
  'G#4': 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private scheduledTimeouts: number[] = [];

  setEnabled(value: boolean) {
    this.enabled = value;
    if (!value) {
      this.stopAllScheduled();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  stopAllScheduled() {
    this.scheduledTimeouts.forEach((id) => window.clearTimeout(id));
    this.scheduledTimeouts = [];
  }

  /**
   * Plays a warm acoustic-guitar-like plucked tone at the given frequency.
   */
  playGuitarTone(
    freq: number,
    durationSec = 0.7,
    volume = 0.25,
    articulation: 'normal' | 'staccato' | 'legato' = 'normal',
    delaySec = 0
  ) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const actualDuration =
      articulation === 'staccato'
        ? Math.min(0.16, durationSec * 0.3)
        : articulation === 'legato'
          ? durationSec * 1.15
          : durationSec;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Subtle second harmonic for plucked acoustic warmth
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.18, now);
    osc2Gain.gain.exponentialRampToValueAtTime(0.01, now + actualDuration * 0.7);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(650, now + actualDuration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + actualDuration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + actualDuration + 0.05);
    osc2.stop(now + actualDuration + 0.05);
  }

  playPitch(pitch: PitchName, durationSec = 0.75, volume = 0.28) {
    const freq = PITCH_FREQUENCIES[pitch];
    if (!freq) return;
    this.playGuitarTone(freq, durationSec, volume, 'normal', 0);
  }

  playSequence(pitches: PitchName[], stepSec = 0.34) {
    if (!this.enabled) return;
    pitches.forEach((p, idx) => {
      const freq = PITCH_FREQUENCIES[p];
      if (freq) {
        this.playGuitarTone(freq, stepSec * 1.1, 0.24, 'normal', idx * stepSec);
      }
    });
  }

  playTriad(pitches: PitchName[]) {
    if (!this.enabled) return;
    pitches.forEach((p, idx) => {
      const freq = PITCH_FREQUENCIES[p];
      if (freq) {
        this.playGuitarTone(freq, 1.1, 0.2, 'legato', idx * 0.07);
      }
    });
  }

  playDemo(demo: AudioDemoType) {
    if (!this.enabled) return;
    const notes: PitchName[] = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'];

    switch (demo) {
      case 'forte':
        ['C4', 'E4', 'G4', 'C5'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.45, 0.44, 'normal', i * 0.28);
        });
        break;
      case 'piano':
        ['C4', 'E4', 'G4', 'C5'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.5, 0.08, 'normal', i * 0.32);
        });
        break;
      case 'mezzo-forte':
        ['C4', 'E4', 'G4', 'C5'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.45, 0.28, 'normal', i * 0.3);
        });
        break;
      case 'mezzo-piano':
        ['C4', 'E4', 'G4', 'C5'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.45, 0.14, 'normal', i * 0.3);
        });
        break;
      case 'crescendo':
        notes.forEach((n, i) => {
          const vol = 0.06 + i * 0.075;
          this.playGuitarTone(PITCH_FREQUENCIES[n], 0.38, vol, 'normal', i * 0.26);
        });
        break;
      case 'diminuendo':
        notes.forEach((n, i) => {
          const vol = Math.max(0.05, 0.42 - i * 0.072);
          this.playGuitarTone(PITCH_FREQUENCIES[n], 0.38, vol, 'normal', i * 0.26);
        });
        break;
      case 'staccato':
        ['C4', 'E4', 'G4', 'E4', 'C4'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.35, 0.26, 'staccato', i * 0.3);
        });
        break;
      case 'legato':
        ['C4', 'D4', 'E4', 'F4', 'G4'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.42, 0.25, 'legato', i * 0.34);
        });
        break;
      case 'moderato':
        ['C4', 'E4', 'G4', 'E4', 'C4'].forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n as PitchName], 0.4, 0.25, 'normal', i * 0.42);
        });
        break;
      case 'ritenuto': {
        const ritOffsets = [0, 0.24, 0.5, 0.85, 1.32, 1.92];
        notes.forEach((n, i) => {
          this.playGuitarTone(PITCH_FREQUENCIES[n], 0.55, 0.25, 'normal', ritOffsets[i]);
        });
        break;
      }
    }
  }

  playClickSfx() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playCorrectSfx() {
    if (!this.enabled) return;
    // Bright C-E-G-C cheerful chime
    this.playGuitarTone(523.25, 0.22, 0.22, 'normal', 0);
    this.playGuitarTone(659.25, 0.24, 0.24, 'normal', 0.08);
    this.playGuitarTone(783.99, 0.35, 0.26, 'normal', 0.16);
  }

  playIncorrectSfx() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.linearRampToValueAtTime(175, now + 0.24);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playVictorySfx() {
    if (!this.enabled) return;
    const fanfare: [number, number][] = [
      [523.25, 0],
      [659.25, 0.11],
      [783.99, 0.22],
      [1046.5, 0.34],
    ];
    fanfare.forEach(([f, d]) => {
      this.playGuitarTone(f, 0.65, 0.24, 'legato', d);
    });
  }
}

export const soundEngine = new SoundEngine();
