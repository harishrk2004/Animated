import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Gift,
  Palette,
  PartyPopper,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Sun,
  Trees,
  Wand2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const marqueeItems = [
  'GOTS Certified Organic Cotton',
  'Free Express Shipping Over $75',
  'Tagless Skin-Safe Seams',
  'Use Code LITTLE15 for 15% Off',
  '30-Day Easy Size Exchanges',
  'Play-Tested Ages 2–8 Years',
];

const occasions = [
  {
    id: 'party',
    label: 'Birthday Party',
    icon: PartyPopper,
    tagline: 'Twirl-worthy tulle, pearl buttons & celebration shoes',
    gradient: 'linear-gradient(135deg, #fce7f3 0%, #ede9fe 100%)',
    productIds: [2, 1, 9],
  },
  {
    id: 'park',
    label: 'Park & Play',
    icon: Trees,
    tagline: 'Breathable linen sets, easy-snap denim & washable sneakers',
    gradient: 'linear-gradient(135deg, #e0f2fe 0%, #dcfce7 100%)',
    productIds: [3, 5, 11],
  },
  {
    id: 'cozy',
    label: 'Cozy Home',
    icon: Sparkles,
    tagline: 'Cloud-soft knit cardigans, chunky sweaters & ribbed sets',
    gradient: 'linear-gradient(135deg, #ede9fe 0%, #fef3c7 100%)',
    productIds: [4, 7, 12],
  },
  {
    id: 'picnic',
    label: 'Sunny Picnic',
    icon: Sun,
    tagline: 'Sunhats, double-gauze twirl dresses & meadow coats',
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fce7f3 100%)',
    productIds: [10, 8, 6],
  },
];

const giftThemes = [
  {
    id: 'blush',
    name: 'Blush Clouds',
    boxBg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
    ribbon: '#ec6b8f',
  },
  {
    id: 'lavender',
    name: 'Lavender Dreams',
    boxBg: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
    ribbon: '#8b7ae6',
  },
  {
    id: 'meadow',
    name: 'Sunny Meadow',
    boxBg: 'linear-gradient(135deg, #fef3c7, #dcfce7)',
    ribbon: '#e6a832',
  },
];

/* --------------------------------------------------------------------------
   1. Animated Continuous Pastel Marquee Ribbon
   -------------------------------------------------------------------------- */
export function PastelMarqueeRibbon() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-strip" aria-label="Store highlights">
      <div className="marquee-track">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="marquee-item">
            <Sparkles size={14} color="var(--pastel-pink-deep)" />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   2. Shop by Occasion & Mood (Animated Tab Transition)
   -------------------------------------------------------------------------- */
export function OccasionMoodSection() {
  const { products, openQuickView, addToCart } = useStore();
  const [activeId, setActiveId] = useState(occasions[0].id);

  const currentOccasion = occasions.find((o) => o.id === activeId) || occasions[0];
  const occasionProducts = currentOccasion.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section id="occasions" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Sparkles size={13} /> Dressed for Every Moment
            </span>
            <h2 className="section-title">Shop by Occasion</h2>
            <p className="section-subtitle">
              Switch between moods to preview curated outfits with smooth transitions.
            </p>
          </div>

          <div className="occasion-tabs" role="tablist" aria-label="Occasions">
            {occasions.map((occ) => {
              const Icon = occ.icon;
              const isActive = occ.id === activeId;
              return (
                <button
                  key={occ.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`occasion-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveId(occ.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="occasionTabPill"
                      className="occasion-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <Icon size={15} />
                  <span>{occ.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentOccasion.id}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.32 }}
            className="occasion-stage"
            style={{ background: currentOccasion.gradient }}
          >
            <div style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                  {currentOccasion.label} Edit
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {currentOccasion.tagline}
                </p>
              </div>
            </div>

            <div className="occasion-cards-grid">
              {occasionProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  className="occasion-mini-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div
                    style={{
                      borderRadius: 16,
                      overflow: 'hidden',
                      aspectRatio: '4 / 4.2',
                      cursor: 'pointer',
                    }}
                    onClick={() => openQuickView(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{product.name}</div>
                      <div style={{ color: 'var(--pastel-pink-deep)', fontWeight: 800 }}>
                        ${product.price.toFixed(2)}
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      className="btn btn-primary btn-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingBag size={14} /> Add
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   3. Interactive 3-Step Kids Style Finder Quiz
   -------------------------------------------------------------------------- */
export function StyleQuizSection() {
  const { products, openQuickView, addToCart } = useStore();
  const [step, setStep] = useState(1);
  const [vibe, setVibe] = useState('Dresses');
  const [shade, setShade] = useState('Pastel Pink');
  const [size, setSize] = useState('4Y');

  const recommendations = useMemo(() => {
    const exact = products.filter(
      (p) =>
        (p.category === vibe || p.colors.some((c) => c.name === shade)) &&
        p.sizes.includes(size)
    );
    return (exact.length >= 2 ? exact : products).slice(0, 3);
  }, [products, vibe, shade, size]);

  const progressPct = (step / 4) * 100;

  return (
    <section id="style-quiz" className="section" style={{ background: 'rgba(252, 231, 243, 0.22)' }}>
      <div className="container">
        <motion.div
          className="quiz-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <span className="section-eyebrow">
                <Wand2 size={13} /> Interactive Style Finder
              </span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)' }}>
                Find Their Perfect Outfit in 3 Clicks
              </h2>
            </div>

            {step > 1 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setStep(1)}
              >
                <RotateCcw size={14} /> Start Over
              </button>
            )}
          </div>

          {/* Animated Progress Bar */}
          <div className="quiz-progress-track">
            <motion.div
              className="quiz-progress-fill"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <p className="quiz-question">1. What style does your little one love most?</p>
                <div className="quiz-options-grid">
                  {[
                    { value: 'Dresses', label: 'Twirly Dresses' },
                    { value: 'Sets & Rompers', label: 'Playful Rompers' },
                    { value: 'Knitwear', label: 'Cozy Knitwear' },
                    { value: 'Outerwear', label: 'Adventure Jackets' },
                  ].map((opt) => (
                    <motion.button
                      key={opt.value}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={`quiz-option-card ${vibe === opt.value ? 'selected' : ''}`}
                      onClick={() => {
                        setVibe(opt.value);
                        setStep(2);
                      }}
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <p className="quiz-question">2. Pick a favorite pastel shade:</p>
                <div className="quiz-options-grid">
                  {[
                    { name: 'Pastel Pink', hex: '#f4a9b8' },
                    { name: 'Lavender', hex: '#c4b5fd' },
                    { name: 'Sky Blue', hex: '#93c5fd' },
                    { name: 'Soft Yellow', hex: '#fde68a' },
                  ].map((c) => (
                    <motion.button
                      key={c.name}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={`quiz-option-card ${shade === c.name ? 'selected' : ''}`}
                      onClick={() => {
                        setShade(c.name);
                        setStep(3);
                      }}
                    >
                      <span
                        className="product-color-dot"
                        style={{ width: 20, height: 20, background: c.hex }}
                      />
                      <span>{c.name}</span>
                    </motion.button>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 16 }}
                  onClick={() => setStep(1)}
                >
                  <ArrowLeft size={14} /> Back
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <p className="quiz-question">3. Choose their age size:</p>
                <div className="quiz-options-grid">
                  {['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y'].map((sz) => (
                    <motion.button
                      key={sz}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      className={`quiz-option-card ${size === sz ? 'selected' : ''}`}
                      onClick={() => {
                        setSize(sz);
                        setStep(4);
                      }}
                    >
                      Size {sz}
                    </motion.button>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 16 }}
                  onClick={() => setStep(2)}
                >
                  <ArrowLeft size={14} /> Back
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <p className="quiz-question" style={{ color: 'var(--pastel-pink-deep)' }}>
                  Your Match: {vibe} • {shade} • Size {size}
                </p>
                <div className="occasion-cards-grid">
                  {recommendations.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      className="occasion-mini-card"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        onClick={() => openQuickView(item)}
                        style={{
                          width: '100%',
                          aspectRatio: '4 / 3.8',
                          objectFit: 'cover',
                          borderRadius: 14,
                          cursor: 'pointer',
                        }}
                      />
                      <div style={{ fontWeight: 800 }}>{item.name}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 800, color: 'var(--pastel-pink-deep)' }}>
                          ${item.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => addToCart(item, { size })}
                        >
                          Add ({size})
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   4. Interactive Custom Gift Box Studio
   -------------------------------------------------------------------------- */
export function GiftStudioSection() {
  const { products, addToCart, showToast } = useStore();
  const giftChoices = products.slice(0, 4);

  const [theme, setTheme] = useState(giftThemes[0]);
  const [selectedIds, setSelectedIds] = useState([1, 8]);
  const [giftNote, setGiftNote] = useState('Wishing you bright, sunny adventures!');

  const toggleItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedProducts = giftChoices.filter((p) => selectedIds.includes(p.id));
  const boxTotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  const handleAddGiftBox = () => {
    if (selectedProducts.length === 0) {
      showToast('Pick at least one item for your gift box', 'info');
      return;
    }
    selectedProducts.forEach((p) => addToCart(p));
    showToast(`Added ${theme.name} Gift Box (${selectedProducts.length} items) to bag!`);
  };

  return (
    <section id="gift-studio" className="section">
      <div className="container">
        <motion.div
          className="gift-studio-grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Animated Live Gift Box Preview */}
          <motion.div
            className="gift-preview-card"
            style={{ background: theme.boxBg }}
            animate={{ scale: [0.99, 1] }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 82,
                height: 82,
                borderRadius: 24,
                background: '#ffffff',
                color: theme.ribbon,
                display: 'grid',
                placeItems: 'center',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <Gift size={38} />
            </motion.div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', textAlign: 'center' }}>
              {theme.name} Gift Box
            </h3>

            <div
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.88)',
                borderRadius: 16,
                padding: 16,
                textAlign: 'center',
                fontStyle: 'italic',
                color: 'var(--text-dark)',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              "{giftNote || 'Your personalized gift note appears here'}"
            </div>

            <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>
              {selectedProducts.length} item(s) packed • Free Pastel Wrap Included
            </div>
          </motion.div>

          {/* Gift Box Builder Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <span className="section-eyebrow">
                <Palette size={13} /> Custom Gifting
              </span>
              <h2 className="section-title">Build a Pastel Gift Box</h2>
              <p className="section-subtitle">
                Choose a gift wrap theme, write a keepsake card note, and pick pieces to bundle.
              </p>
            </div>

            <div>
              <div className="filter-label" style={{ marginBottom: 8 }}>
                1. Box Theme
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {giftThemes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`size-chip ${theme.id === t.id ? 'active' : ''}`}
                    style={{ padding: '8px 16px' }}
                    onClick={() => setTheme(t)}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="filter-label" style={{ marginBottom: 8 }}>
                2. Select Outfits ({selectedProducts.length} selected)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {giftChoices.map((item) => {
                  const picked = selectedIds.includes(item.id);
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleItem(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: 8,
                        borderRadius: 14,
                        border: picked
                          ? '2px solid var(--pastel-pink-deep)'
                          : '1.5px solid var(--border-soft)',
                        background: picked ? 'var(--pastel-pink)' : '#ffffff',
                        textAlign: 'left',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 44, height: 48, borderRadius: 10, objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1, fontSize: '0.82rem', fontWeight: 700 }}>
                        <div>{item.name}</div>
                        <div style={{ color: 'var(--text-muted)' }}>${item.price.toFixed(0)}</div>
                      </div>
                      {picked && <Check size={16} color="var(--pastel-pink-deep)" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="gift-note-input"
                className="filter-label"
                style={{ display: 'block', marginBottom: 6 }}
              >
                3. Handwritten Card Message
              </label>
              <input
                id="gift-note-input"
                type="text"
                maxLength={80}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a sweet message..."
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1.5px solid var(--border-soft)',
                  background: '#ffffff',
                }}
              />
            </div>

            <motion.button
              type="button"
              className="btn btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleAddGiftBox}
            >
              Add Gift Box to Bag (${boxTotal.toFixed(2)}) <ArrowRight size={17} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
