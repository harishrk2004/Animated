import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function SeasonalBanner() {
  const { selectCategoryAndScroll } = useStore();
  const bannerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const photoY1 = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const photoY2 = useTransform(scrollYProgress, [0, 1], [-16, 18]);

  return (
    <section id="seasonal" ref={bannerRef} className="section">
      <div className="container">
        <motion.div
          className="seasonal-banner"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span
              className="section-eyebrow"
              style={{ background: 'rgba(255,255,255,0.85)', color: 'var(--pastel-lavender-deep)' }}
            >
              <Sparkles size={13} /> Seasonal Capsule
            </span>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              Sunbeam &amp; Cloud Spring Edit
            </h2>
            <p style={{ color: 'var(--text-dark)', maxWidth: 460, marginBottom: 24, fontSize: '1.02rem' }}>
              Mix-and-match pastel knitwear, airy linen rompers, and twirl-ready dresses crafted for
              sunny park picnics and special family mornings. Save 15% with code{' '}
              <strong>LITTLE15</strong>.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <motion.button
                type="button"
                className="btn btn-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => selectCategoryAndScroll('Dresses')}
              >
                Shop Spring Dresses <ArrowRight size={17} />
              </motion.button>
              <motion.button
                type="button"
                className="btn btn-secondary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => selectCategoryAndScroll('Sets & Rompers')}
              >
                Shop Linen Sets
              </motion.button>
            </div>
          </div>

          <div className="seasonal-visual-grid">
            <motion.div
              className="seasonal-photo"
              style={{ y: photoY1 }}
              whileHover={{ scale: 1.03, rotate: -1.5 }}
              transition={{ type: 'spring', stiffness: 240 }}
            >
              <img src="/images/romper-yellow.jpg" alt="Soft yellow linen romper set" loading="lazy" />
            </motion.div>
            <motion.div
              className="seasonal-photo"
              style={{ marginTop: 22, y: photoY2 }}
              whileHover={{ scale: 1.03, rotate: 1.5 }}
              transition={{ type: 'spring', stiffness: 240 }}
            >
              <img src="/images/dress-tulle.jpg" alt="Pastel blush tulle celebration dress" loading="lazy" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
