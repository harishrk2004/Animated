import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const quickKeywords = ['Dress', 'Cardigan', 'Romper', 'Jacket', 'Tulle', 'Shoes'];

export default function SearchOverlay() {
  const {
    products,
    isSearchOpen,
    setIsSearchOpen,
    setSearchQuery,
    openQuickView,
    selectCategoryAndScroll,
  } = useStore();

  const [localQuery, setLocalQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const trimmed = localQuery.trim().toLowerCase();
  const suggestions = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 4);

  const handleApplySearch = (e) => {
    e.preventDefault();
    setSearchQuery(localQuery);
    setIsSearchOpen(false);
    selectCategoryAndScroll('All');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          className="backdrop-overlay"
          style={{ alignItems: 'flex-start', paddingTop: '8vh' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search boutique"
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(680px, 100%)',
              background: 'var(--bg-white)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              padding: 24,
            }}
          >
            <form
              onSubmit={handleApplySearch}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'var(--bg-cream)',
                borderRadius: 999,
                padding: '10px 18px',
                border: '1.5px solid var(--border-soft)',
              }}
            >
              <Search size={19} color="var(--pastel-pink-deep)" />
              <input
                type="search"
                autoFocus
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search dresses, knitwear, rompers, shoes..."
                aria-label="Search kids fashion products"
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '1rem',
                  color: 'var(--text-dark)',
                }}
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={19} />
              </button>
            </form>

            {/* Popular Keyword Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  marginRight: 4,
                }}
              >
                <Sparkles size={13} color="var(--pastel-lavender-deep)" /> Popular:
              </span>
              {quickKeywords.map((word) => (
                <button
                  key={word}
                  type="button"
                  className="size-chip"
                  onClick={() => setLocalQuery(word)}
                >
                  {word}
                </button>
              ))}
            </div>

            {/* Live Suggestions */}
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: 10,
                }}
              >
                {trimmed ? `Matches (${suggestions.length})` : 'Featured Suggestions'}
              </div>

              {suggestions.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '18px 0' }}>
                  No products matched "{localQuery}". Try "Dress", "Linen", or "Jacket".
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 320, overflowY: 'auto' }}>
                  {suggestions.slice(0, 6).map((item) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ x: 4 }}
                      onClick={() => {
                        setIsSearchOpen(false);
                        openQuickView(item);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: 10,
                        borderRadius: 14,
                        background: 'var(--bg-cream)',
                        textAlign: 'left',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 52, height: 58, borderRadius: 10, objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{item.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {item.category} • ${item.price.toFixed(2)}
                        </div>
                      </div>
                      <ArrowRight size={16} color="var(--text-muted)" />
                    </motion.button>
                  ))}
                </div>
              )}

              {trimmed && suggestions.length > 0 && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: 14, width: '100%' }}
                  onClick={handleApplySearch}
                >
                  Show All Results in Catalog
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
