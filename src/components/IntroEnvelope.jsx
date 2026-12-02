import { Heart, Sparkles } from 'lucide-react';

export default function IntroEnvelope({ onOpen }) {
  return (
    <div className="intro-screen">
      <div className="intro-backdrop-photos" aria-hidden="true">
        <img src="/media/memory-24.jpg" alt="" className="intro-bg-photo intro-bg-left" />
        <img src="/media/memory-05.jpg" alt="" className="intro-bg-photo intro-bg-right" />
        <div className="intro-bg-vignette" />
      </div>

      <div className="intro-card">
        <div className="intro-ribbon">
          <span>Every heartbeat leads back to you ∞</span>
        </div>

        <div className="envelope-stage" aria-hidden="true">
          <span className="envelope-halo envelope-halo-outer" />
          <span className="envelope-halo envelope-halo-inner" />
          <div className="envelope-emblem">
            <Heart size={42} fill="currentColor" />
          </div>
        </div>

        <p className="intro-kicker">A Little Piece Of My Heart</p>
        <h1 className="intro-title">
          For My <span>Special One</span> ∞
        </h1>
        <p className="intro-subtitle">
          Mujhse galti hui aur tum naraj ho… par ek baar isse khol ke zaroor dekhna. I poured all my love into this, only for you.
        </p>

        <button type="button" className="btn-primary intro-cta" onClick={onOpen}>
          <Sparkles size={18} />
          Open My Heart
        </button>

        <p className="intro-hint">Best experienced with sound on ♫</p>
      </div>
    </div>
  );
}
