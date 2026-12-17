import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const navItems = [
  { label: 'Categories', href: '#categories' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Shop All', href: '#catalog' },
  { label: 'Style Quiz', href: '#style-quiz' },
  { label: 'Gift Box', href: '#gift-studio' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('#categories');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveNav(href);
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`navbar-wrap ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              className="icon-btn mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </motion.button>

            <a
              href="#top"
              className="brand-logo"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <motion.span
                className="brand-badge"
                whileHover={{ rotate: 10, scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 320 }}
              >
                <Sparkles size={19} />
              </motion.span>
              <span>LITTLE STYLE</span>
            </a>
          </div>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeNav === item.href ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <motion.button
              type="button"
              className="icon-btn"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
            >
              <Search size={18} />
            </motion.button>

            <motion.button
              type="button"
              className="icon-btn"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Open wishlist (${wishlist.length} items)`}
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <motion.span
                  key={wishlist.length}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="badge-count"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </motion.button>

            <motion.button
              type="button"
              className="icon-btn"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="badge-count"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.aside
              className="drawer-panel left"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile menu"
            >
              <div className="drawer-header">
                <span className="brand-logo" style={{ fontSize: '1.15rem' }}>
                  <span className="brand-badge" style={{ width: 32, height: 32 }}>
                    <Sparkles size={16} />
                  </span>
                  LITTLE STYLE
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {navItems.map((item, idx) => (
                  <motion.button
                    key={item.href}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: '14px',
                      fontWeight: 700,
                      fontSize: '1rem',
                      background: activeNav === item.href ? 'var(--pastel-pink)' : 'var(--bg-cream)',
                      color: 'var(--text-dark)',
                    }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
