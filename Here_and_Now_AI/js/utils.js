/**
 * utils.js
 * Utility functions and helpers for the portfolio application
 */

// ============================================================================
// DOM Query Helpers
// ============================================================================

/**
 * Select single element safely
 * @param {string} selector - CSS selector
 * @param {HTMLElement} context - Parent element to search within (optional)
 * @returns {HTMLElement|null} - Element or null if not found
 */
function selectElement(selector, context = document) {
  return context.querySelector(selector);
}

/**
 * Select multiple elements
 * @param {string} selector - CSS selector
 * @param {HTMLElement} context - Parent element to search within (optional)
 * @returns {NodeList} - NodeList of elements
 */
function selectElements(selector, context = document) {
  return context.querySelectorAll(selector);
}

/**
 * Select element by ID
 * @param {string} id - Element ID
 * @returns {HTMLElement|null} - Element or null if not found
 */
function selectById(id) {
  return document.getElementById(id);
}

/**
 * Check if element exists
 * @param {string|HTMLElement} selector - CSS selector or element
 * @returns {boolean} - True if element exists
 */
function elementExists(selector) {
  if (selector instanceof HTMLElement) {
    return !!selector;
  }
  return document.querySelector(selector) !== null;
}

// ============================================================================
// DOM Manipulation Helpers
// ============================================================================

/**
 * Add class to element
 * @param {HTMLElement} element - Element to modify
 * @param {string|string[]} classes - Class name or array of class names
 */
function addClass(element, classes) {
  if (!element) return;

  if (Array.isArray(classes)) {
    element.classList.add(...classes);
  } else {
    element.classList.add(classes);
  }
}

/**
 * Remove class from element
 * @param {HTMLElement} element - Element to modify
 * @param {string|string[]} classes - Class name or array of class names
 */
function removeClass(element, classes) {
  if (!element) return;

  if (Array.isArray(classes)) {
    element.classList.remove(...classes);
  } else {
    element.classList.remove(classes);
  }
}

/**
 * Toggle class on element
 * @param {HTMLElement} element - Element to modify
 * @param {string} className - Class name
 * @param {boolean} force - Force add (true) or remove (false) instead of toggle
 */
function toggleClass(element, className, force) {
  if (!element) return;
  element.classList.toggle(className, force);
}

/**
 * Check if element has class
 * @param {HTMLElement} element - Element to check
 * @param {string} className - Class name
 * @returns {boolean} - True if element has class
 */
function hasClass(element, className) {
  if (!element) return false;
  return element.classList.contains(className);
}

/**
 * Set multiple attributes on element
 * @param {HTMLElement} element - Element to modify
 * @param {object} attributes - Object with attribute names as keys
 */
function setAttributes(element, attributes) {
  if (!element) return;

  Object.entries(attributes).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      element.setAttribute(key, value);
    }
  });
}

/**
 * Set text content of element
 * @param {HTMLElement} element - Element to modify
 * @param {string} text - Text content
 */
function setText(element, text) {
  if (!element) return;
  element.textContent = text;
}

/**
 * Set HTML content of element
 * @param {HTMLElement} element - Element to modify
 * @param {string} html - HTML content
 */
function setHTML(element, html) {
  if (!element) return;
  element.innerHTML = html;
}

/**
 * Get text content of element
 * @param {HTMLElement} element - Element to read
 * @returns {string} - Text content
 */
function getText(element) {
  if (!element) return '';
  return element.textContent;
}

/**
 * Get computed style property value
 * @param {HTMLElement} element - Element to check
 * @param {string} property - CSS property name
 * @returns {string} - Computed value
 */
function getStyle(element, property) {
  if (!element) return '';
  return window.getComputedStyle(element).getPropertyValue(property);
}

/**
 * Set inline style properties
 * @param {HTMLElement} element - Element to modify
 * @param {object} styles - Object with CSS property names as keys
 */
function setStyles(element, styles) {
  if (!element) return;

  Object.entries(styles).forEach(([key, value]) => {
    // Convert camelCase to kebab-case
    const cssProperty = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    element.style[key] = value;
  });
}

/**
 * Clear inline styles
 * @param {HTMLElement} element - Element to modify
 */
function clearStyles(element) {
  if (!element) return;
  element.style.cssText = '';
}

// ============================================================================
// Event Listener Helpers
// ============================================================================

/**
 * Add event listener(s) to element
 * @param {HTMLElement} element - Element to attach listener to
 * @param {string|string[]} events - Event name(s)
 * @param {function} handler - Event handler function
 * @param {object} options - Event listener options (optional)
 */
function addEventListener(element, events, handler, options = {}) {
  if (!element) return;

  const eventList = Array.isArray(events) ? events : [events];

  eventList.forEach((event) => {
    element.addEventListener(event, handler, options);
  });
}

/**
 * Remove event listener(s) from element
 * @param {HTMLElement} element - Element to remove listener from
 * @param {string|string[]} events - Event name(s)
 * @param {function} handler - Event handler function
 */
function removeEventListener(element, events, handler) {
  if (!element) return;

  const eventList = Array.isArray(events) ? events : [events];

  eventList.forEach((event) => {
    element.removeEventListener(event, handler);
  });
}

/**
 * Trigger custom event on element
 * @param {HTMLElement} element - Element to dispatch event on
 * @param {string} eventName - Custom event name
 * @param {object} detail - Event detail data (optional)
 */
function dispatchEvent(element, eventName, detail = {}) {
  if (!element) return;

  const event = new CustomEvent(eventName, {
    detail,
    bubbles: true,
    cancelable: true,
  });

  element.dispatchEvent(event);
}

// ============================================================================
// Animation Helpers
// ============================================================================

/**
 * Add animation class(es) and handle cleanup
 * @param {HTMLElement} element - Element to animate
 * @param {string|string[]} animationClass - Animation class name(s)
 * @param {function} onComplete - Callback when animation completes
 */
function animateElement(element, animationClass, onComplete) {
  if (!element) return;

  const classes = Array.isArray(animationClass) ? animationClass : [animationClass];

  // Add animation classes
  addClass(element, classes);

  // Handle animation end
  const handleAnimationEnd = () => {
    removeEventListener(element, 'animationend', handleAnimationEnd);
    if (typeof onComplete === 'function') {
      onComplete();
    }
  };

  // Listen for animation end
  addEventListener(element, 'animationend', handleAnimationEnd);
}

/**
 * Stagger animations on multiple elements
 * @param {string|NodeList|HTMLElement[]} selector - Elements to animate
 * @param {string} animationClass - Animation class name
 * @param {number} delay - Delay between animations in milliseconds
 * @param {function} onComplete - Callback when all animations complete
 */
function staggerAnimations(selector, animationClass, delay = 100, onComplete) {
  let elements;

  if (typeof selector === 'string') {
    elements = selectElements(selector);
  } else if (selector instanceof NodeList) {
    elements = Array.from(selector);
  } else if (selector instanceof HTMLElement) {
    elements = [selector];
  } else if (Array.isArray(selector)) {
    elements = selector;
  } else {
    return;
  }

  let completedCount = 0;

  elements.forEach((element, index) => {
    setTimeout(() => {
      animateElement(element, animationClass, () => {
        completedCount++;
        if (completedCount === elements.length && typeof onComplete === 'function') {
          onComplete();
        }
      });
    }, delay * index);
  });
}

// ============================================================================
// Data Conversion Helpers
// ============================================================================

/**
 * Convert object to query string
 * @param {object} params - Parameters object
 * @returns {string} - Query string (e.g., "foo=bar&baz=qux")
 */
function objectToQueryString(params) {
  return Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
}

/**
 * Parse query string to object
 * @param {string} queryString - Query string (e.g., "foo=bar&baz=qux")
 * @returns {object} - Parameters object
 */
function queryStringToObject(queryString) {
  const params = {};

  queryString.split('&').forEach((param) => {
    const [key, value] = param.split('=');
    if (key) {
      params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : '';
    }
  });

  return params;
}

/**
 * Deep clone object
 * @param {object} obj - Object to clone
 * @returns {object} - Cloned object
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  const cloned = {};
  Object.keys(obj).forEach((key) => {
    cloned[key] = deepClone(obj[key]);
  });

  return cloned;
}

// ============================================================================
// String Helpers
// ============================================================================

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} - Capitalized string
 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert string to slug
 * @param {string} str - String to slugify
 * @returns {string} - Slug (e.g., "hello-world")
 */
function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate string to max length
 * @param {string} str - String to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix for truncated string (default: "...")
 * @returns {string} - Truncated string
 */
function truncate(str, maxLength, suffix = '...') {
  if (str.length <= maxLength) {
    return str;
  }
  return str.substring(0, maxLength - suffix.length) + suffix;
}

// ============================================================================
// Number Helpers
// ============================================================================

/**
 * Generate random number between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Random number
 */
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Clamp number between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} - Clamped value
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} - Formatted number
 */
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// ============================================================================
// Timing Helpers
// ============================================================================

/**
 * Wait for specified milliseconds
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} - Resolves after delay
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Debounce function
 * @param {function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {function} - Debounced function
 */
function debounce(func, wait) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * @param {function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {function} - Throttled function
 */
function throttle(func, limit) {
  let inThrottle;

  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// ============================================================================
// Storage Helpers
// ============================================================================

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 */
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('❌ Failed to save to localStorage:', e);
  }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key not found
 * @returns {any} - Stored value or default
 */
function loadFromStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error('❌ Failed to load from localStorage:', e);
    return defaultValue;
  }
}

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 */
function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('❌ Failed to remove from localStorage:', e);
  }
}

/**
 * Clear all localStorage data
 */
function clearStorage() {
  try {
    localStorage.clear();
  } catch (e) {
    console.error('❌ Failed to clear localStorage:', e);
  }
}

// ============================================================================
// Validation Helpers
// ============================================================================

/**
 * Check if value is empty
 * @param {any} value - Value to check
 * @returns {boolean} - True if empty
 */
function isEmpty(value) {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === 'string') {
    return value.trim().length === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }

  return false;
}

/**
 * Check if value is numeric
 * @param {any} value - Value to check
 * @returns {boolean} - True if numeric
 */
function isNumeric(value) {
  return !isNaN(parseFloat(value)) && isFinite(value);
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - True if valid URL
 */
function isValidURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// ============================================================================
// Export for modules
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    // DOM Query
    selectElement,
    selectElements,
    selectById,
    elementExists,

    // DOM Manipulation
    addClass,
    removeClass,
    toggleClass,
    hasClass,
    setAttributes,
    setText,
    setHTML,
    getText,
    getStyle,
    setStyles,
    clearStyles,

    // Events
    addEventListener,
    removeEventListener,
    dispatchEvent,

    // Animations
    animateElement,
    staggerAnimations,

    // Data Conversion
    objectToQueryString,
    queryStringToObject,
    deepClone,

    // Strings
    capitalize,
    slugify,
    truncate,

    // Numbers
    randomBetween,
    clamp,
    formatNumber,

    // Timing
    delay,
    debounce,
    throttle,

    // Storage
    saveToStorage,
    loadFromStorage,
    removeFromStorage,
    clearStorage,

    // Validation
    isEmpty,
    isNumeric,
    isValidEmail,
    isValidURL,
  };
}
