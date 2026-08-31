/**
 * Garden Romance Audio Synthesizer
 * Generates an ethereal, romantic acoustic piano & harp chord melody using Web Audio API.
 * Ensures instant, reliable playback without external asset dependency or CORS blocks.
 */

class RomanticGardenAudio {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timerId: number | null = null;
  private currentStep: number = 0;
  private gainNode: GainNode | null = null;

  // Romantic Pentatonic/Major 7th Chord Progression in D Major / F# Minor (Romantic, warm, warm acoustic vibe)
  // Dmaj9 -> Bm9 -> Gmaj7 -> Asus4 -> A
  private readonly chords: number[][] = [
    // Dmaj9 (D3, F#3, A3, C#4, E4, A4)
    [146.83, 185.0, 220.0, 277.18, 329.63, 440.0],
    // F#m7 (F#3, A3, C#4, E4, F#4)
    [185.0, 220.0, 277.18, 329.63, 369.99, 440.0],
    // Gmaj9 (G3, B3, D4, F#4, A4, D5)
    [196.0, 246.94, 293.66, 369.99, 440.0, 587.33],
    // Bm7 (B2, D3, F#3, A3, D4, F#4)
    [123.47, 146.83, 185.0, 220.0, 293.66, 369.99],
    // Gmaj7 (G2, D3, G3, B3, D4, F#4)
    [98.0, 146.83, 196.0, 246.94, 293.66, 369.99],
    // Asus4 to A (A2, E3, A3, D4, E4, C#5)
    [110.0, 164.81, 220.0, 293.66, 329.63, 554.37],
  ];

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);
    }
  }

  public async play(): Promise<boolean> {
    try {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.isPlaying) return true;
      this.isPlaying = true;
      this.scheduleNextNote();
      return true;
    } catch {
      return false;
    }
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }

  private playTone(freq: number, timeOffset: number, duration: number = 2.4, isRoot: boolean = false) {
    if (!this.ctx || !this.gainNode) return;
    const t = this.ctx.currentTime + timeOffset;

    // Dual oscillator for rich warm acoustic bell/chime timbre
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc1.type = isRoot ? 'sine' : 'triangle';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(freq, t);
    osc2.frequency.setValueAtTime(freq * 2.002, t); // subtle celestial chorus

    const peakVol = isRoot ? 0.22 : 0.14;
    noteGain.gain.setValueAtTime(0.0001, t);
    noteGain.gain.exponentialRampToValueAtTime(peakVol, t + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(peakVol * 0.4, t + 0.5);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration + 0.1);
    osc2.stop(t + duration + 0.1);
  }

  private scheduleNextNote = () => {
    if (!this.isPlaying || !this.ctx) return;

    const chordIndex = Math.floor(this.currentStep / 8) % this.chords.length;
    const noteIndex = this.currentStep % 8;
    const currentChord = this.chords[chordIndex];

    // Arpeggiate notes in chord gracefully
    if (noteIndex === 0) {
      // Root deep bass tone
      this.playTone(currentChord[0], 0, 3.5, true);
      this.playTone(currentChord[1] || currentChord[0] * 1.5, 0.08, 2.5);
    } else if (noteIndex === 2) {
      this.playTone(currentChord[2] || currentChord[1], 0, 2.2);
    } else if (noteIndex === 4) {
      this.playTone(currentChord[3] || currentChord[2], 0, 2.2);
    } else if (noteIndex === 6) {
      this.playTone(currentChord[4] || currentChord[1], 0, 2.0);
    } else if (noteIndex === 7 && currentChord.length > 5) {
      this.playTone(currentChord[5], 0, 1.8);
    }

    this.currentStep++;
    // Tempo approx 72 BPM arpeggiated 8th notes (approx 416ms per step)
    this.timerId = window.setTimeout(this.scheduleNextNote, 420);
  };
}

export const romanticAudio = new RomanticGardenAudio();
