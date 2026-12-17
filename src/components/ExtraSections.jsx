import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  ChevronDown,
  Gift,
  HeartHandshake,
  HelpCircle,
  Layers,
  Leaf,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ageGroups = [
  {
    id: 'toddlers',
    ageLabel: '2Y – 3Y',
    filterSize: '2Y',
    title: 'Toddler Explorers',
    desc: 'Easy snap buttons, stretchy waistbands, and cloud-soft organic muslin for first big steps.',
    bg: 'linear-gradient(135deg, #fce7f3 0%, #fffbf5 100%)',
    accent: '#ec6b8f',
    image: '/images/romper-yellow.jpg',
  },
  {
    id: 'preschool',
    ageLabel: '4Y – 5Y',
    filterSize: '4Y',
    title: 'Preschool Playmates',
    desc: 'Twirl-friendly dresses, reinforced knees, and washable canvas shoes built for park mornings.',
    bg: 'linear-gradient(135deg, #ede9fe 0%, #fffbf5 100%)',
    accent: '#8b7ae6',
    image: '/images/dress-ruffle.jpg',
  },
  {
    id: 'bigkids',
    ageLabel: '6Y – 8Y',
    filterSize: '6Y',
    title: 'Big Kid Adventurers',
    desc: 'Layerable denim jackets, chunky knits, and breathable linen sets with grown-up pastel charm.',
    bg: 'linear-gradient(135deg, #e0f2fe 0%, #fffbf5 100%)',
    accent: '#5aa9e6',
    image: '/images/jacket-denim.jpg',
  },
];

const curatedBundles = [
  {
    id: 'bundle-1',
    title: 'Garden Party Trio',
    tag: 'Save 15% as Set',
    image: '/images/dress-tulle.jpg',
    productIds: [2, 9, 8],
    bg: '#fce7f3',
  },
  {
    id: 'bundle-2',
    title: 'Cozy Lavender Layering',
    tag: 'Parent Favorite',
    image: '/images/cardigan-lavender.jpg',
    productIds: [4, 12],
    bg: '#ede9fe',
  },
  {
    id: 'bundle-3',
    title: 'Sunny Park Weekend',
    tag: 'Play-Ready Edit',
    image: '/images/jacket-denim.jpg',
    productIds: [3, 5, 11],
    bg: '#fef3c7',
  },
];

const craftPillars = [
  {
    id: 'c1',
    icon: Leaf,
    bg: '#dcfce7',
    color: '#2f855a',
    title: 'GOTS Organic Cotton',
    body: 'Gentle, breathable fibers grown without harsh pesticides—safe for delicate and eczema-prone skin.',
  },
  {
    id: 'c2',
    icon: HeartHandshake,
    bg: '#fce7f3',
    color: '#ec6b8f',
    title: 'Tagless Soft Seams',
    body: 'Flatlock interior stitching and printed neck labels so nothing ever scratches during naptime or play.',
  },
  {
    id: 'c3',
    icon: ShieldCheck,
    bg: '#e0f2fe',
    color: '#2b7bb9',
    title: 'Pre-Washed & Durable',
    body: 'Garment-washed for minimal shrinkage and double-stitched hems ready to pass down to siblings.',
  },
  {
    id: 'c4',
    icon: Gift,
    bg: '#fef3c7',
    color: '#b7791f',
    title: 'Plastic-Free Gifting',
    body: 'Every order arrives folded in recycled pastel tissue and biodegradable kraft mailers.',
  },
];

const sizeGuideRows = [
  { size: '2Y', age: '18–24 mo', height: '33–36 in', chest: '20.5 in' },
  { size: '3Y', age: '2–3 yrs', height: '36–39 in', chest: '21.5 in' },
  { size: '4Y', age: '3–4 yrs', height: '39–42 in', chest: '22.5 in' },
  { size: '5Y', age: '4–5 yrs', height: '42–45 in', chest: '23.5 in' },
  { size: '6Y', age: '5–6 yrs', height: '45–48 in', chest: '24.5 in' },
  { size: '7Y', age: '6–7 yrs', height: '48–50 in', chest: '25.5 in' },
  { size: '8Y', age: '7–8 yrs', height: '50–52 in', chest: '26.5 in' },
];

const faqs = [
  {
    id: 'f1',
    q: 'How should I choose the right size if my child is between ages?',
    a: 'All LITTLE STYLE garments are pre-washed and cut with a relaxed, play-friendly fit. If your child is between sizes or you prefer extra room for layering, we recommend sizing up one size.',
  },
  {
    id: 'f2',
    q: 'Are your fabrics safe for sensitive skin?',
    a: 'Yes! Over 90% of our collection is made from GOTS-certified organic cotton and European linen, dyed with OEKO-TEX non-toxic pastel pigments and finished with tagless necklines.',
  },
  {
    id: 'f3',
    q: 'How fast is shipping and what is your return policy?',
    a: 'Orders dispatch within 1 business day. Shipping is free over $75, and unworn pieces with original tags can be exchanged or returned free within 30 days.',
  },
  {
    id: 'f4',
    q: 'Can I use a promo code on outfit bundles or sale styles?',
    a: 'Yes! Enter code LITTLE15 inside your shopping bag drawer for an extra 15% off your order.',
  },
];

/* --------------------------------------------------------------------------
   1. Shop by Age & Milestone
   -------------------------------------------------------------------------- */
export function AgeCollectionSection() {
  const { selectSizeAndScroll } = useStore();

  return (
    <section id="shop-by-age" className="section" style={{ background: 'rgba(255, 255, 255, 0.55)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Baby size={13} /> Grow-With-Me Sizing
            </span>
            <h2 className="section-title">Shop by Age Group</h2>
            <p className="section-subtitle">
              Tailored comfort for every stage—pick an age range to filter matching styles.
            </p>
          </div>
        </motion.div>

        <div className="age-grid">
          {ageGroups.map((group, idx) => (
            <motion.button
              key={group.id}
              type="button"
              className="age-card"
              style={{ background: group.bg }}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => selectSizeAndScroll(group.filterSize)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <span
                  style={{
                    background: '#ffffff',
                    color: group.accent,
                    padding: '5px 14px',
                    borderRadius: 999,
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    boxShadow: 'var(--shadow-xs)',
                  }}
                >
                  Ages {group.ageLabel}
                </span>
                <img
                  src={group.image}
                  alt={group.title}
                  loading="lazy"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid #ffffff',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                />
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--text-dark)' }}>
                {group.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.55 }}>
                {group.desc}
              </p>

              <span
                style={{
                  marginTop: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  color: group.accent,
                }}
              >
                Shop Size {group.filterSize}+ <ArrowRight size={15} />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   2. Curated Mix & Match Outfit Bundles
   -------------------------------------------------------------------------- */
export function MixMatchBundles() {
  const { products, addToCart, openQuickView, showToast } = useStore();

  const handleAddBundle = (bundle, items) => {
    items.forEach((product) => {
      addToCart(product, {
        size: product.sizes[0],
        color: product.colors[0].name,
        quantity: 1,
      });
    });
    showToast(`Added "${bundle.title}" (${items.length} pieces) to bag!`);
  };

  return (
    <section id="outfits" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Layers size={13} /> Complete Looks
            </span>
            <h2 className="section-title">Mix &amp; Match Outfit Sets</h2>
            <p className="section-subtitle">
              Stylist-paired outfits—inspect individual pieces or add the full look in one click.
            </p>
          </div>
        </motion.div>

        <div className="bundle-grid">
          {curatedBundles.map((bundle, idx) => {
            const items = bundle.productIds
              .map((id) => products.find((p) => p.id === id))
              .filter(Boolean);
            const total = items.reduce((sum, p) => sum + p.price, 0);

            return (
              <motion.article
                key={bundle.id}
                className="bundle-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-md)' }}
              >
                <div className="bundle-media">
                  <img src={bundle.image} alt={bundle.title} loading="lazy" />
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      background: 'rgba(255,255,255,0.94)',
                      padding: '5px 12px',
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: 'var(--pastel-pink-deep)',
                    }}
                  >
                    {bundle.tag}
                  </span>
                </div>

                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                      {bundle.title}
                    </h3>
                    <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--pastel-pink-deep)' }}>
                      ${total.toFixed(2)}
                    </strong>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openQuickView(item)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 12px',
                          borderRadius: 12,
                          background: 'var(--bg-cream)',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          textAlign: 'left',
                        }}
                      >
                        <span>{item.name}</span>
                        <span style={{ color: 'var(--text-muted)' }}>${item.price.toFixed(0)} →</span>
                      </button>
                    ))}
                  </div>

                  <motion.button
                    type="button"
                    className="btn btn-primary"
                    style={{ marginTop: 'auto', width: '100%' }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleAddBundle(bundle, items)}
                  >
                    <ShoppingBag size={16} /> Add Complete Look
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   3. Fabric Craft Promise + Interactive Size Finder
   -------------------------------------------------------------------------- */
export function FabricCraftPromise() {
  const [activeSizeRow, setActiveSizeRow] = useState(sizeGuideRows[2]);
  const { selectSizeAndScroll } = useStore();

  return (
    <section id="craft" className="section" style={{ background: 'rgba(237, 233, 254, 0.25)' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <Sparkles size={13} /> Our Craft Promise
            </span>
            <h2 className="section-title">Made Gentle for Childhood</h2>
            <p className="section-subtitle">
              Every stitch, seam, and organic fiber is chosen for all-day softness.
            </p>
          </div>
        </motion.div>

        <div className="craft-grid">
          {craftPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                className="craft-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ y: -5, boxShadow: 'var(--shadow-md)' }}
              >
                <div
                  className="craft-icon-wrap"
                  style={{ background: pillar.bg, color: pillar.color }}
                >
                  <Icon size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{pillar.body}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Quick Size Helper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          style={{
            marginTop: 28,
            background: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-soft)',
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              className="craft-icon-wrap"
              style={{ background: 'var(--pastel-pink)', color: 'var(--pastel-pink-deep)' }}
            >
              <Ruler size={22} />
            </div>
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                Interactive Fit Guide: Size {activeSizeRow.size}
              </strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Age {activeSizeRow.age} • Height {activeSizeRow.height} • Chest {activeSizeRow.chest}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {sizeGuideRows.map((row) => (
              <button
                key={row.size}
                type="button"
                className={`size-chip ${activeSizeRow.size === row.size ? 'active' : ''}`}
                onClick={() => setActiveSizeRow(row)}
              >
                {row.size}
              </button>
            ))}
            <motion.button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginLeft: 6 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => selectSizeAndScroll(activeSizeRow.size)}
            >
              Shop {activeSizeRow.size}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   4. Animated FAQ Accordion
   -------------------------------------------------------------------------- */
export function FaqAccordion() {
  const [openId, setOpenId] = useState(faqs[0].id);

  return (
    <section id="faq" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          style={{ justifyContent: 'center', textAlign: 'center' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <span className="section-eyebrow">
              <HelpCircle size={13} /> Helpful Answers
            </span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle" style={{ margin: '8px auto 0' }}>
              Everything parents ask about sizing, organic fabrics, and exchanges.
            </p>
          </div>
        </motion.div>

        <div className="faq-list">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: 'grid', placeItems: 'center', flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color="var(--pastel-pink-deep)" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="faq-answer">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
