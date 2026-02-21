/**
 * main.js
 * Main application entry point for portfolio
 * Handles: JavaScript initialization, Intersection Observer, scroll animations, form submission
 */

// ============================================================================
// Configuration
// ============================================================================

const CONFIG = {
  apiEndpoint: '/api/contact', // Configure for production
  scrollThreshold: 0.3,
  animationDelay: 100, // ms between staggered animations
  formSubmitTimeout: 5000, // ms
};

// ============================================================================
// DOM Content Loaded - Initialize when DOM is ready
// ============================================================================

document.addEventListener('DOMContentLoaded', function () {
  console.log('🚀 Portfolio app initializing...');

  // Initialize all features
  initializeScrollAnimations();
  initializeFormHandling();
  initializeNavigation();
  setupEnlargedMotionHandling();
  // initializeCustomCursor(); // Disabled - using normal cursor

  console.log('✅ Portfolio app ready');
});

// ============================================================================
// Scroll Animations - Intersection Observer API
// ============================================================================

/**
 * Initialize scroll-triggered animations using Intersection Observer
 * Elements with class .scroll-animate, .scroll-animate-left, etc will animate when visible
 */
function initializeScrollAnimations() {
  // Check if Intersection Observer is supported
  if (!('IntersectionObserver' in window)) {
    console.warn('⚠️ Intersection Observer not supported, animations may not work');
    // Fallback: add in-view class immediately to all scroll-animate elements
    document.querySelectorAll('[class*="scroll-animate"]').forEach((el) => {
      el.classList.add('in-view');
    });
    return;
  }

  // Create Intersection Observer with options
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px 0px -100px 0px', // trigger when element is fully visible
    threshold: CONFIG.scrollThreshold,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // When element enters viewport, add in-view class to trigger animation
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Only observe once (optional: remove to re-trigger animations on scroll out)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all scroll-animate elements
  const animateElements = document.querySelectorAll('[class*="scroll-animate"]');
  console.log(`📍 Found ${animateElements.length} scroll-animate elements`);

  animateElements.forEach((element) => {
    observer.observe(element);
  });
}

// ============================================================================
// Form Handling - Contact Form Submission
// ============================================================================

/**
 * Initialize contact form handling
 * Handles validation, submission, error display, and response
 */
function initializeFormHandling() {
  const form = document.getElementById('contactForm');

  if (!form) {
    console.warn('⚠️ Contact form not found');
    return;
  }

  // Get form elements
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = form.querySelector('button[type="submit"]');
  const responseDiv = document.getElementById('formResponse');

  if (!nameInput || !emailInput || !messageInput) {
    console.warn('⚠️ Form inputs not found');
    return;
  }

  // Real-time validation on input
  nameInput.addEventListener('blur', () => validateField(nameInput, 'name'));
  emailInput.addEventListener('blur', () => validateField(emailInput, 'email'));
  messageInput.addEventListener('blur', () => validateField(messageInput, 'message'));

  // Form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateField(nameInput, 'name');
    const isEmailValid = validateField(emailInput, 'email');
    const isMessageValid = validateField(messageInput, 'message');

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      console.log('❌ Form validation failed');
      return;
    }

    // Disable submit button during submission
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      // Prepare form data
      const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput ? subjectInput.value.trim() : 'Portfolio Contact',
        message: messageInput.value.trim(),
        timestamp: new Date().toISOString(),
      };

      console.log('📤 Submitting form:', formData);

      // Submit form via fetch API
      const response = await submitFormData(formData);

      // Handle response
      if (response.success) {
        console.log('✅ Form submitted successfully');
        showFormResponse(responseDiv, 'success', response.message || 'Message sent! I\'ll get back to you soon.');

        // Reset form
        form.reset();
        nameInput.classList.remove('error');
        emailInput.classList.remove('error');
        messageInput.classList.remove('error');
      } else {
        console.log('❌ Form submission failed:', response.message);
        showFormResponse(responseDiv, 'error', response.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('❌ Form submission error:', error);
      showFormResponse(responseDiv, 'error', 'An error occurred. Please try again later.');
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  console.log('✅ Form handling initialized');
}

/**
 * Validate individual form field
 * @param {HTMLElement} field - The form field to validate
 * @param {string} fieldType - Type of field (name, email, message)
 * @returns {boolean} - True if valid, false otherwise
 */
function validateField(field, fieldType) {
  const errorElement = field.parentElement.querySelector('.form-error');

  // Get field value and trim whitespace
  const value = field.value.trim();

  let isValid = true;
  let errorMessage = '';

  // Validation rules by field type
  switch (fieldType) {
    case 'name':
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Name is required';
      } else if (value.length < 2) {
        isValid = false;
        errorMessage = 'Name must be at least 2 characters';
      }
      break;

    case 'email':
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Email is required';
      } else if (!validateEmailFormat(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
      break;

    case 'message':
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Message is required';
      } else if (value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters';
      } else if (value.length > 1000) {
        isValid = false;
        errorMessage = 'Message must not exceed 1000 characters';
      }
      break;
  }

  // Update UI based on validation result
  if (isValid) {
    field.classList.remove('error');
    if (errorElement) {
      errorElement.textContent = '';
    }
  } else {
    field.classList.add('error');
    if (errorElement) {
      errorElement.textContent = errorMessage;
      // Shake animation on error
      field.classList.remove('form-shake');
      // Trigger reflow to restart animation
      void field.offsetWidth;
      field.classList.add('form-shake');
    }
  }

  return isValid;
}

/**
 * Validate email format using HTML5 validation + regex
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
function validateEmailFormat(email) {
  // Use HTML5 email validation
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.value = email;

  // Browser's built-in email validation
  const isValid = emailInput.checkValidity();

  // Additional regex validation for safety
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return isValid && emailRegex.test(email);
}

/**
 * Submit form data via fetch API
 * @param {object} formData - Form data object
 * @returns {Promise<object>} - Response object with success flag and message
 */
async function submitFormData(formData) {
  try {
    // Create fetch request with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.formSubmitTimeout);

    const response = await fetch(CONFIG.apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // For development: mock successful response if endpoint returns 404
    if (response.status === 404) {
      console.log('⚠️ API endpoint not available - using mock response');
      return {
        success: true,
        message: 'Message received (development mode)',
      };
    }

    // Parse response
    const data = await response.json();

    if (response.ok && data.success) {
      return {
        success: true,
        message: data.message || 'Message sent successfully',
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to send message',
      };
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        message: 'Request timeout. Please try again.',
      };
    }

    // Return mock success for development (no API server)
    console.warn('⚠️ Using mock response for form submission');
    return {
      success: true,
      message: 'Message received (development mode)',
    };
  }
}

/**
 * Display form response message (success or error)
 * @param {HTMLElement} element - The response container element
 * @param {string} type - 'success' or 'error'
 * @param {string} message - Message text to display
 */
function showFormResponse(element, type, message) {
  if (!element) return;

  // Remove previous classes
  element.classList.remove('success', 'error');

  // Add new class and message
  element.classList.add(type, 'show', 'form-success');
  element.textContent = message;

  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      element.classList.remove('show');
    }, 5000);
  }
}

// ============================================================================
// Navigation Handling
// ============================================================================

/**
 * Initialize smooth navigation and scroll handling
 * Handles active link highlighting on scroll
 */
function initializeNavigation() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  if (navLinks.length === 0) {
    console.warn('⚠️ Navigation links not found');
    return;
  }

  // Smooth scroll on navigation link click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Skip if href is just "#"
      if (href === '#') {
        e.preventDefault();
        return;
      }

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();

        // Smooth scroll to element
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        // Update URL without page reload
        window.history.pushState(null, null, href);
      }
    });
  });

  console.log('✅ Navigation initialized');
}

// ============================================================================
// Accessibility - Prefers Reduced Motion
// ============================================================================

/**
 * Handle prefers-reduced-motion preference for users with motion sensitivity
 * Respects user's accessibility preferences with CSS and JavaScript
 */
function setupEnlargedMotionHandling() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    console.log('♿ User prefers reduced motion - animations disabled');

    // Remove animation classes from all elements
    document.querySelectorAll('[class*="animate"]').forEach((el) => {
      el.classList.remove('fade-in-up', 'fade-in', 'scale-in', 'float', 'glow', 'pulse');
    });

    // Ensure scroll animations are instant
    document.documentElement.style.scrollBehavior = 'auto';
  }

  // Listen for changes to prefers-reduced-motion
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    if (e.matches) {
      console.log('♿ Motion preference updated - animations disabled');
      document.querySelectorAll('[class*="animate"]').forEach((el) => {
        el.classList.remove('fade-in-up', 'fade-in', 'scale-in', 'float', 'glow', 'pulse');
      });
    }
  });
}

// ============================================================================
// Custom Cursor
// ============================================================================

/**
 * Initialize animated custom cursor for pointer devices
 */
function initializeCustomCursor() {
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');

  if (!hasFinePointer || !cursorDot || !cursorRing) {
    return;
  }

  document.body.classList.add('custom-cursor-enabled');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const updateCursorDot = (x, y) => {
    cursorDot.style.setProperty('--cursor-dot-x', `${x}px`);
    cursorDot.style.setProperty('--cursor-dot-y', `${y}px`);
  };

  const renderRing = () => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.setProperty('--cursor-ring-x', `${ringX}px`);
    cursorRing.style.setProperty('--cursor-ring-y', `${ringY}px`);
    requestAnimationFrame(renderRing);
  };

  updateCursorDot(mouseX, mouseY);
  cursorRing.style.setProperty('--cursor-ring-x', `${ringX}px`);
  cursorRing.style.setProperty('--cursor-ring-y', `${ringY}px`);
  renderRing();

  document.addEventListener('pointermove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    updateCursorDot(mouseX, mouseY);
    cursorDot.classList.remove('is-hidden');
    cursorRing.classList.remove('is-hidden');
  });

  document.addEventListener('pointerleave', () => {
    cursorDot.classList.add('is-hidden');
    cursorRing.classList.add('is-hidden');
  });

  document.addEventListener('pointerenter', () => {
    cursorDot.classList.remove('is-hidden');
    cursorRing.classList.remove('is-hidden');
  });

  document.addEventListener('pointerdown', () => {
    cursorRing.classList.add('is-clicked');
  });

  document.addEventListener('pointerup', () => {
    cursorRing.classList.remove('is-clicked');
  });

  const interactiveSelectors = ['a', 'button', '.project-card', 'input', 'textarea', '.btn'];
  interactiveSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.addEventListener('mouseenter', () => cursorRing.classList.add('is-active'));
      element.addEventListener('mouseleave', () => cursorRing.classList.remove('is-active'));
    });
  });
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Debounce function - prevent excessive event firing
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
 * Throttle function - prevent excessive function calls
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
// Export for testing (if using modules)
// ============================================================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateField,
    validateEmailFormat,
    submitFormData,
    showFormResponse,
    initializeScrollAnimations,
    initializeFormHandling,
    initializeNavigation,
    initializeCustomCursor,
  };
}
