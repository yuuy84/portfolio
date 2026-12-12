class SaoAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private unlocked = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlockAndEnable(enable = true): boolean {
    this.unlocked = true;
    this.enabled = enable;
    this.ensureContext();
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.unlocked) {
      return this.unlockAndEnable(true);
    }
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.playConfirm();
    }
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType, gainVal: number, delay = 0, slideTo?: number): void {
    if (!this.enabled || !this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playHover(): void {
    this.playTone(1320, 0.045, 'sine', 0.03);
  }

  public playPanelOpen(): void {
    this.playTone(880, 0.09, 'triangle', 0.05, 0, 1320);
    this.playTone(1760, 0.12, 'sine', 0.035, 0.04);
  }

  public playConfirm(): void {
    this.playTone(987.77, 0.08, 'triangle', 0.055, 0);
    this.playTone(1318.51, 0.14, 'sine', 0.05, 0.06);
  }

  public playLinkStart(): void {
    this.playTone(440, 0.18, 'sine', 0.05, 0, 880);
    this.playTone(660, 0.2, 'triangle', 0.045, 0.1, 1320);
    this.playTone(1760, 0.28, 'sine', 0.04, 0.2);
  }

  public playClose(): void {
    this.playTone(960, 0.09, 'sine', 0.04, 0, 520);
  }
}

export const saoAudio = new SaoAudioEngine();
