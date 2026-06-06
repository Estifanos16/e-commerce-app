/**
 * Configuration file for environment variables
 * Centralizes all API endpoints and environment settings
 */

const CONFIG = {
  // API Endpoints
  API: {
    BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001',
    ML_BACKEND_URL: process.env.REACT_APP_ML_BACKEND_URL || 'http://localhost:5001',
    
    PRODUCTS: '/api/products',
    PRODUCT_DETAIL: '/api/products/:id',
    CATEGORIES: '/api/categories',
    ADD_PRODUCT: '/api/add-product',
    DELETE_PRODUCT: '/api/delete-product/:id',
    RECOMMEND: '/api/recommend',
  },

  // Auth0 Configuration
  AUTH0: {
    DOMAIN: process.env.REACT_APP_AUTH0_DOMAIN || '',
    CLIENT_ID: process.env.REACT_APP_AUTH0_CLIENT_ID || '',
  },

  // Application Settings
  APP: {
    NAME: 'Surakshit Store',
    VERSION: '1.0.0',
    ITEMS_PER_PAGE: 10,
    CART_STORAGE_KEY: 'cart',
    ORDERS_STORAGE_KEY: 'orders',
  },

  // Coupon Codes
  COUPONS: {
    SAVE10: { code: 'SAVE10', discount: 0.10, description: '10% off' },
    SAVE20: { code: 'SAVE20', discount: 0.20, description: '20% off' },
  },

  // API Timeout (ms)
  API_TIMEOUT: 10000,

  // Feature Flags
  FEATURES: {
    ENABLE_ADMIN_PANEL: true,
    ENABLE_RECOMMENDATIONS: true,
    ENABLE_SEARCH: true,
  },
};

export default CONFIG;
