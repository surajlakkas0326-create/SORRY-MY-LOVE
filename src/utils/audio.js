// Plays the user's romantic song (/media/love-song.mp3)
class SongPlayer {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
  }

  ensureAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio('/media/love-song.mp3');
      this.audio.loop = true;
      this.audio.volume = 0.78;
      this.audio.preload = 'auto';
    }
    return this.audio;
  }

  start() {
    const audio = this.ensureAudio();
    if (!audio) return;
    this.isPlaying = true;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.isPlaying = false;
      });
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  // Kept as no-ops so interactive taps don't play extra synthesized tones over the song
  playTone() {}

  playChimeBurst() {}
}

export const melody = new SongPlayer();
