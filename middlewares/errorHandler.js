/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Multer file upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    req.flash('error', 'File quá lớn. Kích thước tối đa là 5MB');
    return res.redirect('back');
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    req.flash('error', 'Chỉ được upload 1 file');
    return res.redirect('back');
  }

  if (err.message && err.message.includes('Invalid file type')) {
    req.flash('error', 'Loại file không hợp lệ. Chỉ chấp nhận JPG, PNG, WebP');
    return res.redirect('back');
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Đã xảy ra lỗi';

  if (req.accepts('html')) {
    req.flash('error', message);
    return res.redirect('back');
  }

  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
