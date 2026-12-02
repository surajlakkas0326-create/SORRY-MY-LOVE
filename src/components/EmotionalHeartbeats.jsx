import { useState } from 'react';
import { Heart, Lock, Sparkles, Unlock } from 'lucide-react';
import { HEARTBEAT_SECRETS } from '../data/memories';

export default function EmotionalHeartbeats({ onAllOpened }) {
  const [openedIds, setOpenedIds] = useState([]);

  const toggleCard = (id) => {
    setOpenedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === HEARTBEAT_SECRETS.length && onAllOpened) {
        onAllOpened();
      }
      return next;
    });
  };

  const revealAll = () => {
    const allIds = HEARTBEAT_SECRETS.map((item) => item.id);
    setOpenedIds(allIds);
    if (onAllOpened) onAllOpened();
  };

  const allDone = openedIds.length === HEARTBEAT_SECRETS.length;

  return (
    <section id="heartbeats" className="section-block">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">Unspoken Truths Of My Heart</p>
          <h2 className="section-title">6 Pieces Of My Heart — Tap To Open 💌</h2>
          <p className="section-subtitle">
            Wo baatein jo shayad main aankhon mein dekh kar keh nahi paata, par har dhadkan mein sirf yahi rehta hai.
          </p>

          <div className="heartbeat-progress-pill">
            <Heart size={15} fill="#ff6b8b" color="#ff6b8b" />
            <span>
              {openedIds.length} of {HEARTBEAT_SECRETS.length} Heartbeats Opened
            </span>
            {!allDone && (
              <button type="button" className="reveal-all-link" onClick={revealAll}>
                Open All
              </button>
            )}
          </div>
        </div>

        <div className="heartbeats-grid">
          {HEARTBEAT_SECRETS.map((secret, index) => {
            const isOpen = openedIds.includes(secret.id);
            return (
              <article
                key={secret.id}
                className={`heartbeat-card ${isOpen ? 'is-open' : ''}`}
                onClick={() => toggleCard(secret.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(secret.id);
                  }
                }}
              >
                {!isOpen ? (
                  <div className="heartbeat-sealed">
                    <div className="heartbeat-seal-ring">
                      <Lock size={20} />
                    </div>
                    <span className="heartbeat-num">Secret #{index + 1}</span>
                    <h3>{secret.prompt}</h3>
                    <p className="heartbeat-tap-hint">Tap to unlock this feeling ✨</p>
                  </div>
                ) : (
                  <div className="heartbeat-revealed">
                    <div className="heartbeat-photo-bg" aria-hidden="true">
                      <img src={secret.photo} alt="" />
                      <div className="heartbeat-photo-scrim" />
                    </div>
                    <div className="heartbeat-revealed-body">
                      <div className="heartbeat-unlocked-badge">
                        <Unlock size={13} />
                        <span>{secret.prompt}</span>
                      </div>
                      <p className="heartbeat-confession">{secret.message}</p>
                      <span className="heartbeat-whisper">{secret.whisper}</span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {allDone && (
          <div className="all-opened-banner">
            <Sparkles size={18} color="#f2cf97" />
            <p>
              Ab toh samajh gayi na… chahe main kitna bhi imperfect hoon, meri poori duniya sirf tumse shuru aur tum par khatam hoti hai ❤️∞
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
