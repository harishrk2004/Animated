import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RotatingBag3D } from './CinematicMotion';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    shippingFee,
    cartTotal,
    freeShippingThreshold,
    promoCode,
    applyPromoCode,
    updateCartQuantity,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    selectCategoryAndScroll,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);
  const amountRemaining = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShoppingBag size={20} color="var(--pastel-pink-deep)" />
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
              >
                <X size={18} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div
                style={{
                  padding: '12px 24px',
                  background: 'var(--pastel-sky)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Truck size={15} />
                  {amountRemaining > 0 ? (
                    <span>Add ${amountRemaining.toFixed(2)} more for free express shipping!</span>
                  ) : (
                    <span>Unlocked! Free express shipping is active.</span>
                  )}
                </div>
                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.75)',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeShippingProgress}%` }}
                    transition={{ duration: 0.4 }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--pastel-pink-deep), var(--pastel-lavender-deep))',
                    }}
                  />
                </div>
              </div>
            )}

            <div className="drawer-body">
              {cart.length === 0 ? (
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
                  <RotatingBag3D size={76} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    Your bag is feeling light
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Explore soft pastel dresses, rompers, and knitwear for little adventures.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setIsCartOpen(false);
                      selectCategoryAndScroll('All');
                    }}
                  >
                    Explore Collection
                  </button>
                </motion.div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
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
                          style={{
                            width: 76,
                            height: 88,
                            borderRadius: 12,
                            objectFit: 'cover',
                          }}
                        />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                            <strong style={{ fontSize: '0.94rem', lineHeight: 1.3 }}>
                              {item.name}
                            </strong>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeFromCart(item.key)}
                              style={{ color: 'var(--text-light)' }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Size {item.size} • {item.color}
                          </div>

                          <div
                            style={{
                              marginTop: 'auto',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <div
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 8,
                                background: '#ffffff',
                                border: '1px solid var(--border-soft)',
                                borderRadius: 999,
                                padding: '2px 8px',
                              }}
                            >
                              <button
                                type="button"
                                aria-label="Decrease item quantity"
                                onClick={() => updateCartQuantity(item.key, -1)}
                              >
                                <Minus size={13} />
                              </button>
                              <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase item quantity"
                                onClick={() => updateCartQuantity(item.key, 1)}
                              >
                                <Plus size={13} />
                              </button>
                            </div>

                            <strong style={{ fontFamily: 'var(--font-display)' }}>
                              ${(item.price * item.quantity).toFixed(2)}
                            </strong>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                {/* Promo Code Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (codeInput.trim()) applyPromoCode(codeInput);
                  }}
                  style={{ display: 'flex', gap: 8, marginBottom: 14 }}
                >
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      background: '#ffffff',
                      border: '1px solid var(--border-soft)',
                      borderRadius: 999,
                      padding: '6px 12px',
                    }}
                  >
                    <Tag size={14} color="var(--text-muted)" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder={promoCode ? `Applied: ${promoCode}` : 'Promo code (try LITTLE15)'}
                      aria-label="Promo code"
                      style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-secondary btn-sm">
                    Apply
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                    <strong>${cartSubtotal.toFixed(2)}</strong>
                  </div>
                  {cartDiscount > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        color: 'var(--pastel-pink-deep)',
                      }}
                    >
                      <span>Discount ({promoCode})</span>
                      <strong>-${cartDiscount.toFixed(2)}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                    <strong>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</strong>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '1.1rem',
                      paddingTop: 8,
                      borderTop: '1px solid var(--border-soft)',
                      marginTop: 4,
                    }}
                  >
                    <strong>Total</strong>
                    <strong style={{ fontFamily: 'var(--font-display)' }}>
                      ${cartTotal.toFixed(2)}
                    </strong>
                  </div>
                </div>

                <motion.button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 14 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </motion.button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
