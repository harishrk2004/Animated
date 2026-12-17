import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    openQuickView,
    selectCategoryAndScroll,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWishlistOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Wishlist"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Heart size={20} color="var(--pastel-pink-deep)" fill="var(--pastel-pink-deep)" />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  Wishlist ({wishlistProducts.length})
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body">
              {wishlistProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    textAlign: 'center',
                    padding: '60px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: '50%',
                      background: 'var(--pastel-lavender)',
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--pastel-lavender-deep)',
                    }}
                  >
                    <Heart size={32} />
                  </motion.div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    No saved favorites yet
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Tap the heart icon on any outfit to save it here for later.
                  </p>
                  <button
                    type="button"
                    className="btn btn-lavender"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      selectCategoryAndScroll('All');
                    }}
                  >
                    Browse Styles
                  </button>
                </motion.div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <AnimatePresence>
                    {wishlistProducts.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '76px 1fr',
                          gap: 14,
                          padding: 12,
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-soft)',
                          background: 'var(--bg-cream)',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onClick={() => {
                            setIsWishlistOpen(false);
                            openQuickView(item);
                          }}
                          style={{
                            width: 76,
                            height: 88,
                            borderRadius: 12,
                            objectFit: 'cover',
                            cursor: 'pointer',
                          }}
                        />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                            <strong style={{ fontSize: '0.94rem' }}>{item.name}</strong>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name} from wishlist`}
                              onClick={() => toggleWishlist(item)}
                              style={{ color: 'var(--text-light)' }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <div style={{ fontWeight: 800, color: 'var(--pastel-pink-deep)' }}>
                            ${item.price.toFixed(2)}
                          </div>

                          <div style={{ marginTop: 'auto', display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              style={{ flex: 1 }}
                              onClick={() => {
                                addToCart(item);
                                setIsWishlistOpen(false);
                              }}
                            >
                              <ShoppingBag size={14} /> Move to Bag
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
