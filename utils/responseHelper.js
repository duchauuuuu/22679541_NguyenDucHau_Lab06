/**
 * Set success flash message
 * @param {Object} req - Express request object
 * @param {String} message - Success message
 */
const setSuccessMessage = (req, message) => {
  req.flash('success', message);
};

/**
 * Set error flash message
 * @param {Object} req - Express request object
 * @param {String} message - Error message
 */
const setErrorMessage = (req, message) => {
  req.flash('error', message);
};

/**
 * Get flash messages for rendering
 * @param {Object} req - Express request object
 * @returns {Object} Flash messages
 */
const getFlashMessages = (req) => {
  return {
    success: req.flash('success'),
    error: req.flash('error')
  };
};

/**
 * Format currency for display
 * @param {Number} amount - Amount to format
 * @returns {String} Formatted currency string
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

module.exports = {
  setSuccessMessage,
  setErrorMessage,
  getFlashMessages,
  formatCurrency
};
