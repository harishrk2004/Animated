import { motion } from 'framer-motion';
import { Award, Flame, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';

function HighlightRow({ id, eyebrow, title, subtitle, icon: Icon, items, bgTint }) {
  return (
    <section id={id} className="section" style={{ background: bgTint || 'transparent' }}>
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
              <Icon size={13} /> {eyebrow}
            </span>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
        </motion.div>

        <div className="products-grid">
          {items.map((product, idx) => (
            <ProductCard key={`${id}-${product.id}`} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProductHighlights() {
  const { products } = useStore();

  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const trending = products.filter((p) => p.isTrending).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <>
      <HighlightRow
        id="new-arrivals"
        eyebrow="Just Landed"
        title="New Arrivals"
        subtitle="Fresh pastel pieces from our Spring / Summer organic capsule."
        icon={Sparkles}
        items={newArrivals}
        bgTint="rgba(252, 231, 243, 0.24)"
      />

      <HighlightRow
        id="trending"
        eyebrow="Parent Favorites"
        title="Trending Now"
        subtitle="Play-ready silhouettes families are loving this week."
        icon={Flame}
        items={trending}
      />

      <HighlightRow
        id="best-sellers"
        eyebrow="Most Loved"
        title="Best Sellers"
        subtitle="Five-star wardrobe staples made to be handed down."
        icon={Award}
        items={bestSellers}
        bgTint="rgba(237, 233, 254, 0.28)"
      />
    </>
  );
}
