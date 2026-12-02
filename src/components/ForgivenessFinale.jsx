import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { melody } from '../utils/audio';

const PLEAS = [
  'Sach mein bahut bada wala sorry… ek chance toh banta hai na? 🥺',
  'Meri jaan, tumhare bina dil bilkul udaas hai… please maaf kar do na? 💔➡️❤️',
  'Chocolate, ice cream, tightest hug—jo bologi wo sab done! Bas gussa chhod do! 🍫🤗',
  'Okay I promise extra cuddles + zero attitude forever! Ab toh maan jao? 😭❤️'
];

export default function ForgivenessFinale({ onCelebrate }) {
  const [pleaStep, setPleaStep] = useState(0);
  const [forgiven, setForgiven] = useState(false);
  const [hugCount, setHugCount] = useState(1);

  const handleStillAngry = () => {
    setPleaStep((prev) => Math.min(prev + 1, PLEAS.length));
  };

  const handleForgive = () => {
    setForgiven(true);
    melody.playChimeBurst();
    onCelebrate();
  };

  const sendHug = () => {
    setHugCount((prev) => prev + 1);
    onCelebrate();
  };

  return (
    <section id="forgive" className="section-block">
      <div className="container">
        <div className="finale-card">
          <p className="section-kicker">One Final Question</p>
          <h2 className="section-title">Will You Forgive Your Idiot? ❤️</h2>

          {!forgiven ? (
            <>
              <p className="section-subtitle" style={{ maxWidth: 560, margin: '0 auto' }}>
                I love you more than my pride, more than my words, and more than anything else in this world.
              </p>

              <p className="finale-plea">
                {pleaStep > 0 ? PLEAS[pleaStep - 1] : 'Waiting for your sweet little smile… ∞'}
              </p>

              <div className="finale-buttons">
                <button
                  type="button"
                  className="btn-primary"
                  style={{
                    transform: `scale(${1 + pleaStep * 0.06})`,
                    transition: 'transform 0.25s ease'
                  }}
                  onClick={handleForgive}
                >
                  <Heart size={18} fill="currentColor" />
                  Yes, I Forgive You ❤️
                </button>

                {pleaStep < PLEAS.length && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleStillAngry}
                  >
                    Still Thoda Naraj 😤
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="forgiven-banner">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#f2cf97',
                  fontWeight: 600,
                  marginBottom: 10
                }}
              >
                <Sparkles size={18} />
                Thank You, Meri Jaan! ∞
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  marginBottom: 10
                }}
              >
                You Just Made My Whole World Bright Again!
              </h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto' }}>
                Official Peace Treaty Signed! Now come here—you are owed unlimited tight hugs, forehead kisses, and all my love forever.
              </p>

              <button type="button" className="hug-counter-btn" onClick={sendHug}>
                🤗 Claim Tight Hugs ({hugCount} Sent ∞)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
