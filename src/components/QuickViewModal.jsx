import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist } =
    useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0]);
      setSelectedColor(quickViewProduct.colors[0].name);
      setQuantity(1);
      setActiveImage(quickViewProduct.image);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  const wishlisted = quickViewProduct ? isInWishlist(quickViewProduct.id) : false;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          className="backdrop-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${quickViewProduct.name} quick view`}
            className="quickview-modal"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 310, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={closeQuickView}
              aria-label="Close quick view"
            >
              <X size={18} />
            </button>

            {/* Left Interactive 3D Product Image Gallery */}
            <div style={{ padding: 24, background: 'var(--bg-soft)' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  aspectRatio: '4 / 4.6',
                  background: '#ffffff',
                  perspective: 900,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={activeImage || quickViewProduct.image}
                    alt={quickViewProduct.name}
                    initial={{ opacity: 0, scale: 0.94, rotateY: 16, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.96, rotateY: -12 }}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </AnimatePresence>
              </div>

              {quickViewProduct.hoverImage && (
                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  {[quickViewProduct.image, quickViewProduct.hoverImage].map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 12,
                        overflow: 'hidden',
                        border:
                          activeImage === imgUrl
                            ? '2.5px solid var(--pastel-pink-deep)'
                            : '2px solid transparent',
                      }}
                    >
                      <img
                        src={imgUrl}
                        alt={`${quickViewProduct.name} view ${idx + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Product Options */}
            <div
              style={{
                padding: '28px 28px 28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                  {quickViewProduct.brand}
                </span>
                <span className="product-rating" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                  <Star size={14} fill="#e6a832" color="#e6a832" />
                  <span style={{ color: 'var(--text-dark)' }}>{quickViewProduct.rating}</span>
                  <span style={{ color: 'var(--text-light)' }}>
                    ({quickViewProduct.reviews} reviews)
                  </span>
                </span>
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  lineHeight: 1.2,
                }}
              >
                {quickViewProduct.name}
              </h2>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--pastel-pink-deep)',
                  }}
                >
                  ${quickViewProduct.price.toFixed(2)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="product-original-price">
                    ${quickViewProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {quickViewProduct.description}
              </p>

              {/* Color Selection */}
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, marginBottom: 8 }}>
                  Color: <span style={{ color: 'var(--text-muted)' }}>{selectedColor}</span>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={`Select color ${c.name}`}
                      onClick={() => setSelectedColor(c.name)}
                      className={`color-swatch-btn ${selectedColor === c.name ? 'active' : ''}`}
                      style={{ width: 28, height: 28, background: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, marginBottom: 8 }}>
                  Size: <span style={{ color: 'var(--text-muted)' }}>{selectedSize}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`size-chip ${selectedSize === size ? 'active' : ''}`}
                      style={{ padding: '7px 14px' }}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1.5px solid var(--border-soft)',
                    borderRadius: 999,
                    padding: '4px 8px',
                    gap: 10,
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{ width: 28, height: 28, display: 'grid', placeItems: 'center' }}
                  >
                    <Minus size={15} />
                  </button>
                  <span style={{ fontWeight: 800, minWidth: 18, textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{ width: 28, height: 28, display: 'grid', placeItems: 'center' }}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <motion.button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    addToCart(quickViewProduct, {
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                    });
                    closeQuickView();
                  }}
                >
                  <ShoppingBag size={17} /> Add to Bag
                </motion.button>

                <motion.button
                  type="button"
                  className="icon-btn"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => toggleWishlist(quickViewProduct)}
                  aria-label="Toggle wishlist"
                  style={{
                    color: wishlisted ? 'var(--pastel-pink-deep)' : 'var(--text-dark)',
                    borderColor: wishlisted ? 'var(--pastel-pink-deep)' : 'var(--border-soft)',
                  }}
                >
                  <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
                </motion.button>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-cream)',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ShieldCheck size={16} color="var(--pastel-lavender-deep)" />
                <span>Fabric: {quickViewProduct.fabric}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
