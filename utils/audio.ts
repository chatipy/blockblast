
export const SOUND_URLS = {
  TAP: 'https://cdn.pixabay.com/audio/2022/03/15/audio_7833324f4b.mp3',
  PLACE: 'https://www.soundjay.com/buttons/sounds/button-20.mp3',
  CLEAR: 'https://cdn.pixabay.com/audio/2021/08/04/audio_0625c15111.mp3',
  GAMEOVER: 'https://cdn.pixabay.com/audio/2021/08/04/audio_12b0c7443c.mp3',
  COMBO: 'https://cdn.pixabay.com/audio/2021/08/09/audio_650080644a.mp3'
};

class AudioManager {
  private muted: boolean = false;

  constructor() {
    const saved = localStorage.getItem('block_puzzle_muted');
    this.muted = saved === 'true';
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    localStorage.setItem('block_puzzle_muted', String(this.muted));
    return this.muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  play(url: string, volume: number = 0.5) {
    if (this.muted) return;
    const audio = new Audio(url);
    audio.volume = volume;
    audio.play().catch(() => {
      // Browsers often block audio until first user interaction
    });
  }
}

export const audioManager = new AudioManager();
