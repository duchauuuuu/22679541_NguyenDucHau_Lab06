const Product = require('../models/Product');
const { deleteImage, getImageUrl } = require('../utils/imageHandler');
const { setSuccessMessage, setErrorMessage } = require('../utils/responseHelper');

/**
 * Display list of all products
 * GET /products
 */
const index = async (req, res) => {
  try {
    const searchQuery = req.query.q || '';
    let result;

    if (searchQuery) {
      result = await Product.search(searchQuery);
    } else {
      result = await Product.findAll();
    }

    if (!result.success) {
      req.flash('error', 'Không thể tải danh sách sản phẩm');
      return res.render('products/index', {
        title: 'Danh sách sản phẩm',
        products: [],
        searchQuery
      });
    }

    res.render('products/index', {
      title: 'Danh sách sản phẩm',
      products: result.data,
      searchQuery
    });
  } catch (error) {
    console.error('Error in index:', error);
    req.flash('error', 'Đã xảy ra lỗi khi tải danh sách sản phẩm');
    res.render('products/index', {
      title: 'Danh sách sản phẩm',
      products: [],
      searchQuery: ''
    });
  }
};

/**
 * Show create product form
 * GET /products/create
 */
const create = (req, res) => {
  res.render('products/create', {
    title: 'Thêm sản phẩm mới'
  });
};

/**
 * Store new product
 * POST /products
 */
const store = async (req, res) => {
  try {
    const { name, price, unit_in_stock } = req.body;

    // Check if image was uploaded
    if (!req.file) {
      req.flash('error', 'Vui lòng chọn hình ảnh sản phẩm');
      req.flash('oldInput', JSON.stringify(req.body));
      return res.redirect('/products/create');
    }

    // Get image URL
    const url_image = getImageUrl(req.file);

    // Create product
    const result = await Product.create({
      name,
      price,
      unit_in_stock,
      url_image
    });

    if (!result.success) {
      // Delete uploaded image if product creation failed
      if (url_image) {
        deleteImage(url_image);
      }
      req.flash('error', 'Không thể tạo sản phẩm: ' + result.error);
      req.flash('oldInput', JSON.stringify(req.body));
      return res.redirect('/products/create');
    }

    req.flash('success', `Thêm sản phẩm "${name}" thành công!`);
    res.redirect('/products');
  } catch (error) {
    console.error('Error in store:', error);
    req.flash('error', 'Đã xảy ra lỗi khi thêm sản phẩm');
    req.flash('oldInput', JSON.stringify(req.body));
    res.redirect('/products/create');
  }
};

/**
 * Show product detail
 * GET /products/:id
 */
const show = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Product.findById(id);

    if (!result.success) {
      req.flash('error', 'Không tìm thấy sản phẩm');
      return res.redirect('/products');
    }

    res.render('products/detail', {
      title: 'Chi tiết sản phẩm',
      product: result.data
    });
  } catch (error) {
    console.error('Error in show:', error);
    req.flash('error', 'Đã xảy ra lỗi khi tải chi tiết sản phẩm');
    res.redirect('/products');
  }
};

/**
 * Show edit product form
 * GET /products/:id/edit
 */
const edit = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Product.findById(id);

    if (!result.success) {
      req.flash('error', 'Không tìm thấy sản phẩm');
      return res.redirect('/products');
    }

    res.render('products/edit', {
      title: 'Chỉnh sửa sản phẩm',
      product: result.data
    });
  } catch (error) {
    console.error('Error in edit:', error);
    req.flash('error', 'Đã xảy ra lỗi khi tải form chỉnh sửa');
    res.redirect('/products');
  }
};

/**
 * Update product
 * POST /products/:id/update
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, unit_in_stock } = req.body;

    // Get existing product
    const existingResult = await Product.findById(id);

    if (!existingResult.success) {
      req.flash('error', 'Không tìm thấy sản phẩm');
      return res.redirect('/products');
    }

    const existingProduct = existingResult.data;
    const updateData = {
      name,
      price,
      unit_in_stock
    };

    // Check if new image was uploaded
    if (req.file) {
      // Delete old image
      if (existingProduct.url_image) {
        deleteImage(existingProduct.url_image);
      }

      // Set new image URL
      updateData.url_image = getImageUrl(req.file);
    } else {
      // Keep existing image
      updateData.url_image = existingProduct.url_image;
    }

    // Update product
    const result = await Product.update(id, updateData);

    if (!result.success) {
      // If update failed and new image was uploaded, delete it
      if (req.file) {
        deleteImage(updateData.url_image);
      }
      req.flash('error', 'Không thể cập nhật sản phẩm: ' + result.error);
      return res.redirect(`/products/${id}/edit`);
    }

    req.flash('success', `Cập nhật sản phẩm "${name}" thành công!`);
    res.redirect('/products');
  } catch (error) {
    console.error('Error in update:', error);
    req.flash('error', 'Đã xảy ra lỗi khi cập nhật sản phẩm');
    res.redirect(`/products/${req.params.id}/edit`);
  }
};

/**
 * Delete product
 * POST /products/:id/delete
 */
const destroy = async (req, res) => {
  try {
    const { id } = req.params;

    // Delete product and get its data
    const result = await Product.delete(id);

    if (!result.success) {
      req.flash('error', 'Không thể xóa sản phẩm: ' + result.error);
      return res.redirect('/products');
    }

    // Delete associated image
    if (result.data.url_image) {
      deleteImage(result.data.url_image);
    }

    req.flash('success', `Xóa sản phẩm "${result.data.name}" thành công!`);
    res.redirect('/products');
  } catch (error) {
    console.error('Error in destroy:', error);
    req.flash('error', 'Đã xảy ra lỗi khi xóa sản phẩm');
    res.redirect('/products');
  }
};

/**
 * Search products
 * GET /products/search
 */
const search = async (req, res) => {
  try {
    const searchQuery = req.query.q || '';

    if (!searchQuery) {
      return res.redirect('/products');
    }

    const result = await Product.search(searchQuery);

    if (!result.success) {
      req.flash('error', 'Không thể tìm kiếm sản phẩm');
      return res.redirect('/products');
    }

    res.render('products/index', {
      title: `Kết quả tìm kiếm: "${searchQuery}"`,
      products: result.data,
      searchQuery
    });
  } catch (error) {
    console.error('Error in search:', error);
    req.flash('error', 'Đã xảy ra lỗi khi tìm kiếm');
    res.redirect('/products');
  }
};

module.exports = {
  index,
  create,
  store,
  show,
  edit,
  update,
  destroy,
  search
};
