import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { announcements } from '../data/storeContent';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const current = announcements[index];

  const handleStep = (dir) => {
    setIndex((prev) => (prev + dir + announcements.length) % announcements.length);
  };

  return (
    <div className="announcement-bar" role="region" aria-label="Store announcements">
      <div className="announcement-inner">
        <button
          type="button"
          className="announcement-nav-btn"
          onClick={() => handleStep(-1)}
          aria-label="Previous announcement"
        >
          <ChevronLeft size={14} />
        </button>

        <div style={{ overflow: 'hidden', flex: 1, display: 'flex', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              className="announcement-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                }}
              >
                {current.badge}
              </span>
              <span>{current.text}</span>
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="announcement-nav-btn"
          onClick={() => handleStep(1)}
          aria-label="Next announcement"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
