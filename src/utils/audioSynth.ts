// Web Audio API Synthesizer for DJ GO Beats interactive preview track playback

class AudioBeatSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.8;
  private intervalId: number | null = null;
  private step: number = 0;
  private trackType: string = 'edm';
  private onBeatCallback: ((step: number, frequencies: number[]) => void) | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setOnBeat(cb: (step: number, frequencies: number[]) => void) {
    this.onBeatCallback = cb;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playTrack(type: string = 'edm') {
    this.initCtx();
    this.trackType = type;
    this.isPlaying = true;
    this.step = 0;

    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }

    // Determine BPM speed based on genre
    let bpm = 128;
    if (type === 'hiphop') bpm = 105;
    if (type === 'chill') bpm = 115;
    if (type === 'wedding') bpm = 122;
    if (type === 'house') bpm = 124;

    const intervalMs = (60 / bpm / 4) * 1000; // 16th notes

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.triggerStep();
    }, intervalMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  private triggerStep() {
    if (!this.ctx || this.isMuted) {
      if (this.onBeatCallback) {
        this.onBeatCallback(this.step, Array.from({ length: 8 }, () => Math.random() * 20));
      }
      this.step = (this.step + 1) % 16;
      return;
    }

    const t = this.ctx.currentTime;
    const vol = this.volume;
    const freqData: number[] = [];

    // Kick Drum (on steps 0, 4, 8, 12 for 4-on-the-floor, or 0, 6, 10 for hiphop)
    const is4Floor = this.trackType === 'edm' || this.trackType === 'house' || this.trackType === 'wedding';
    const isKick = is4Floor ? this.step % 4 === 0 : (this.step === 0 || this.step === 6 || this.step === 10);

    if (isKick) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(130, t);
      osc.frequency.exponentialRampToValueAtTime(0.01, t + 0.2);
      gain.gain.setValueAtTime(vol * 0.9, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);
      freqData.push(90, 85, 95);
    } else {
      freqData.push(10, 15, 12);
    }

    // Snare / Clap on steps 4 and 12
    if (this.step === 4 || this.step === 12) {
      const noise = this.ctx.createBufferSource();
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 1000;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol * 0.4, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(t);
      freqData.push(70, 80, 85);
    } else {
      freqData.push(20, 15, 25);
    }

    // Hi-Hat on every off beat (2, 6, 10, 14)
    if (this.step % 2 === 1) {
      const noise = this.ctx.createBufferSource();
      const bufferSize = this.ctx.sampleRate * 0.05;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 7000;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol * 0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(t);
      freqData.push(60, 90, 95);
    } else {
      freqData.push(30, 20, 25);
    }

    // Bass Synth melodic note
    if (this.step % 2 === 0) {
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = 'sawtooth';

      const notes = [110, 130.81, 146.83, 164.81]; // A2, C3, D3, E3
      const noteFreq = notes[(this.step / 2) % notes.length];
      bassOsc.frequency.setValueAtTime(noteFreq, t);

      bassGain.gain.setValueAtTime(vol * 0.25, t);
      bassGain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);

      const bassFilter = this.ctx.createBiquadFilter();
      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(1200, t);
      bassFilter.frequency.exponentialRampToValueAtTime(200, t + 0.18);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(this.ctx.destination);
      bassOsc.start(t);
      bassOsc.stop(t + 0.18);
    }

    // Send callback for UI visualizer
    if (this.onBeatCallback) {
      const synthVisualBars = [
        Math.floor(Math.random() * 40 + (isKick ? 50 : 20)),
        Math.floor(Math.random() * 50 + 30),
        Math.floor(Math.random() * 60 + 20),
        Math.floor(Math.random() * 80 + 10),
        Math.floor(Math.random() * 70 + 20),
        Math.floor(Math.random() * 90 + (this.step % 2 === 1 ? 10 : 30)),
        Math.floor(Math.random() * 50 + 40),
        Math.floor(Math.random() * 80 + 20),
      ];
      this.onBeatCallback(this.step, synthVisualBars);
    }

    this.step = (this.step + 1) % 16;
  }
}

export const synthPlayer = new AudioBeatSynthesizer();
