import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const guideDetails = {
  shipping: {
    title: 'Shipping & Delivery',
    body: 'Orders ship within 1 business day in plastic-free kraft pouches. Enjoy complimentary express shipping on orders over $75, or $6.95 flat-rate standard delivery.',
  },
  returns: {
    title: '30-Day Easy Exchanges',
    body: 'Kids grow fast! Unworn items with tags attached can be exchanged for a new size or returned for a full refund within 30 days at no extra cost.',
  },
  sizing: {
    title: 'Toddler & Kids Size Guide',
    body: '2Y (Height 33–36 in) • 3Y (36–39 in) • 4Y (39–42 in) • 5Y (42–45 in) • 6Y (45–48 in) • 7Y–8Y (48–52 in). All pieces are pre-washed for true-to-age comfort.',
  },
};

export default function Footer() {
  const { selectCategoryAndScroll, setInfoModal, setIsCartOpen, setIsWishlistOpen } = useStore();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: '#ffffff', marginBottom: 12 }}>
              <span className="brand-badge">
                <Sparkles size={18} />
              </span>
              <span>LITTLE STYLE</span>
            </div>
            <p style={{ color: '#c9bfd4', fontSize: '0.92rem', maxWidth: 300 }}>
              A modern pastel boutique crafting soft, organic clothing for curious kids aged 2–8
              years.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Shop</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => selectCategoryAndScroll('Dresses')}>
                  Dresses
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCategoryAndScroll('Sets & Rompers')}>
                  Sets &amp; Rompers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCategoryAndScroll('Knitwear')}>
                  Knitwear
                </button>
              </li>
              <li>
                <button type="button" onClick={() => selectCategoryAndScroll('Outerwear')}>
                  Outerwear
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Customer Care</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => setInfoModal(guideDetails.shipping)}>
                  Shipping &amp; Delivery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setInfoModal(guideDetails.returns)}>
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setInfoModal(guideDetails.sizing)}>
                  Size Guide (2Y–8Y)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Your Account</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => setIsCartOpen(true)}>
                  Shopping Bag
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setIsWishlistOpen(true)}>
                  Saved Wishlist
                </button>
              </li>
              <li>
                <a href="#newsletter">Join Little Style Club</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 LITTLE STYLE Boutique. Crafted with organic cotton &amp; care.</span>
          <span>Use code LITTLE15 for 15% off</span>
        </div>
      </div>
    </footer>
  );
}
