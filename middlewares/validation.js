const { body, validationResult } = require('express-validator');

// Validation rules for product
const productValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty().withMessage('Tên sản phẩm không được để trống')
      .isLength({ min: 3, max: 100 }).withMessage('Tên sản phẩm phải từ 3-100 ký tự'),

    body('price')
      .notEmpty().withMessage('Giá không được để trống')
      .isFloat({ min: 0 }).withMessage('Giá phải là số dương'),

    body('unit_in_stock')
      .notEmpty().withMessage('Số lượng không được để trống')
      .isInt({ min: 0 }).withMessage('Số lượng phải là số nguyên không âm')
  ];
};

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Store errors in flash message
    const errorMessages = errors.array().map(err => err.msg);
    req.flash('error', errorMessages.join(', '));

    // Store old input for form repopulation
    req.flash('oldInput', JSON.stringify(req.body));

    // Redirect back
    return res.redirect('back');
  }

  next();
};

module.exports = {
  productValidationRules,
  validate
};
