const fs = require('fs');
const path = require('path');

/**
 * Delete image file from filesystem
 * @param {String} imagePath - Relative path to image (e.g., /uploads/products/image.jpg)
 * @returns {Boolean} Success status
 */
const deleteImage = (imagePath) => {
  if (!imagePath) return false;

  try {
    // Convert relative path to absolute path
    const fullPath = path.join(__dirname, '..', 'public', imagePath);

    // Check if file exists
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log(`✅ Deleted image: ${imagePath}`);
      return true;
    } else {
      console.log(`⚠️  Image not found: ${imagePath}`);
      return false;
    }
  } catch (error) {
    console.error(`❌ Error deleting image ${imagePath}:`, error.message);
    return false;
  }
};

/**
 * Get image URL from file object
 * @param {Object} file - Multer file object
 * @returns {String} Relative URL path
 */
const getImageUrl = (file) => {
  if (!file) return '';
  return `/uploads/products/${file.filename}`;
};

/**
 * Validate image file
 * @param {Object} file - Multer file object
 * @returns {Object} Validation result
 */
const validateImage = (file) => {
  if (!file) {
    return { valid: false, message: 'No file provided' };
  }

  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!allowedTypes.includes(file.mimetype)) {
    return { valid: false, message: 'Invalid file type. Only JPEG, PNG and WebP are allowed' };
  }

  if (file.size > maxSize) {
    return { valid: false, message: 'File size exceeds 5MB limit' };
  }

  return { valid: true };
};

module.exports = {
  deleteImage,
  getImageUrl,
  validateImage
};
