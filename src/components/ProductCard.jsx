import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check, Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Lightweight 3D tilt & dynamic specular light tracking pointer position
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), { stiffness: 240, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), { stiffness: 240, damping: 24 });
  const glowX = useTransform(mouseX, (v) => `${v * 100}%`);
  const glowY = useTransform(mouseY, (v) => `${v * 100}%`);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(255, 255, 255, 0.38), transparent 58%)`;

  const wishlisted = isInWishlist(product.id);

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, {
      size: product.sizes[0],
      color: product.colors[0].name,
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="product-card-perspective">
      <motion.article
        ref={cardRef}
        layout
        className="product-card product-card-3d"
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
        whileHover={{ y: -6 }}
      >
        {!prefersReduced && (
          <motion.div className="product-light-sheen" style={{ background: sheenBg }} />
        )}
      {/* Product Image Stage */}
      <div
        className="product-media"
        onClick={() => openQuickView(product)}
        style={{ cursor: 'pointer' }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-img product-img-primary"
          loading="lazy"
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            className="product-img product-img-secondary"
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="product-badges">
          {product.discount > 0 && (
            <span className="product-badge badge-discount">-{product.discount}%</span>
          )}
          {product.isNew && <span className="product-badge badge-new">NEW</span>}
          {product.isBestSeller && !product.isNew && (
            <span className="product-badge badge-bestseller">BESTSELLER</span>
          )}
        </div>

        {/* Animated Wishlist Heart */}
        <motion.button
          type="button"
          className={`wishlist-fab ${wishlisted ? 'active' : ''}`}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          whileHover={{ scale: 1.15, rotate: wishlisted ? 0 : -8 }}
          whileTap={{ scale: 0.8 }}
          animate={wishlisted ? { scale: [1, 1.32, 0.95, 1] } : { scale: 1 }}
          transition={{ duration: 0.38 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
        >
          <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Hover Quick View & Add to Cart Controls */}
        <div className="product-quick-actions">
          <motion.button
            type="button"
            className="quick-action-btn quick-view-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
          >
            <Eye size={14} /> Quick View
          </motion.button>

          <motion.button
            type="button"
            className="quick-action-btn quick-add-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleQuickAdd}
          >
            {justAdded ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Product Details */}
      <div className="product-body">
        <div className="product-meta-row">
          <span>{product.category}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            <Star size={13} fill="#e6a832" color="#e6a832" />
            <span style={{ color: 'var(--text-dark)' }}>{product.rating}</span>
            <span style={{ color: 'var(--text-light)' }}>({product.reviews})</span>
          </span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            style={{ textAlign: 'left', font: 'inherit', color: 'inherit' }}
          >
            {product.name}
          </button>
        </h3>

        <div className="product-colors-row" aria-label="Available colors">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="product-color-dot"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginLeft: 4 }}>
            {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
          </span>
        </div>

        <div className="product-price-row">
          <div>
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <motion.button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleQuickAdd}
          >
            {justAdded ? 'Added!' : '+ Bag'}
          </motion.button>
        </div>
      </div>
    </motion.article>
    </div>
  );
}
