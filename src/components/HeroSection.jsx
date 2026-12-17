import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Heart, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RotatingBag3D } from './CinematicMotion';

const headlineWords = ['Soft', 'Pastel', 'Styles', 'for', 'Happy', 'Little', 'Days.'];

export default function HeroSection() {
  const { selectCategoryAndScroll, openQuickView, products } = useStore();
  const featuredHeroProduct = products[0];
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const bgOrbY1 = useTransform(scrollYProgress, [0, 1], [0, -65]);
  const bgOrbY2 = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <section id="top" ref={heroRef} className="hero-section">
      {/* Slow Parallax Gradient Aura Orbs */}
      <motion.div
        className="hero-parallax-orb"
        style={{
          y: bgOrbY1,
          width: 340,
          height: 340,
          background: '#fbcfe8',
          top: '-8%',
          left: '-4%',
        }}
      />
      <motion.div
        className="hero-parallax-orb"
        style={{
          y: bgOrbY2,
          width: 360,
          height: 360,
          background: '#bae6fd',
          bottom: '-10%',
          right: '-4%',
        }}
      />
      {/* Floating Pastel Decorative Elements */}
      <motion.div
        className="floating-shape"
        style={{
          top: '12%',
          left: '4%',
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
        }}
        animate={{ y: [0, -16, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="floating-shape"
        style={{
          bottom: '14%',
          left: '43%',
          width: 48,
          height: 48,
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
        }}
        animate={{ y: [0, 14, 0], rotate: [0, -14, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="floating-shape"
        style={{
          top: '16%',
          right: '6%',
          width: 60,
          height: 60,
          borderRadius: '22px',
          background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
        }}
        animate={{ y: [0, -18, 0], rotate: [12, -10, 12] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container hero-grid">
        {/* Left Copy Column with Staggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <motion.div
            className="hero-pill"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Sparkles size={15} />
            Spring / Summer 2026 Boutique Drop
          </motion.div>

          <h1 className="hero-title">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={word + idx}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 + idx * 0.055, duration: 0.45 }}
                className={idx === 1 || idx === 2 ? 'hero-title-accent' : ''}
                style={{ display: 'inline-block', marginRight: '0.26em' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            Thoughtfully crafted organic cotton dresses, cozy knitwear, and breathable linen
            sets designed for playful movement, sensitive skin, and timeless childhood memories.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56, duration: 0.45 }}
          >
            <motion.button
              type="button"
              className="btn btn-primary"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => selectCategoryAndScroll('All')}
            >
              Shop New Collection <ArrowRight size={17} />
            </motion.button>

            <motion.button
              type="button"
              className="btn btn-secondary"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                const el = document.getElementById('seasonal');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Capsule
            </motion.button>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.68 }}
          >
            <div>
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">Organic Cotton &amp; Linen</div>
            </div>
            <div>
              <div className="hero-stat-value">4.9 ★</div>
              <div className="hero-stat-label">4,200+ Happy Parents</div>
            </div>
            <div>
              <div className="hero-stat-value">Ages 2–8Y</div>
              <div className="hero-stat-label">Play-Tested Comfort</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Editorial Photo Collage with Scroll Parallax + Scale/Blur/Fade Reveal */}
        <motion.div
          className="hero-visual"
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 1.07, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-floating-badge"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ShieldCheck size={17} color="#ec6b8f" />
            <span>GOTS Certified Fabrics</span>
          </motion.div>

          <div
            style={{
              position: 'absolute',
              bottom: -16,
              right: -12,
              zIndex: 4,
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(8px)',
              borderRadius: '22px',
              padding: '8px 12px',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <RotatingBag3D size={42} />
            <div style={{ fontSize: '0.76rem', fontWeight: 800, lineHeight: 1.2 }}>
              <div>Ready to Gift</div>
              <div style={{ color: 'var(--pastel-pink-deep)' }}>15% Off: LITTLE15</div>
            </div>
          </div>

          <motion.div
            className="hero-card-main"
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 220 }}
          >
            <img
              src="/images/hero-editorial.jpg"
              alt="Child twirling in pastel cotton dress"
              loading="eager"
            />
            <div className="hero-floating-tag">
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>
                  {featuredHeroProduct.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  From ${featuredHeroProduct.price.toFixed(2)}
                </div>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="btn btn-primary btn-sm"
                onClick={() => openQuickView(featuredHeroProduct)}
              >
                View
              </motion.button>
            </div>
          </motion.div>

          <div className="hero-side-stack">
            <motion.div
              className="hero-card-side"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <img
                src="/images/cardigan-lavender.jpg"
                alt="Pastel lavender knitwear look"
                loading="eager"
              />
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  background: 'rgba(255,255,255,0.92)',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Star size={12} fill="#e6a832" color="#e6a832" /> Top Rated
              </div>
            </motion.div>

            <motion.div
              className="hero-card-side"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.48, duration: 0.5 }}
              whileHover={{ y: -4 }}
              style={{ background: 'var(--pastel-yellow)' }}
            >
              <img
                src="/images/accessories-studio.jpg"
                alt="Pastel kids accessories flatlay"
                loading="eager"
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  background: 'rgba(255,255,255,0.92)',
                  padding: '5px 10px',
                  borderRadius: 999,
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Heart size={12} fill="#ec6b8f" color="#ec6b8f" /> Gift Bundles
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
