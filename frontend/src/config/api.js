/**
 * API Configuration
 *
 * Centralized configuration for backend API URL.
 * Can be overridden using VITE_API_URL environment variable.
 */

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

/**
 * Helper function to construct full API URLs from relative paths
 * @param {string} path - Relative or absolute URL path
 * @returns {string} Full URL
 */
export const getFullUrl = (path) => {
  if (!path) return '';
  return path.startsWith('http') ? path : `${API_BASE_URL}${path}`;
};
