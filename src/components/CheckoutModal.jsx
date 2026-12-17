import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, cartTotal, clearCart } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [orderDone, setOrderDone] = useState(false);

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setOrderDone(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderDone(true);
    clearCart();
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          className="backdrop-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Checkout"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(540px, 100%)',
              background: 'var(--bg-white)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              padding: 28,
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={handleClose}
              aria-label="Close checkout"
            >
              <X size={18} />
            </button>

            {orderDone ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '24px 10px' }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: 'var(--pastel-mint)',
                    color: '#2f855a',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <CheckCircle2 size={38} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
                  Order Confirmed!
                </h2>
                <p style={{ color: 'var(--text-muted)', margin: '10px 0 22px' }}>
                  Thank you, {form.fullName || 'friend'}! Your LITTLE STYLE boutique package is
                  being lovingly packed and a confirmation was sent to{' '}
                  <strong>{form.email || 'your inbox'}</strong>.
                </p>
                <button type="button" className="btn btn-primary" onClick={handleClose}>
                  Continue Shopping
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CreditCard size={20} color="var(--pastel-pink-deep)" />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                    Express Checkout
                  </h2>
                </div>

                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: 14,
                    background: 'var(--bg-cream)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 700,
                  }}
                >
                  <span>{cart.length} item line(s) in bag</span>
                  <span>Total: ${cartTotal.toFixed(2)}</span>
                </div>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.86rem', fontWeight: 700 }}>
                  Parent / Recipient Name
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Maya Patel"
                    style={inputStyle}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.86rem', fontWeight: 700 }}>
                  Email for Order Updates
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="maya@example.com"
                    style={inputStyle}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.86rem', fontWeight: 700 }}>
                  Shipping Address
                  <input
                    required
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="42 Blossom Lane"
                    style={inputStyle}
                  />
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.86rem', fontWeight: 700 }}>
                    City
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Portland"
                      style={inputStyle}
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.86rem', fontWeight: 700 }}>
                    Postal Code
                    <input
                      required
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      placeholder="97205"
                      style={inputStyle}
                    />
                  </label>
                </div>

                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <ShieldCheck size={15} color="#2f855a" /> Plastic-free gift-ready boutique packaging included.
                </div>

                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Place Order (${cartTotal.toFixed(2)})
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputStyle = {
  padding: '10px 14px',
  borderRadius: 12,
  border: '1.5px solid var(--border-soft)',
  background: 'var(--bg-cream)',
  fontSize: '0.94rem',
  color: 'var(--text-dark)',
};
