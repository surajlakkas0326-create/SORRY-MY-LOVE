import { useState } from 'react';
import { ArrowDown, Heart, Music, VolumeX } from 'lucide-react';
import PetalCanvas from './components/PetalCanvas';
import IntroEnvelope from './components/IntroEnvelope';
import SorryAnimation from './components/SorryAnimation';
import ApologyLetter from './components/ApologyLetter';
import SecondLoveLetter from './components/SecondLoveLetter';
import MemoryGallery from './components/MemoryGallery';
import EmotionalHeartbeats from './components/EmotionalHeartbeats';
import ForgivenessFinale from './components/ForgivenessFinale';
import { melody } from './utils/audio';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);

  const handleOpenHeart = () => {
    setOpened(true);
    melody.start();
    setMusicOn(true);
  };

  const toggleMusic = () => {
    const playing = melody.toggle();
    setMusicOn(playing);
  };

  const triggerCelebration = () => {
    setCelebrationCount((prev) => prev + 1);
  };

  return (
    <>
      <PetalCanvas celebrationTrigger={celebrationCount} />

      <div className="app-shell">
        {!opened ? (
          <IntroEnvelope onOpen={handleOpenHeart} />
        ) : (
          <>
            <header className="floating-topbar">
              <a href="#top" className="brand-mark" style={{ textDecoration: 'none' }}>
                <Heart size={18} fill="#d93b60" color="#d93b60" />
                <span>My Special One ∞</span>
              </a>

              <nav className="nav-links" aria-label="Section navigation">
                <a href="#sorry">I&apos;m Sorry</a>
                <a href="#letter">My Letter</a>
                <a href="#memories">Our Memories</a>
                <a href="#heartbeats">6 Heartbeats</a>
                <a href="#forgive">Forgive Me?</a>
              </nav>

              <button
                type="button"
                className="music-pill"
                onClick={toggleMusic}
                aria-label={musicOn ? 'Pause romantic song' : 'Play romantic song'}
              >
                {musicOn ? (
                  <>
                    <span className="pulse-dot" />
                    <Music size={15} />
                    <span>Song On</span>
                  </>
                ) : (
                  <>
                    <VolumeX size={15} />
                    <span>Play Song</span>
                  </>
                )}
              </button>
            </header>

            <main id="top">
              {/* Hero Section */}
              <section className="hero-section">
                <div className="hero-ambient-glow" aria-hidden="true" />
                <div className="container hero-grid">
                  <div className="hero-copy">
                    <span className="hero-badge">
                      <Heart size={14} fill="currentColor" />
                      I&apos;m Sorry, Meri Jaan ∞
                    </span>
                    <h1 className="hero-title">
                      You Mean <em>More Than Everything</em> To Me
                    </h1>
                    <p className="hero-quote-line">
                      &ldquo;Meri har khushi, har dua, aur har kal sirf tumse juda hai…&rdquo;
                    </p>
                    <p className="hero-desc">
                      Mujhe pata hai tum mujhse bahut naraj ho, aur iska mujhe dil se afsos hai.
                      I never want to be the reason your smile fades. Every photo here is a reminder of
                      how magical life becomes when you are happy with me.
                    </p>
                    <div className="hero-actions">
                      <a href="#letter" className="btn-primary" style={{ textDecoration: 'none' }}>
                        Read My Heart
                        <ArrowDown size={17} />
                      </a>
                      <a href="#memories" className="btn-secondary" style={{ textDecoration: 'none' }}>
                        See Our Memories (25+1)
                      </a>
                    </div>
                  </div>

                  <div className="hero-photo-stack">
                    <div className="hero-halo-ring" aria-hidden="true" />
                    <div className="hero-frame-topmini" aria-hidden="true">
                      <img src="/media/memory-24.jpg" alt="" />
                      <span>Always ∞</span>
                    </div>
                    <div className="hero-frame-main">
                      <img
                        src="/media/memory-05.jpg"
                        alt="Holding your hand forever"
                      />
                      <span className="hero-frame-caption">Never letting go ∞</span>
                    </div>
                    <div className="hero-frame-mini">
                      <img
                        src="/media/memory-18.jpg"
                        alt="Our happiest smile together"
                      />
                      <span className="hero-mini-caption">My World ❤️</span>
                    </div>
                  </div>
                </div>
              </section>

              <SorryAnimation onBurst={triggerCelebration} />
              <ApologyLetter />
              <SecondLoveLetter />
              <MemoryGallery />
              <EmotionalHeartbeats onAllOpened={triggerCelebration} />
              <ForgivenessFinale onCelebrate={triggerCelebration} />
            </main>

            <footer className="footer-note">
              Made with all my heart, endless love, and a million sorries—only for you ∞ ❤️
            </footer>
          </>
        )}
      </div>
    </>
  );
}
