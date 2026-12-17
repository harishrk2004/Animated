import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const brandLetters = 'LITTLE STYLE'.split('');

/* --------------------------------------------------------------------------
   1. Full-Screen Cinematic Brand Reveal Intro
   -------------------------------------------------------------------------- */
export function CinematicIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-intro"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.96,
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-label="Welcome to LITTLE STYLE"
        >
          {/* Animated ambient pastel blobs */}
          <motion.div
            className="intro-orb intro-orb-pink"
            animate={{ scale: [1, 1.18, 1], x: [0, 20, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="intro-orb intro-orb-lavender"
            animate={{ scale: [1.1, 0.95, 1.1], x: [0, -20, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotateY: -45 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}
            >
              <RotatingBag3D size={72} />
            </motion.div>

            <div className="intro-brand-row" aria-hidden="true">
              {brandLetters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.14 + idx * 0.035, duration: 0.42 }}
                  style={{ display: 'inline-block', minWidth: char === ' ' ? 12 : 'auto' }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.4 }}
              style={{
                color: 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.95rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginTop: 8,
              }}
            >
              Premium Pastel Kids Boutique
            </motion.p>

            {/* Progress bar */}
            <div className="intro-progress-track">
              <motion.div
                className="intro-progress-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm intro-skip-btn"
            onClick={() => setVisible(false)}
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------------------------------------------------------------------
   2. Lightweight 3D Rotating Shopping Bag Illustration
   -------------------------------------------------------------------------- */
export function RotatingBag3D({ size = 64 }) {
  return (
    <div style={{ perspective: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        whileHover={{ scale: 1.12, rotateX: 10 }}
        animate={{
          rotateY: [-14, 14, -14],
          y: [0, -5, 0],
        }}
        transition={{
          rotateY: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{
          width: size,
          height: size,
          transformStyle: 'preserve-3d',
          position: 'relative',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {/* Soft 3D Shadow Beneath Bag */}
        <div
          style={{
            position: 'absolute',
            bottom: -6,
            width: size * 0.65,
            height: 10,
            borderRadius: '50%',
            background: 'rgba(236, 107, 143, 0.25)',
            filter: 'blur(5px)',
          }}
        />

        {/* Stylized Pastel 3D Tote Illustration */}
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          style={{ filter: 'drop-shadow(0 10px 16px rgba(45, 38, 56, 0.14))' }}
        >
          {/* Back handle */}
          <path
            d="M28 28C28 18 33 13 40 13C47 13 52 18 52 28"
            stroke="#8b7ae6"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Side gusset for 3D depth */}
          <path d="M58 26L66 32L63 68L55 64V26Z" fill="#f29eb6" />
          {/* Front bag body */}
          <rect x="16" y="25" width="43" height="43" rx="10" fill="url(#bagGrad)" />
          {/* Front handle */}
          <path
            d="M29 29C29 21 34 16 40 16C46 16 51 21 51 29"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Cute pastel emblem */}
          <circle cx="37.5" cy="46.5" r="10" fill="rgba(255,255,255,0.88)" />
          <defs>
            <linearGradient id="bagGrad" x1="16" y1="25" x2="59" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f9b4c8" />
              <stop offset="0.55" stopColor="#ec6b8f" />
              <stop offset="1" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
        </svg>

        <Sparkles
          size={Math.max(14, Math.round(size * 0.22))}
          color="#ec6b8f"
          style={{ position: 'absolute', pointerEvents: 'none', marginTop: 6 }}
        />
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   3. Smooth Section-to-Section Scroll Reveal Wrapper
   -------------------------------------------------------------------------- */
export function SectionTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
