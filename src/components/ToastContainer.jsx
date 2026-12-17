import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast, setIsCartOpen } = useStore();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className="toast-item"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          >
            {toast.type === 'info' ? (
              <Info size={16} color="#93c5fd" />
            ) : (
              <CheckCircle2 size={16} color="#86efac" />
            )}
            <span>{toast.message}</span>
            {toast.message.includes('bag') && (
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                style={{
                  color: '#fbcfe8',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  textDecoration: 'underline',
                }}
              >
                View Bag
              </button>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: '#c9bfd4', display: 'grid', placeItems: 'center' }}
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
