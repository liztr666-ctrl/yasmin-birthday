// Soft Acoustic-Modeled Romantic Piano Waltz (Web Audio API)
// Warm, dreamy 3/4 ballad with real stereo convolution hall reverb,
// soft felt-hammer harmonic partials (pure sine partials — no harsh synth waves),
// and low intimate volume. Starts strictly on user interaction.

interface PianoNote {
  beatOffset: number;
  freq: number;
  durationBeats: number;
  velocity: number;
  isShimmer?: boolean;
}

const BPM = 68;
const BEAT_SEC = 60 / BPM;
const LOOP_BEATS = 24; // 8 bars in 3/4 waltz time

// Sweeping romantic 3/4 waltz in Eb Major (Ebmaj7 -> Cm9 -> Abmaj7 -> Bb7sus4/Bb)
const DISNEY_WALTZ_NOTES: PianoNote[] = [
  // Bar 1: Ebmaj7 (beats 0..3)
  { beatOffset: 0.0, freq: 155.56, durationBeats: 2.8, velocity: 0.44 }, // Eb3
  { beatOffset: 1.0, freq: 233.08, durationBeats: 1.9, velocity: 0.34 }, // Bb3
  { beatOffset: 2.0, freq: 293.66, durationBeats: 1.4, velocity: 0.36 }, // D4
  { beatOffset: 0.0, freq: 466.16, durationBeats: 1.9, velocity: 0.62 }, // Bb4 (melody)
  { beatOffset: 2.0, freq: 587.33, durationBeats: 1.2, velocity: 0.58 }, // D5

  // Bar 2: Ebmaj7 -> G5 -> F5 (beats 3..6)
  { beatOffset: 3.0, freq: 155.56, durationBeats: 2.8, velocity: 0.42 }, // Eb3
  { beatOffset: 4.0, freq: 233.08, durationBeats: 1.9, velocity: 0.34 }, // Bb3
  { beatOffset: 5.0, freq: 311.13, durationBeats: 1.4, velocity: 0.36 }, // Eb4
  { beatOffset: 3.0, freq: 783.99, durationBeats: 2.0, velocity: 0.68 }, // G5 (melody)
  { beatOffset: 5.0, freq: 698.46, durationBeats: 1.3, velocity: 0.60 }, // F5
  { beatOffset: 3.0, freq: 1567.98, durationBeats: 1.8, velocity: 0.16, isShimmer: true }, // G6 light touch

  // Bar 3: Cm9 (beats 6..9)
  { beatOffset: 6.0, freq: 130.81, durationBeats: 2.8, velocity: 0.45 }, // C3
  { beatOffset: 7.0, freq: 196.00, durationBeats: 1.9, velocity: 0.34 }, // G3
  { beatOffset: 8.0, freq: 293.66, durationBeats: 1.4, velocity: 0.36 }, // D4
  { beatOffset: 6.0, freq: 622.25, durationBeats: 2.1, velocity: 0.66 }, // Eb5 (melody)
  { beatOffset: 8.0, freq: 587.33, durationBeats: 1.2, velocity: 0.56 }, // D5

  // Bar 4: Cm7 -> Bb4 (beats 9..12)
  { beatOffset: 9.0, freq: 130.81, durationBeats: 2.8, velocity: 0.42 }, // C3
  { beatOffset: 10.0, freq: 233.08, durationBeats: 1.9, velocity: 0.34 }, // Bb3
  { beatOffset: 11.0, freq: 311.13, durationBeats: 1.4, velocity: 0.35 }, // Eb4
  { beatOffset: 9.0, freq: 523.25, durationBeats: 2.0, velocity: 0.62 }, // C5 (melody)
  { beatOffset: 11.0, freq: 466.16, durationBeats: 1.4, velocity: 0.54 }, // Bb4

  // Bar 5: Abmaj7 (beats 12..15)
  { beatOffset: 12.0, freq: 103.83, durationBeats: 2.8, velocity: 0.46 }, // Ab2
  { beatOffset: 13.0, freq: 207.65, durationBeats: 1.9, velocity: 0.34 }, // Ab3
  { beatOffset: 14.0, freq: 311.13, durationBeats: 1.4, velocity: 0.36 }, // Eb4
  { beatOffset: 12.0, freq: 622.25, durationBeats: 1.9, velocity: 0.64 }, // Eb5 (melody)
  { beatOffset: 14.0, freq: 698.46, durationBeats: 1.3, velocity: 0.64 }, // F5

  // Bar 6: Abmaj7 -> G5 -> Eb5 (beats 15..18)
  { beatOffset: 15.0, freq: 103.83, durationBeats: 2.8, velocity: 0.42 }, // Ab2
  { beatOffset: 16.0, freq: 207.65, durationBeats: 1.9, velocity: 0.34 }, // Ab3
  { beatOffset: 17.0, freq: 261.63, durationBeats: 1.4, velocity: 0.36 }, // C4
  { beatOffset: 15.0, freq: 783.99, durationBeats: 2.0, velocity: 0.66 }, // G5 (melody)
  { beatOffset: 17.0, freq: 622.25, durationBeats: 1.3, velocity: 0.56 }, // Eb5
  { beatOffset: 15.0, freq: 1567.98, durationBeats: 1.8, velocity: 0.14, isShimmer: true },

  // Bar 7: Fm9 (beats 18..21)
  { beatOffset: 18.0, freq: 174.61, durationBeats: 2.8, velocity: 0.42 }, // F3
  { beatOffset: 19.0, freq: 261.63, durationBeats: 1.9, velocity: 0.34 }, // C4
  { beatOffset: 20.0, freq: 311.13, durationBeats: 1.4, velocity: 0.35 }, // Eb4
  { beatOffset: 18.0, freq: 587.33, durationBeats: 1.9, velocity: 0.62 }, // D5 (melody)
  { beatOffset: 20.0, freq: 523.25, durationBeats: 1.3, velocity: 0.56 }, // C5

  // Bar 8: Bb7sus4 -> Bb7 (beats 21..24)
  { beatOffset: 21.0, freq: 116.54, durationBeats: 2.8, velocity: 0.44 }, // Bb2
  { beatOffset: 22.0, freq: 233.08, durationBeats: 1.9, velocity: 0.34 }, // Bb3
  { beatOffset: 23.0, freq: 293.66, durationBeats: 1.4, velocity: 0.35 }, // D4
  { beatOffset: 21.0, freq: 466.16, durationBeats: 1.8, velocity: 0.58 }, // Bb4 (melody)
  { beatOffset: 22.5, freq: 523.25, durationBeats: 1.2, velocity: 0.52 }, // C5
  { beatOffset: 23.25, freq: 587.33, durationBeats: 1.1, velocity: 0.54 }, // D5
];

class GentlePianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pianoBus: GainNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private nextLoopStartTime = 0;

  private createWarmHallImpulse(ctx: AudioContext, durationSec = 2.4): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Smooth exponential decay with gentle low-pass smoothing for warm wood/hall tone
        const env = Math.pow(1 - t, 2.8) * (1 - Math.exp(-i / (sampleRate * 0.025)));
        const white = Math.random() * 2 - 1;
        prev = prev * 0.72 + white * 0.28;
        data[i] = prev * env * 0.45;
      }
    }
    return impulse;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      this.pianoBus = this.ctx.createGain();
      this.pianoBus.gain.setValueAtTime(0.9, this.ctx.currentTime);

      // Warm global low-pass filter to ensure zero harsh electronic highs
      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.setValueAtTime(1450, this.ctx.currentTime);
      warmthFilter.Q.setValueAtTime(0.4, this.ctx.currentTime);

      // Natural stereo concert hall convolution reverb
      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.createWarmHallImpulse(this.ctx, 2.3);

      const dryGain = this.ctx.createGain();
      dryGain.gain.setValueAtTime(0.62, this.ctx.currentTime);

      const wetGain = this.ctx.createGain();
      wetGain.gain.setValueAtTime(0.42, this.ctx.currentTime);

      this.pianoBus.connect(warmthFilter);
      warmthFilter.connect(dryGain);
      warmthFilter.connect(convolver);
      convolver.connect(wetGain);

      dryGain.connect(this.masterGain);
      wetGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  private scheduleAcousticPianoNote(note: PianoNote, startTime: number) {
    if (!this.ctx || !this.pianoBus) return;

    const dur = note.durationBeats * BEAT_SEC;

    if (note.isShimmer) {
      // Very light celesta-like harmonic whisper
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, startTime);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(0.028 * note.velocity, startTime + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(g);
      g.connect(this.pianoBus);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.06);
      return;
    }

    // Dual-string pure sine partials for warm felt-hammer grand piano timbre
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(note.freq, startTime);

    const osc1Detune = this.ctx.createOscillator();
    osc1Detune.type = 'sine';
    osc1Detune.frequency.setValueAtTime(note.freq, startTime);
    osc1Detune.detune.setValueAtTime(1.4, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(note.freq * 2, startTime);

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(note.freq * 3, startTime);

    // Natural piano harmonic envelope: upper partials decay much faster than fundamental
    const h2Gain = this.ctx.createGain();
    h2Gain.gain.setValueAtTime(0.26, startTime);
    h2Gain.gain.exponentialRampToValueAtTime(0.02, startTime + Math.min(dur * 0.5, 0.9));

    const h3Gain = this.ctx.createGain();
    h3Gain.gain.setValueAtTime(0.075, startTime);
    h3Gain.gain.exponentialRampToValueAtTime(0.004, startTime + Math.min(dur * 0.28, 0.45));

    const noteGain = this.ctx.createGain();
    const peak = 0.095 * note.velocity;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    // Soft felt hammer rise (~22ms)
    noteGain.gain.linearRampToValueAtTime(peak, startTime + 0.022);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.48, startTime + dur * 0.38);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    const detuneGain = this.ctx.createGain();
    detuneGain.gain.setValueAtTime(0.45, startTime);

    osc1.connect(noteGain);
    osc1Detune.connect(detuneGain);
    detuneGain.connect(noteGain);
    osc2.connect(h2Gain);
    h2Gain.connect(noteGain);
    osc3.connect(h3Gain);
    h3Gain.connect(noteGain);

    noteGain.connect(this.pianoBus);

    osc1.start(startTime);
    osc1Detune.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);

    osc1.stop(startTime + dur + 0.08);
    osc1Detune.stop(startTime + dur + 0.08);
    osc2.stop(startTime + dur + 0.08);
    osc3.stop(startTime + dur + 0.08);
  }

  private scheduleLoop = () => {
    if (!this.isPlaying || !this.ctx) return;

    const lookAhead = 0.9;
    const loopSec = LOOP_BEATS * BEAT_SEC;

    while (this.nextLoopStartTime < this.ctx.currentTime + lookAhead + loopSec * 0.5) {
      for (const item of DISNEY_WALTZ_NOTES) {
        const noteTime = this.nextLoopStartTime + item.beatOffset * BEAT_SEC;
        if (noteTime >= this.ctx.currentTime - 0.05) {
          this.scheduleAcousticPianoNote(item, noteTime);
        }
      }
      this.nextLoopStartTime += loopSec;
    }

    this.timerId = window.setTimeout(this.scheduleLoop, 1500);
  };

  /**
   * Starts the soft piano music strictly on visitor interaction.
   * Never restarts if already playing.
   */
  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state !== 'running') {
      try {
        const silentBuffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = silentBuffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch {
        // Ignore if not supported
      }
      void ctx.resume();
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    // Low, gentle birthday-atmosphere volume
    this.masterGain.gain.linearRampToValueAtTime(0.42, now + 1.1);

    this.nextLoopStartTime = now + 0.1;
    this.scheduleLoop();
    return true;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.65);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const gentleMusic = new GentlePianoEngine();
