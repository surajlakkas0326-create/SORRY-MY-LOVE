import { useEffect, useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';

const SORRY_LINES = [
  'Dil Se Maaf Kar Do, Meri Jaan…',
  'I Hate Being The Reason Your Eyes Are Sad',
  'Every Single Heartbeat Whispers Sorry ∞',
  'All I Want Is To See You Smile Again'
];

const MOODS = [
  {
    id: 'angry',
    label: '😤 Full Gussa',
    reply: 'Chalo thik hai, jitna gussa karna hai kar lo—par mera haath mat chhodna. Main ghutno par baith kar sorry bol raha hoon 🥺'
  },
  {
    id: 'hurt',
    label: '🥺 Thoda Hurt',
    reply: 'Tumhari aankhon ki ek bhi udaasi meri galti hai. I promise main tumhe phir kabhi aise feel nahi hone dunga ❤️'
  },
  {
    id: 'quiet',
    label: '😒 Still Quiet',
    reply: 'Tumhari khamoshi sabse zyada dard deti hai… bas ek chhota sa "hmm" hi bol do na, meri jaan?'
  },
  {
    id: 'melting',
    label: '🫠 Pighal Rahi Hoon',
    reply: 'Sachii?! Bas ab ek pyaari si smile aur de do, meri poori duniya phir se roshan ho jayegi ✨∞'
  }
];

const TREATS = [
  'Dairy Milk Silk 🍫',
  'Late Night Ice Cream 🍨',
  '100 Tight Hugs 🤗',
  'Forehead Kisses Forever 💋',
  'Unlimited Listening + Zero Ego ❤️'
];

const FLOAT_TOKENS = ['Sorry ❤️', 'Maaf Kar Do 🥺', '🌹', 'Love You ∞', '🍫', 'Forgive Me?'];

export default function SorryAnimation({ onBurst }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [taps, setTaps] = useState(0);
  const [sorryCount, setSorryCount] = useState(1000);
  const [selectedMood, setSelectedMood] = useState(MOODS[0]);
  const [treatIdx, setTreatIdx] = useState(-1);
  const [floaters, setFloaters] = useState([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % SORRY_LINES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const progress = Math.min(100, taps * 20);
  const isHealed = progress >= 100;

  const spawnFloaters = (customToken) => {
    const batch = Array.from({ length: 6 }, (_, idx) => ({
      id: `${Date.now()}-${Math.random()}-${idx}`,
      label: idx === 0 && customToken ? customToken : FLOAT_TOKENS[(taps + idx) % FLOAT_TOKENS.length],
      left: 16 + Math.random() * 68,
      drift: (Math.random() - 0.5) * 90,
      delay: idx * 65
    }));
    setFloaters((prev) => [...prev.slice(-20), ...batch]);
  };

  const handleSorryTap = () => {
    const nextTaps = taps + 1;
    setTaps(nextTaps);
    setSorryCount((prev) => prev + 11);
    spawnFloaters();

    if (nextTaps === 5 && onBurst) {
      onBurst();
    }
  };

  const handleOfferTreat = () => {
    const nextIdx = (treatIdx + 1) % TREATS.length;
    const nextTaps = taps + 1;
    setTreatIdx(nextIdx);
    setTaps(nextTaps);
    setSorryCount((prev) => prev + 25);
    spawnFloaters(TREATS[nextIdx]);

    if (nextTaps === 5 && onBurst) {
      onBurst();
    }
  };

  return (
    <section id="sorry" className="section-block">
      <div className="container">
        <div className={`sorry-stage ${isHealed ? 'sorry-stage-healed' : ''}`}>
          {/* Soft Personal Photo Shadow Backdrop */}
          <div className="sorry-bg-photos" aria-hidden="true">
            <img src="/media/memory-09.jpg" alt="" className="sorry-bg-img sorry-bg-left" />
            <img src="/media/memory-05.jpg" alt="" className="sorry-bg-img sorry-bg-right" />
            <div className="sorry-bg-scrim" />
          </div>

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

          <div className="sorry-content-grid">
            {/* Left Visual Stage */}
            <div className="sorry-visual-col">
              <div className="sorry-counter-chip">
                <Heart size={13} fill="#ff648b" color="#ff648b" />
                <span>{sorryCount.toLocaleString()}+ Dil Se Sorries</span>
              </div>

              <button
                type="button"
                className="sorry-heart-stage"
                onClick={handleSorryTap}
                aria-label="Tap to send a sorry rose and heal the heart"
              >
                <span className="orbit-ring orbit-ring-outer" aria-hidden="true" />
                <span className="orbit-ring orbit-ring-inner" aria-hidden="true" />

                <svg className="sorry-heart-svg" viewBox="0 0 120 110" aria-hidden="true">
                  <defs>
                    <linearGradient id="sorryHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff82a5" />
                      <stop offset="55%" stopColor="#de3561" />
                      <stop offset="100%" stopColor="#f6d59e" />
                    </linearGradient>
                  </defs>
                  <path
                    className="heart-outline-path"
                    d="M60 98 C25 74 8 54 8 33 C8 17 21 6 36 6 C47 6 55 12 60 20 C65 12 73 6 84 6 C99 6 112 17 112 33 C112 54 95 74 60 98 Z"
                    fill="url(#sorryHeartGrad)"
                    fillOpacity={0.26 + (progress / 100) * 0.65}
                    stroke="url(#sorryHeartGrad)"
                    strokeWidth="3"
                  />
                  <path
                    className={`heart-mend-seam ${isHealed ? 'healed' : ''}`}
                    d="M60 21 L55 37 L64 51 L56 67 L61 84"
                    fill="none"
                    stroke="#f6d59e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="sorry-infinity-badge">∞</span>
              </button>

              {/* Animated Heartbeat ECG Line */}
              <svg className="sorry-ecg-svg" viewBox="0 0 280 42" aria-hidden="true">
                <path
                  className="sorry-ecg-path"
                  d="M0 21 L75 21 L88 21 L97 8 L108 35 L119 4 L130 32 L139 21 L168 21 L176 13 L184 21 L280 21"
                  fill="none"
                  stroke="#ff82a5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <p className="sorry-tap-caption">Tap the glowing heart anytime ✨</p>
            </div>

            {/* Right Interactive Story Column */}
            <div className="sorry-interactive-col">
              <p className="section-kicker" style={{ marginBottom: 6 }}>
                From Every Beat Of My Heart
              </p>

              <h2 className="sorry-kinetic-title" aria-label="I am So Sorry">
                I&apos;m <span className="sorry-shimmer-word">So Sorry</span>
              </h2>

              <p key={lineIdx} className="sorry-cycling-line">
                {SORRY_LINES[lineIdx]}
              </p>

              {/* Mood Selector */}
              <div className="sorry-mood-box">
                <p className="sorry-mood-heading">Abhi kitna naraj ho? Choose your mood:</p>
                <div className="sorry-mood-pills">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      className={`sorry-mood-pill ${selectedMood.id === mood.id ? 'active' : ''}`}
                      onClick={() => setSelectedMood(mood)}
                    >
                      {mood.label}
                    </button>
                  ))}
                </div>
                <p key={selectedMood.id} className="sorry-mood-reply">
                  {selectedMood.reply}
                </p>
              </div>

              {/* Healing Progress Meter */}
              <div className="sorry-meter-wrap">
                <div className="sorry-meter-labels">
                  <span>
                    {isHealed
                      ? 'Dil Pighal Gaya! Ab Ek Smile De Do 😊❤️'
                      : 'Heart Mending Progress'}
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="sorry-meter-track">
                  <div className="sorry-meter-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Interactive Action Buttons */}
              <div className="sorry-actions-row">
                <button type="button" className="btn-primary" onClick={handleSorryTap}>
                  {isHealed ? <Sparkles size={17} /> : <Heart size={17} fill="currentColor" />}
                  {isHealed ? 'Send Another Rose 🌹' : 'Send Sorry Rose 🌹'}
                </button>

                <button type="button" className="btn-secondary" onClick={handleOfferTreat}>
                  <Gift size={16} />
                  {treatIdx >= 0 ? `Bribe: ${TREATS[treatIdx]}` : 'Accept Peace Bribe 🍫'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
