/**
 * Garden Romance Audio Player
 * Plays local background music while keeping
 * the existing romanticAudio API unchanged.
 */

class RomanticGardenAudio {
  private audioElement: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;

  public init() {
  if (!this.audioElement) {
    this.audioElement = new Audio('/music/sound wedding.mp3');

    this.audioElement.loop = true;
    this.audioElement.volume = 0.35;

    this.audioElement.addEventListener('ended', () => {
      this.isPlaying = false;
    });
  }
}

  public async play(): Promise<boolean> {
    try {
      this.init();

      if (!this.audioElement) {
        return false;
      }

      await this.audioElement.play();
      this.isPlaying = true;

      return true;
    } catch (error) {
      console.error('Audio gagal diputar:', error);
      this.isPlaying = false;

      return false;
    }
  }

  public pause() {
    if (!this.audioElement) return;

    this.audioElement.pause();
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    }

    this.play();
    return true;
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }
}

export const romanticAudio = new RomanticGardenAudio();