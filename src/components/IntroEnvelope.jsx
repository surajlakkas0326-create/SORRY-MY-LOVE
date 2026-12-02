import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function IntroEnvelope({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleTrigger = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 520);
  };

  return (
    <div className={`intro-screen ${opening ? 'is-exiting' : ''}`}>
      {/* Soft Romantic Backdrop Photos */}
      <div className="intro-backdrop-photos" aria-hidden="true">
        <img src="/media/memory-24.jpg" alt="" className="intro-bg-photo intro-bg-left" />
        <img src="/media/memory-05.jpg" alt="" className="intro-bg-photo intro-bg-right" />
        <div className="intro-bg-vignette" />
      </div>

      {/* Floating Corner Polaroids Around Card */}
      <div className="intro-polaroids" aria-hidden="true">
        <figure className="intro-polaroid intro-p1">
          <img src="/media/memory-05.jpg" alt="" />
          <figcaption>Hold my hand ∞</figcaption>
        </figure>
        <figure className="intro-polaroid intro-p2">
          <img src="/media/memory-18.jpg" alt="" />
          <figcaption>Your smile ❤️</figcaption>
        </figure>
        <figure className="intro-polaroid intro-p3">
          <img src="/media/memory-24.jpg" alt="" />
          <figcaption>Forever us</figcaption>
        </figure>
        <figure className="intro-polaroid intro-p4">
          <img src="/media/memory-03.jpg" alt="" />
          <figcaption>Only you ✨</figcaption>
        </figure>
      </div>

      <div className="intro-card">
        <div className="intro-ribbon">
          <span>Duniya bhar ki khushiyan ek taraf, tumhari ek muskaan ek taraf ∞</span>
        </div>

        {/* Interactive Wax-Sealed Love Envelope */}
        <button
          type="button"
          className={`love-envelope ${opening ? 'open' : ''}`}
          onClick={handleTrigger}
          aria-label="Open sealed love letter"
        >
          <span className="envelope-glow" aria-hidden="true" />
          <div className="envelope-back" />
          <div className="envelope-letter-peek">
            <span>I&apos;m Sorry, Meri Jaan ∞</span>
          </div>
          <div className="envelope-pocket" />
          <div className="envelope-flap" />
          <div className="envelope-seal">
            <Heart size={20} fill="currentColor" />
          </div>
        </button>

        <p className="intro-kicker">A Little Piece Of My Heart</p>
        <h1 className="intro-title">
          For My <span className="intro-title-shimmer">Special One</span> ∞
        </h1>

        <div className="intro-divider" aria-hidden="true">
          <span />
          <Heart size={13} fill="#ff82a5" color="#ff82a5" />
          <span />
        </div>

        <p className="intro-subtitle">
          Mujhse galti hui aur tum naraj ho… par ek baar isse khol ke zaroor dekhna. I poured all my love into this, only for you.
        </p>

        <button type="button" className="btn-primary intro-cta" onClick={handleTrigger}>
          <Sparkles size={18} />
          {opening ? 'Opening My Heart…' : 'Open My Heart'}
        </button>

        <p className="intro-hint">Tap the envelope or button · Best with sound on ♫</p>
      </div>
    </div>
  );
}
