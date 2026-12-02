import { useEffect, useState } from 'react';
import { Feather, Sparkles } from 'lucide-react';

const SHADOW_THEMES = [
  {
    label: 'Holding Hands & ∞ Hug',
    left: '/media/memory-05.jpg',
    center: '/media/memory-18.jpg',
    right: '/media/memory-24.jpg'
  },
  {
    label: 'Our Candid Smiles',
    left: '/media/memory-03.jpg',
    center: '/media/memory-19.jpg',
    right: '/media/memory-11.jpg'
  },
  {
    label: 'Golden Moments',
    left: '/media/memory-08.jpg',
    center: '/media/memory-21.jpg',
    right: '/media/memory-25.jpg'
  }
];

export default function SecondLoveLetter() {
  const [themeIdx, setThemeIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setThemeIdx((prev) => (prev + 1) % SHADOW_THEMES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SHADOW_THEMES[themeIdx];

  return (
    <section id="love-letter" className="section-block" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">Written On Our Memories</p>
          <h2 className="section-title">When Words Aren&apos;t Enough</h2>
          <p className="section-subtitle">
            Every line here rests softly over the moments that mean the world to me.
          </p>
        </div>

        <div className="letter-wrapper">
          <article className="shadow-letter-card">
            {/* Faint Shadow Photo Background */}
            <div className="shadow-bg-collage" aria-hidden="true">
              <img
                key={`l-${current.left}`}
                src={current.left}
                alt=""
                className="shadow-bg-img shadow-bg-left"
              />
              <img
                key={`c-${current.center}`}
                src={current.center}
                alt=""
                className="shadow-bg-img shadow-bg-center"
              />
              <img
                key={`r-${current.right}`}
                src={current.right}
                alt=""
                className="shadow-bg-img shadow-bg-right"
              />
              <div className="shadow-bg-scrim" />
            </div>

            {/* Crisp Letter Content Over Shadow Photos */}
            <div className="shadow-letter-content">
              <div className="shadow-letter-top">
                <div>
                  <span className="shadow-letter-salutation">
                    To The Girl Who Holds My Soul,
                  </span>
                </div>

                <button
                  type="button"
                  className="shadow-switch-pill"
                  onClick={() => setThemeIdx((prev) => (prev + 1) % SHADOW_THEMES.length)}
                  title="Switch faint memory shadow behind the letter"
                >
                  <Sparkles size={13} />
                  <span>{current.label}</span>
                </button>
              </div>

              <div className="shadow-letter-body">
                <p>
                  Kabhi-kabhi main words mein nahi bata paata ki tum mere liye kya ho. Par sach yeh hai ki
                  meri subah tumhare khayal se shuru hoti hai, aur mera har din tumhari ek smile par aakar
                  sukoon paata hai.
                </p>
                <p>
                  When you go quiet or stay upset with me, even a room full of noise feels completely hollow.
                  I don&apos;t just miss talking to you—I miss my peace, my warmth, my home. Because home for me
                  has never been four walls; it has always been the warmth of your hand in mine.
                </p>
                <p>
                  Chahe hum ladhein, chahe tum thoda gussa ho jao, meri feelings tumhare liye kabhi kam nahi
                  hoti—balki har baar aur gehri ho jaati hain. I love the way your eyes light up when you&apos;re
                  happy, the way you care deeply, and even the cute way you pout when you&apos;re annoyed with me.
                </p>
                <p>
                  Har janam, har waqt, har haal mein—I will still choose you, love you, and protect your heart
                  like the rarest treasure on earth. Bas ek baar pyaar se meri taraf dekh lo, aur saari duniya
                  phir se khoobsurat ho jaayegi.
                </p>
              </div>

              <div className="shadow-letter-footer">
                <span className="shadow-letter-quote">
                  <Feather size={15} />
                  <span>Forever &amp; Only Yours</span>
                </span>
                <span className="shadow-letter-signoff">Tumhara Pagal ∞ ❤️</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
