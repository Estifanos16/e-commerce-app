/**
 * API utility functions for consistent API calls
 * Handles error handling, timeouts, and request formatting
 */

import axios from 'axios';
import CONFIG from './config';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: CONFIG.API.BASE_URL,
  timeout: CONFIG.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging and error handling
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

/**
 * API Methods for Products
 */
export const productAPI = {
  /**
   * Fetch all products with optional filtering
   * @param {string} category - Optional category filter
   * @returns {Promise<Array>} List of products
   */
  getAll: async (category = null) => {
    try {
      const params = category ? { category } : {};
      const response = await apiClient.get(CONFIG.API.PRODUCTS, { params });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  /**
   * Fetch a single product by ID
   * @param {string} id - Product ID
   * @returns {Promise<Object>} Product details
   */
  getById: async (id) => {
    try {
      const response = await apiClient.get(`${CONFIG.API.PRODUCTS}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  /**
   * Add a new product
   * @param {Object} productData - Product information
   * @returns {Promise<Object>} Created product
   */
  add: async (productData) => {
    try {
      const { name, price, image, description, category } = productData;
      
      // Validation
      if (!name || !price || !image || !description || !category) {
        throw new Error('Missing required product fields');
      }

      const response = await apiClient.post(CONFIG.API.ADD_PRODUCT, {
        name: name.trim(),
        price: parseFloat(price),
        image: image.trim(),
        description: description.trim(),
        category: category.trim(),
      });
      return response.data;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  },

  /**
   * Delete a product
   * @param {string} id - Product ID
   * @returns {Promise<Object>} Deletion response
   */
  delete: async (id) => {
    try {
      const response = await apiClient.delete(`${CONFIG.API.DELETE_PRODUCT.replace(':id', id)}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting product ${id}:`, error);
      throw error;
    }
  },
};

/**
 * API Methods for Categories
 */
export const categoryAPI = {
  /**
   * Fetch all product categories
   * @returns {Promise<Array>} List of categories
   */
  getAll: async () => {
    try {
      const response = await apiClient.get(CONFIG.API.CATEGORIES);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },
};

/**
 * API Methods for Recommendations
 */
export const recommendationAPI = {
  /**
   * Get product recommendations
   * @param {Array} history - Purchase history array
   * @returns {Promise<Array>} Recommended products
   */
  getRecommendations: async (history = []) => {
    try {
      // Use ML backend if available, fallback to main backend
      const baseUrl = CONFIG.API.ML_BACKEND_URL || CONFIG.API.BASE_URL;
      const response = await axios.post(`${baseUrl}${CONFIG.API.RECOMMEND}`, {
        history: history || [],
      }, {
        timeout: CONFIG.API_TIMEOUT,
      });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      // Return empty array on failure instead of throwing
      return [];
    }
  },
};

/**
 * Generic API error handler
 * @param {Error} error - Error object
 * @returns {string} User-friendly error message
 */
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.error || 'Server error occurred';
  } else if (error.request) {
    // Request made but no response
    return 'Unable to reach server. Please check your connection.';
  } else {
    // Error in request setup
    return error.message || 'An unexpected error occurred';
  }
};

export default apiClient;
