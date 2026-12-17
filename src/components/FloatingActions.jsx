import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function FloatingActions() {
  const { cartCount, setIsCartOpen } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-actions">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="back-to-top-btn"
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="floating-cart-btn"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsCartOpen(true)}
        aria-label={`Open shopping bag with ${cartCount} items`}
      >
        <ShoppingBag size={18} />
        <span>Bag</span>
        <motion.span
          key={cartCount}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          style={{
            background: '#ffffff',
            color: 'var(--pastel-pink-deep)',
            borderRadius: '999px',
            padding: '2px 8px',
            fontSize: '0.8rem',
          }}
        >
          {cartCount}
        </motion.span>
      </motion.button>
    </div>
  );
}
