/**
 * Utility functions for the application
 * Common helpers for cart management, validation, formatting, etc.
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Format currency to USD
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Calculate cart total with tax
 * @param {Array} items - Cart items array
 * @param {number} taxRate - Tax rate (default 0.1 for 10%)
 * @returns {Object} Totals object with subtotal, tax, and total
 */
export const calculateCartTotal = (items, taxRate = 0.1) => {
  if (!Array.isArray(items) || items.length === 0) {
    return { subtotal: 0, tax: 0, total: 0 };
  }

  const subtotal = items.reduce((sum, item) => {
    return sum + (item.price * (item.quantity || 1));
  }, 0);

  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
};

/**
 * Apply coupon discount
 * @param {number} amount - Original amount
 * @param {Object} coupon - Coupon object with discount property
 * @returns {number} Discounted amount
 */
export const applyCoupon = (amount, coupon) => {
  if (!coupon || !coupon.discount) return amount;
  const discountAmount = amount * coupon.discount;
  return parseFloat((amount - discountAmount).toFixed(2));
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text with ellipsis
 */
export const truncateText = (text, length = 100) => {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + '...';
};

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Sort products by criteria
 * @param {Array} products - Products array
 * @param {string} sortBy - Sort criteria ('price-asc', 'price-desc', 'rating', 'newest')
 * @returns {Array} Sorted products
 */
export const sortProducts = (products, sortBy) => {
  if (!Array.isArray(products)) return [];
  
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    case 'price-desc':
      return sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    case 'rating':
      return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'newest':
      return sorted.reverse();
    default:
      return sorted;
  }
};

/**
 * Filter products by category
 * @param {Array} products - Products array
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered products
 */
export const filterByCategory = (products, category) => {
  if (!category || category === 'All' || !Array.isArray(products)) {
    return products;
  }
  return products.filter(p => p.category === category);
};

/**
 * Search products by term
 * @param {Array} products - Products array
 * @param {string} term - Search term
 * @returns {Array} Matching products
 */
export const searchProducts = (products, term) => {
  if (!term || !Array.isArray(products)) return products;
  
  const lowerTerm = term.toLowerCase();
  return products.filter(p =>
    (p.name && p.name.toLowerCase().includes(lowerTerm)) ||
    (p.title && p.title.toLowerCase().includes(lowerTerm)) ||
    (p.description && p.description.toLowerCase().includes(lowerTerm)) ||
    (p.category && p.category.toLowerCase().includes(lowerTerm))
  );
};

/**
 * Get local storage item with error handling
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if not found
 * @returns {*} Stored value or default
 */
export const getStorageItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
};

/**
 * Set local storage item with error handling
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} Success status
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
};

/**
 * Debounce function for performance
 * @param {Function} func - Function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Format date to readable string
 * @param {Date|string} date - Date to format
 * @returns {string} Formatted date
 */
export const formatDate = (date) => {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export default {
  validateEmail,
  formatCurrency,
  calculateCartTotal,
  applyCoupon,
  truncateText,
  generateId,
  sortProducts,
  filterByCategory,
  searchProducts,
  getStorageItem,
  setStorageItem,
  debounce,
  formatDate,
};
