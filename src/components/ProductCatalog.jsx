import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { allColors, allSizes } from '../data/products';
import { categories } from '../data/storeContent';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

const filterCategories = ['All', ...categories.map((c) => c.id)];

export default function ProductCatalog() {
  const {
    filteredProducts,
    activeCategory,
    setActiveCategory,
    selectedSize,
    setSelectedSize,
    selectedColor,
    setSelectedColor,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    isFiltering,
    resetFilters,
  } = useStore();

  const hasActiveFilters =
    activeCategory !== 'All' ||
    selectedSize !== 'All' ||
    selectedColor !== 'All' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'featured';

  return (
    <section id="catalog" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-eyebrow">
              <Sparkles size={13} /> Full Collection
            </span>
            <h2 className="section-title">Explore All Kids Fashion</h2>
            <p className="section-subtitle">
              Filter by category, age size, pastel shade, or sort by price and ratings.
            </p>
          </div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'style' : 'styles'}
          </div>
        </motion.div>

        {/* Interactive Filter & Sort Toolbar */}
        <div className="catalog-controls">
          <div className="catalog-top-row">
            <div className="category-pills" role="tablist" aria-label="Product categories">
              {filterCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`category-pill-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeCategoryPill"
                        className="category-pill-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'var(--bg-cream)',
                  border: '1.5px solid var(--border-soft)',
                  borderRadius: '999px',
                  padding: '6px 14px',
                }}
              >
                <Search size={15} color="var(--text-muted)" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by keyword..."
                  aria-label="Filter catalog by keyword"
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: '0.88rem',
                    width: 155,
                    color: 'var(--text-dark)',
                  }}
                />
              </div>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <SlidersHorizontal size={15} color="var(--text-muted)" />
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Biggest Discount</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>
          </div>

          {/* Size & Color Filter Row */}
          <div className="catalog-bottom-row">
            <div className="filter-group">
              <span className="filter-label">Size:</span>
              {allSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-chip ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <span className="filter-label">Shade:</span>
              {allColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Filter by ${color.name}`}
                  className={`color-swatch-btn ${selectedColor === color.name ? 'active' : ''}`}
                  style={{
                    background:
                      color.name === 'All'
                        ? 'conic-gradient(#f4a9b8, #fde68a, #93c5fd, #c4b5fd, #f4a9b8)'
                        : color.hex,
                  }}
                  onClick={() => setSelectedColor(color.name)}
                />
              ))}

              {hasActiveFilters && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-secondary btn-sm"
                  style={{ marginLeft: 8 }}
                  onClick={resetFilters}
                >
                  <RotateCcw size={13} /> Reset
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Loading Skeletons OR Product Grid */}
        {isFiltering ? (
          <div className="products-grid" aria-busy="true" aria-label="Loading filtered products">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="skeleton-card">
                <div className="skeleton-shimmer skeleton-img" />
                <div className="skeleton-shimmer skeleton-line" style={{ width: '55%' }} />
                <div className="skeleton-shimmer skeleton-line" style={{ width: '80%' }} />
                <div className="skeleton-shimmer skeleton-line" style={{ width: '40%' }} />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div layout className="products-grid">
            <AnimatePresence>
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              background: 'var(--bg-white)',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--border-soft)',
              padding: '54px 24px',
              textAlign: 'center',
            }}
          >
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700 }}>
              No matching outfits found
            </p>
            <p style={{ color: 'var(--text-muted)', margin: '8px 0 20px' }}>
              Try clearing one of your size, shade, or search filters.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Show All Outfits
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
