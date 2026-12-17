import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MessageCircleHeart,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { featuredBrands, instagramPosts, testimonials } from '../data/storeContent';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

export function FeaturedBrands() {
  return (
    <section id="brands" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Sparkles size={13} /> Partner Studios
            </span>
            <h2 className="section-title">Featured Kids Labels</h2>
            <p className="section-subtitle">
              Independent makers committed to breathable fabrics and gentle dyes.
            </p>
          </div>
        </motion.div>

        <div className="brands-grid">
          {featuredBrands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              className="brand-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ y: -5, boxShadow: 'var(--shadow-md)' }}
            >
              <div
                className="brand-card-mark"
                style={{ background: brand.bg, color: brand.color }}
              >
                {brand.mark}
              </div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                {brand.name}
              </strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {brand.tagline}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RecentlyViewed() {
  const { recentlyViewedProducts } = useStore();
  if (recentlyViewedProducts.length === 0) return null;

  return (
    <section id="recently-viewed" className="section" style={{ background: 'rgba(224, 242, 254, 0.25)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Clock size={13} /> Just Viewed
            </span>
            <h2 className="section-title">Recently Viewed Styles</h2>
            <p className="section-subtitle">
              Pick up right where you left off.
            </p>
          </div>
        </motion.div>

        <div className="products-grid">
          {recentlyViewedProducts.slice(0, 4).map((product, idx) => (
            <ProductCard key={`recent-${product.id}`} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <MessageCircleHeart size={13} /> Parent Stories
            </span>
            <h2 className="section-title">Loved by Families</h2>
            <p className="section-subtitle">
              Real feedback from parents who dress their little ones in LITTLE STYLE.
            </p>
          </div>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div style={{ display: 'flex', gap: 4 }}>
                {Array.from({ length: item.rating }).map((_, s) => (
                  <Star key={s} size={15} fill="#e6a832" color="#e6a832" />
                ))}
              </div>
              <p className="testimonial-quote">"{item.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar" style={{ background: item.avatarBg }}>
                  {item.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.role}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InstagramGallery() {
  const { products, openQuickView } = useStore();

  return (
    <section id="gallery" className="section" style={{ background: 'rgba(254, 243, 199, 0.25)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Instagram size={13} /> @littlestyle.kids
            </span>
            <h2 className="section-title">Styled by Our Community</h2>
            <p className="section-subtitle">
              Click any lookbook square to shop the featured outfit directly.
            </p>
          </div>
        </motion.div>

        <div className="gallery-grid">
          {instagramPosts.map((post, idx) => {
            const linkedProduct = products.find((p) => p.id === post.productId) || products[0];
            return (
              <motion.button
                key={post.id}
                type="button"
                className="gallery-tile"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => openQuickView(linkedProduct)}
                aria-label={`Shop look: ${post.caption}`}
              >
                <img src={post.image} alt={post.caption} loading="lazy" />
                <div className="gallery-overlay">
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, opacity: 0.9 }}>
                    {post.handle}
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, textAlign: 'left' }}>
                    {post.caption}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="section">
      <div className="container">
        <motion.div
          className="newsletter-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(255,255,255,0.88)', color: 'var(--pastel-pink-deep)' }}
          >
            <Mail size={13} /> Little Style Club
          </span>
          <h2 className="section-title" style={{ marginBottom: 10 }}>
            Get 15% Off Your First Order
          </h2>
          <p style={{ color: 'var(--text-dark)', maxWidth: 520, margin: '0 auto' }}>
            Join our parent community for early access to pastel capsule drops, restock alerts,
            and birthday surprises.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                marginTop: 22,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: '#ffffff',
                padding: '12px 22px',
                borderRadius: 999,
                fontWeight: 800,
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <CheckCircle2 size={19} color="#2f855a" />
              <span>Welcome! Use code LITTLE15 at checkout for 15% off.</span>
            </motion.div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Email address for newsletter"
                className="newsletter-input"
              />
              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                Subscribe
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function InfoModal() {
  const { infoModal, setInfoModal } = useStore();

  return (
    <AnimatePresence>
      {infoModal && (
        <motion.div
          className="backdrop-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setInfoModal(null)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={infoModal.title}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(480px, 100%)',
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              padding: 28,
              position: 'relative',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setInfoModal(null)}
              aria-label="Close information modal"
            >
              <X size={18} />
            </button>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 10 }}>
              {infoModal.title}
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{infoModal.body}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
