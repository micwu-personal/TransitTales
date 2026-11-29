import type { Stop } from './catalog';

export const noteNames = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
export const noteName = (note: number) => `${noteNames[note % 12]}${Math.floor(note / 12) - 1}`;
export const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);
const voices = {
  pluck: { wave: 'triangle', attack: .008, partial: 2.02, mix: .28, length: .29 },
  flute: { wave: 'sine', attack: .06, partial: 2, mix: .19, length: .46 },
  keys: { wave: 'sine', attack: .012, partial: 2, mix: .55, length: .48 },
  brass: { wave: 'triangle', attack: .04, partial: 3, mix: .32, length: .39 },
} as const;

export class AtlasAudio {
  private context?: AudioContext;
  private output?: GainNode;
  private active = new Set<OscillatorNode>();
  private generation = 0;
  private volume = .7;

  setVolume(volume: number) {
    this.volume = volume;
    if (this.output && this.context) this.output.gain.setTargetAtTime(volume, this.context.currentTime, .025);
  }

  stop() {
    this.generation++;
    for (const oscillator of this.active) oscillator.stop();
    this.active.clear();
  }

  async play(notes: readonly number[], voice: Stop['voice'], step = .37) {
    const generation = this.generation;
    const Audio = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) throw new Error('Web Audio unavailable');
    if (!this.context) {
      this.context = new Audio();
      this.output = this.context.createGain();
      this.output.gain.value = this.volume;
      this.output.connect(this.context.destination);
    }
    const context = this.context;
    if (context.state !== 'running') await context.resume();
    if (this.generation !== generation) return;
    const timbre = voices[voice];
    const start = context.currentTime + .018;
    notes.forEach((note, i) => {
      const at = start + i * step;
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(.001, at);
      envelope.gain.exponentialRampToValueAtTime(.21, at + timbre.attack);
      envelope.gain.exponentialRampToValueAtTime(.001, at + timbre.length);
      envelope.connect(this.output!);
      let remaining = 2;
      [1, timbre.partial].forEach((ratio, j) => {
        const oscillator = context.createOscillator();
        const level = context.createGain();
        oscillator.type = j ? 'sine' : timbre.wave;
        oscillator.frequency.value = frequency(note) * ratio;
        level.gain.value = j ? timbre.mix : 1;
        oscillator.connect(level);
        level.connect(envelope);
        this.active.add(oscillator);
        oscillator.onended = () => {
          this.active.delete(oscillator);
          oscillator.disconnect();
          level.disconnect();
          if (--remaining === 0) envelope.disconnect();
        };
        oscillator.start(at);
        oscillator.stop(at + timbre.length + .01);
      });
    });
  }
}
