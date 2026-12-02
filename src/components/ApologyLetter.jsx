import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SWEET_NOTES } from '../data/memories';

export default function ApologyLetter() {
  const [noteIdx, setNoteIdx] = useState(0);

  const cycleNote = () => {
    setNoteIdx((prev) => (prev + 1) % SWEET_NOTES.length);
  };

  return (
    <section id="letter" className="section-block">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">Straight From My Soul</p>
          <h2 className="section-title">A Letter I Wrote With All My Heart</h2>
          <p className="section-subtitle">
            No excuses, no ego—just the truth about how much you mean to me.
          </p>
        </div>

        <div className="letter-wrapper">
          <article className="parchment-card">
            {/* Faint Shadow Memory Imprint Behind Letter */}
            <div className="parchment-shadow-bg" aria-hidden="true">
              <img
                src="/media/memory-05.jpg"
                alt=""
                className="parchment-shadow-img parchment-shadow-left"
              />
              <img
                src="/media/memory-18.jpg"
                alt=""
                className="parchment-shadow-img parchment-shadow-center"
              />
              <img
                src="/media/memory-24.jpg"
                alt=""
                className="parchment-shadow-img parchment-shadow-right"
              />
            </div>

            <div className="parchment-content">
              <div className="parchment-header">
                <span className="parchment-salutation">Meri Pyaari Jaan,</span>
                <span className="wax-seal-badge" title="Forever Yours">∞</span>
              </div>

              <div className="letter-paragraphs">
                <p>
                  I know you are upset with me right now, and honestly, seeing you hurt or quiet makes my whole world feel empty. You never deserved a single moment of sadness because of me—not today, not ever.
                </p>
                <p>
                  I am truly, deeply sorry from the bottom of my heart. Chahe meri galti chhoti thi ya badi, tumhari feelings mere liye sabse zyada matter karti hain. If I could turn back time and replace that frown with your beautiful smile, I would do it in a heartbeat.
                </p>
                <p>
                  You are not just someone I love—you are my safe place, my favorite thought every morning, and the best thing that has ever happened to me. Life feels warm and complete only when you are smiling beside me.
                </p>
                <p>
                  Please don&apos;t stay angry for too long. Take all the space you need, hit me with a pillow if you want, scold me all you want—just don&apos;t let go of my hand. I love you more than anything in this entire world.
                </p>
              </div>

              <p className="letter-signoff">Always &amp; Forever Yours ∞</p>
            </div>
          </article>

          <div className="sweet-note-box">
            <p className="sweet-note-text">&ldquo;{SWEET_NOTES[noteIdx]}&rdquo;</p>
            <button type="button" className="btn-secondary" onClick={cycleNote}>
              <Sparkles size={16} />
              Tap For Another Whisper
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
