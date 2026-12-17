import { motion } from 'framer-motion';
import { Grid } from 'lucide-react';
import { categories } from '../data/storeContent';
import { useStore } from '../context/StoreContext';

export default function ShopByCategory() {
  const { activeCategory, selectCategoryAndScroll } = useStore();

  return (
    <section id="categories" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="section-eyebrow">
              <Grid size={13} /> Curated Wardrobe
            </span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Click any category to filter our pastel collection immediately.
            </p>
          </div>
          <motion.button
            type="button"
            className="btn btn-secondary btn-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => selectCategoryAndScroll('All')}
          >
            View All Styles
          </motion.button>
        </motion.div>

        <div className="category-grid">
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                type="button"
                className={`category-card ${isActive ? 'active' : ''}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => selectCategoryAndScroll(cat.id)}
              >
                <div className="category-img-wrap" style={{ background: cat.bg }}>
                  <img src={cat.image} alt={cat.label} loading="lazy" />
                </div>
                <span className="category-name">{cat.label}</span>
                <span className="category-count">{cat.count}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
