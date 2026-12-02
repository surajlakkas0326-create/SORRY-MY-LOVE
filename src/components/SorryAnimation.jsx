import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { melody } from '../utils/audio';

const SORRY_LINES = [
  'Dil Se Maaf Kar Do, Meri Jaan…',
  'I Hate Being The Reason Your Eyes Are Sad',
  'Every Single Heartbeat Whispers Sorry ∞',
  'All I Want Is To See You Smile Again'
];

const FLOAT_TOKENS = ['Sorry ❤️', 'Maaf Kar Do 🥺', '🌹', 'Love You ∞', '💖', 'Forgive Me?'];

export default function SorryAnimation({ onBurst }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [taps, setTaps] = useState(0);
  const [floaters, setFloaters] = useState([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % SORRY_LINES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const progress = Math.min(100, taps * 20);
  const isHealed = progress >= 100;

  const handleSorryTap = () => {
    setTaps((prev) => prev + 1);

    // Play a soft ascending chime note
    const notes = [392.0, 440.0, 493.88, 523.25, 659.25];
    melody.playTone(notes[taps % notes.length], 1.2, 0.05);

    // Spawn 5 floating particles around the heart
    const batch = Array.from({ length: 5 }, (_, idx) => ({
      id: `${Date.now()}-${Math.random()}-${idx}`,
      label: FLOAT_TOKENS[(taps + idx) % FLOAT_TOKENS.length],
      left: 26 + Math.random() * 48,
      drift: (Math.random() - 0.5) * 70,
      delay: idx * 70
    }));

    setFloaters((prev) => [...prev.slice(-18), ...batch]);

    if (taps + 1 === 5 && onBurst) {
      melody.playChimeBurst();
      onBurst();
    }
  };

  return (
    <section id="sorry" className="section-block">
      <div className="container">
        <div className={`sorry-stage ${isHealed ? 'sorry-stage-healed' : ''}`}>
          {/* Floating sorry tokens */}
          <div className="sorry-float-layer" aria-hidden="true">
            {floaters.map((f) => (
              <span
                key={f.id}
                className="sorry-floater"
                style={{
                  left: `${f.left}%`,
                  '--drift': `${f.drift}px`,
                  animationDelay: `${f.delay}ms`
                }}
              >
                {f.label}
              </span>
            ))}
          </div>

          <p className="section-kicker">From Every Beat Of My Heart</p>

          {/* Animated Orbiting Heart Emblem */}
          <button
            type="button"
            className="sorry-heart-stage"
            onClick={handleSorryTap}
            aria-label="Tap to send a sorry rose and heal the heart"
          >
            <span className="orbit-ring orbit-ring-outer" aria-hidden="true" />
            <span className="orbit-ring orbit-ring-inner" aria-hidden="true" />

            <svg
              className="sorry-heart-svg"
              viewBox="0 0 120 110"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sorryHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff7597" />
                  <stop offset="55%" stopColor="#d93b60" />
                  <stop offset="100%" stopColor="#f2cf97" />
                </linearGradient>
              </defs>
              <path
                className="heart-outline-path"
                d="M60 98 C25 74 8 54 8 33 C8 17 21 6 36 6 C47 6 55 12 60 20 C65 12 73 6 84 6 C99 6 112 17 112 33 C112 54 95 74 60 98 Z"
                fill="url(#sorryHeartGrad)"
                fillOpacity={0.22 + (progress / 100) * 0.65}
                stroke="url(#sorryHeartGrad)"
                strokeWidth="3"
              />
              {/* Golden healing stitch line */}
              <path
                className={`heart-mend-seam ${isHealed ? 'healed' : ''}`}
                d="M60 21 L55 37 L64 51 L56 67 L61 84"
                fill="none"
                stroke="#f2cf97"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="sorry-infinity-badge">∞</span>
          </button>

          {/* Kinetic Shimmer Typography */}
          <h2 className="sorry-kinetic-title" aria-label="I am Sorry">
            <span>I&apos;m</span>{' '}
            <span className="sorry-shimmer-word">So Sorry</span>
          </h2>

          <p key={lineIdx} className="sorry-cycling-line">
            {SORRY_LINES[lineIdx]}
          </p>

          {/* Healing Progress Meter */}
          <div className="sorry-meter-wrap">
            <div className="sorry-meter-labels">
              <span>{isHealed ? 'Heart Glowing With Love ❤️' : 'Tap the heart to melt my sorry'}</span>
              <span>{progress}%</span>
            </div>
            <div className="sorry-meter-track">
              <div className="sorry-meter-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <button type="button" className="btn-primary" onClick={handleSorryTap}>
            {isHealed ? <Sparkles size={18} /> : <Heart size={18} fill="currentColor" />}
            {isHealed ? 'Send Another Sorry Rose 🌹' : 'Tap To Feel My Sorry 🌹'}
          </button>
        </div>
      </div>
    </section>
  );
}
