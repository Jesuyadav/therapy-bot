// Helper functions for the application

/**
 * Format a timestamp to a readable date/time
 * @param {Date|string|number} timestamp - The timestamp to format
 * @param {boolean} includeTime - Whether to include the time
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp, includeTime = true) => {
  const date = new Date(timestamp);
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...(includeTime && { hour: '2-digit', minute: '2-digit' })
  };
  
  return date.toLocaleDateString(undefined, options);
};

/**
 * Truncate a string to a specified length
 * @param {string} str - The string to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated string
 */
export const truncateString = (str, length = 50) => {
  if (!str || str.length <= length) return str;
  return `${str.substring(0, length)}...`;
};

/**
 * Debounce a function call
 * @param {Function} func - The function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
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
 * Get a color based on emotion
 * @param {string} emotion - The emotion to get a color for
 * @param {boolean} isDarkMode - Whether dark mode is enabled
 * @returns {string} Color hex code
 */
export const getEmotionColor = (emotion, isDarkMode = false) => {
  const colors = {
    // Light mode colors
    light: {
      joy: '#4CAF50',      // Green
      sadness: '#42A5F5',   // Blue
      anger: '#F44336',     // Red
      fear: '#FF9800',      // Orange
      surprise: '#9C27B0',  // Purple
      love: '#E91E63',      // Pink
      neutral: '#9E9E9E',   // Gray
      optimism: '#8BC34A',  // Light Green
      pessimism: '#78909C', // Blue Gray
      anxiety: '#FFB74D',   // Light Orange
      default: '#757575'    // Dark Gray
    },
    // Dark mode colors (slightly lighter for better visibility)
    dark: {
      joy: '#66BB6A',      // Lighter Green
      sadness: '#64B5F6',   // Lighter Blue
      anger: '#EF5350',     // Lighter Red
      fear: '#FFA726',      // Lighter Orange
      surprise: '#AB47BC',  // Lighter Purple
      love: '#EC407A',      // Lighter Pink
      neutral: '#BDBDBD',   // Lighter Gray
      optimism: '#9CCC65',  // Lighter Light Green
      pessimism: '#90A4AE', // Lighter Blue Gray
      anxiety: '#FFD54F',   // Lighter Light Orange
      default: '#9E9E9E'    // Lighter Dark Gray
    }
  };
  
  const mode = isDarkMode ? 'dark' : 'light';
  return colors[mode][emotion?.toLowerCase()] || colors[mode].default;
};

/**
 * Get a friendly message based on time of day
 * @returns {string} Greeting message
 */
export const getTimeBasedGreeting = () => {
  const hour = new Date().getHours();
  
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

/**
 * Check if the device is mobile
 * @returns {boolean} True if mobile device
 */
export const isMobileDevice = () => {
  return window.innerWidth <= 768;
};

/**
 * Generate a random ID
 * @param {number} length - Length of the ID
 * @returns {string} Random ID
 */
export const generateId = (length = 8) => {
  return Math.random().toString(36).substring(2, 2 + length);
};

/**
 * Safely parse JSON with error handling
 * @param {string} jsonString - JSON string to parse
 * @param {any} fallback - Fallback value if parsing fails
 * @returns {any} Parsed object or fallback
 */
export const safeJsonParse = (jsonString, fallback = {}) => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error parsing JSON:', error);
    return fallback;
  }
};

/**
 * Get a description for an emotion
 * @param {string} emotion - The emotion
 * @returns {string} Description of the emotion
 */
export const getEmotionDescription = (emotion) => {
  const descriptions = {
    joy: 'You seem happy and positive',
    sadness: 'You seem to be feeling down',
    anger: 'You seem frustrated or upset',
    fear: 'You seem worried or anxious',
    surprise: 'You seem surprised or astonished',
    love: 'You seem to be expressing affection',
    neutral: 'Your tone seems balanced',
    optimism: 'You seem hopeful about the future',
    pessimism: 'You seem concerned about outcomes',
    anxiety: 'You seem to be feeling anxious',
    default: 'I\'m here to listen'
  };
  
  return descriptions[emotion?.toLowerCase()] || descriptions.default;
};

export default {
  formatDate,
  truncateString,
  debounce,
  getEmotionColor,
  getTimeBasedGreeting,
  isMobileDevice,
  generateId,
  safeJsonParse,
  getEmotionDescription
};