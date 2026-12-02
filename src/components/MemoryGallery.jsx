import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { MEMORIES } from '../data/memories';

const FILTERS = [
  { id: 'all', label: 'All Moments (25)' },
  { id: 'smiles', label: 'Your Smiles' },
  { id: 'closeness', label: 'Close To My Heart' },
  { id: 'candid', label: 'Candid & Cute' }
];

export default function MemoryGallery() {
  const [filter, setFilter] = useState('all');
  const [activeIdx, setActiveIdx] = useState(null);

  const visible =
    filter === 'all' ? MEMORIES : MEMORIES.filter((m) => m.category === filter);

  const closeModal = () => setActiveIdx(null);

  const showPrev = () => {
    setActiveIdx((prev) => (prev === 0 ? visible.length - 1 : prev - 1));
  };

  const showNext = () => {
    setActiveIdx((prev) => (prev === visible.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (activeIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activePhoto = activeIdx !== null ? visible[activeIdx] : null;

  return (
    <section id="memories" className="section-block">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">Our Story In Frames</p>
          <h2 className="section-title">Every Moment With You Is My Treasure</h2>
          <p className="section-subtitle">
            Look at us—how happy we look together. Let&apos;s never let a bad moment overshadow all this love.
          </p>
        </div>

        {/* Special Moving Memory Video */}
        <div className="video-spotlight">
          <div className="video-spotlight-inner">
            <div className="video-frame">
              <video
                src="/media/memory-video.mp4"
                controls
                playsInline
                preload="metadata"
              />
            </div>
            <div className="video-copy">
              <p className="section-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Film size={14} /> Moving Memory
              </p>
              <h3>A Little Clip I Keep Watching</h3>
              <p>
                Every second of this video reminds me why I fell so deeply for you—your warmth, your vibe, and the magic we share whenever we are together. Play it whenever you doubt how special you are to me.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter photo memories">
          {FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
              onClick={() => {
                setFilter(tab.id);
                setActiveIdx(null);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Polaroid Masonry Grid */}
        <div className="memories-masonry">
          {visible.map((item, idx) => (
            <article
              key={item.id}
              className="memory-card"
              onClick={() => setActiveIdx(idx)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIdx(idx);
                }
              }}
            >
              <div className="memory-img-wrap">
                <img src={item.src} alt={item.caption} loading="lazy" />
                <span className="memory-tag">{item.tag}</span>
              </div>
              <p className="memory-caption">{item.caption}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={closeModal}
              aria-label="Close photo"
            >
              <X size={20} />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="lightbox-img"
            />
            <div className="lightbox-controls">
              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={20} />
              </button>
              <p style={{ textAlign: 'center', color: '#fff5f7', fontSize: '0.98rem' }}>
                {activePhoto.caption}
              </p>
              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={showNext}
                aria-label="Next photo"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
