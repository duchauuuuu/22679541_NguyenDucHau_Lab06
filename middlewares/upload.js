const multer = require('multer');
const multerConfig = require('../config/multer');

// Create multer instance
const upload = multer(multerConfig);

// Export single file upload middleware
module.exports = upload;
