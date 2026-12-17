import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'little_style_cart_v1',
  wishlist: 'little_style_wishlist_v1',
  recent: 'little_style_recent_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  // Persistent shopping states
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    readStorage(STORAGE_KEYS.recent, [])
  );

  // Catalog filter & sort states
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiltering, setIsFiltering] = useState(false);

  // UI drawers & modals
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null);

  // Promo & notifications
  const [promoCode, setPromoCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [toasts, setToasts] = useState([]);

  // Persist cart, wishlist, and recently viewed items
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyViewedIds]);

  // Brief smooth skeleton feedback when switching main category tabs
  const triggerFilterPulse = () => {
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 260);
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  // Cart actions
  const addToCart = (product, options = {}) => {
    const size = options.size || product.sizes[0];
    const color = options.color || product.colors[0].name;
    const quantity = options.quantity || 1;
    const itemKey = `${product.id}-${size}-${color}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          color,
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name}" (${size}) to bag`);
  };

  const updateCartQuantity = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setDiscountRate(0);
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    const exists = wishlist.includes(product.id);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
    showToast(
      exists ? `Removed "${product.name}" from wishlist` : `Saved "${product.name}" to wishlist`
    );
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // Quick View & Recently Viewed tracking
  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setRecentlyViewedIds((prev) => {
      const next = [product.id, ...prev.filter((id) => id !== product.id)];
      return next.slice(0, 6);
    });
  };

  const closeQuickView = () => setQuickViewProduct(null);

  // Category selection with smooth scroll to catalog
  const selectCategoryAndScroll = (category) => {
    setActiveCategory(category);
    triggerFilterPulse();
    const target = document.getElementById('catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Size/age selection with smooth scroll to catalog
  const selectSizeAndScroll = (size) => {
    setActiveCategory('All');
    setSelectedSize(size);
    triggerFilterPulse();
    const target = document.getElementById('catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setSelectedSize('All');
    setSelectedColor('All');
    setSortBy('featured');
    setSearchQuery('');
  };

  const applyPromoCode = (codeInput) => {
    const normalized = codeInput.trim().toUpperCase();
    if (normalized === 'LITTLE15' || normalized === 'PASTEL15') {
      setPromoCode(normalized);
      setDiscountRate(0.15);
      showToast(`Promo ${normalized} applied: 15% off!`);
      return true;
    }
    showToast('Try code LITTLE15 for 15% off', 'info');
    return false;
  };

  // Derived filtered & sorted catalog
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSize = selectedSize === 'All' || item.sizes.includes(selectedSize);
      const matchesColor =
        selectedColor === 'All' ||
        item.colors.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase());
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSize && matchesColor && matchesSearch;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [activeCategory, selectedSize, selectedColor, sortBy, searchQuery]);

  // Derived collections
  const wishlistProducts = useMemo(
    () => products.filter((item) => wishlist.includes(item.id)),
    [wishlist]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => products.find((item) => item.id === id))
        .filter(Boolean),
    [recentlyViewedIds]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartDiscount = cartSubtotal * discountRate;
  const freeShippingThreshold = 75;
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= freeShippingThreshold ? 0 : 6.95;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + shippingFee);

  const value = {
    products,
    filteredProducts,
    wishlistProducts,
    recentlyViewedProducts,
    cart,
    wishlist,
    cartCount,
    cartSubtotal,
    cartDiscount,
    shippingFee,
    cartTotal,
    freeShippingThreshold,
    activeCategory,
    setActiveCategory: (cat) => {
      setActiveCategory(cat);
      triggerFilterPulse();
    },
    selectedSize,
    setSelectedSize,
    selectedColor,
    setSelectedColor,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    isFiltering,
    quickViewProduct,
    openQuickView,
    closeQuickView,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    infoModal,
    setInfoModal,
    promoCode,
    discountRate,
    applyPromoCode,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isInWishlist,
    selectCategoryAndScroll,
    selectSizeAndScroll,
    resetFilters,
    toasts,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
