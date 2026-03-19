// Main JavaScript for Product Management App

document.addEventListener('DOMContentLoaded', function() {
  // Image Preview functionality
  initImagePreview();

  // Auto-dismiss alerts
  initAutoDismissAlerts();

  // Form validation
  initFormValidation();

  // Delete confirmation
  initDeleteConfirmation();

  // Search debouncing
  initSearchDebounce();
});

/**
 * Image Preview
 */
function initImagePreview() {
  const imageInput = document.getElementById('image');
  const imagePreview = document.getElementById('imagePreview');
  const previewImg = document.getElementById('previewImg');

  if (imageInput) {
    imageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];

      if (file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!validTypes.includes(file.type)) {
          alert('Chỉ chấp nhận file ảnh JPG, PNG hoặc WebP');
          imageInput.value = '';
          imagePreview.style.display = 'none';
          return;
        }

        // Validate file size (5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
          alert('File quá lớn. Kích thước tối đa là 5MB');
          imageInput.value = '';
          imagePreview.style.display = 'none';
          return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = function(e) {
          previewImg.src = e.target.result;
          imagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
      } else {
        imagePreview.style.display = 'none';
      }
    });
  }
}

/**
 * Auto-dismiss alerts after 5 seconds
 */
function initAutoDismissAlerts() {
  const alerts = document.querySelectorAll('.alert');

  alerts.forEach(function(alert) {
    // Auto dismiss after 5 seconds
    setTimeout(function() {
      const bsAlert = new bootstrap.Alert(alert);
      bsAlert.close();
    }, 5000);
  });
}

/**
 * Form validation
 */
function initFormValidation() {
  const forms = document.querySelectorAll('form[id="productForm"]');

  forms.forEach(function(form) {
    form.addEventListener('submit', function(event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
}

/**
 * Delete confirmation with custom modal (optional enhancement)
 */
function initDeleteConfirmation() {
  const deleteForms = document.querySelectorAll('form[action*="/delete"]');

  deleteForms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      const confirmed = confirm('Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này không thể hoàn tác.');
      if (!confirmed) {
        e.preventDefault();
      }
    });
  });
}

/**
 * Search with debouncing
 */
function initSearchDebounce() {
  const searchInput = document.querySelector('input[name="q"]');

  if (searchInput) {
    let debounceTimer;

    // Add live search icon animation
    searchInput.addEventListener('input', function() {
      clearTimeout(debounceTimer);

      // Show loading indicator (optional)
      const searchBtn = document.querySelector('button[type="submit"] i');
      if (searchBtn) {
        searchBtn.classList.add('spinner-border', 'spinner-border-sm');
        searchBtn.classList.remove('bi-search');
      }

      debounceTimer = setTimeout(function() {
        // Remove loading indicator
        if (searchBtn) {
          searchBtn.classList.remove('spinner-border', 'spinner-border-sm');
          searchBtn.classList.add('bi-search');
        }
      }, 300);
    });
  }
}

/**
 * Format currency (helper function)
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
}

/**
 * Show loading state (utility function)
 */
function showLoading() {
  const loader = document.createElement('div');
  loader.id = 'globalLoader';
  loader.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center';
  loader.style.backgroundColor = 'rgba(0,0,0,0.5)';
  loader.style.zIndex = '9999';
  loader.innerHTML = `
    <div class="spinner-border text-light" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  `;
  document.body.appendChild(loader);
}

/**
 * Hide loading state
 */
function hideLoading() {
  const loader = document.getElementById('globalLoader');
  if (loader) {
    loader.remove();
  }
}

/**
 * Copy to clipboard (utility function)
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(function() {
    alert('Đã copy vào clipboard!');
  }, function(err) {
    console.error('Could not copy text: ', err);
  });
}

// Export functions for use in other scripts if needed
window.ProductManagement = {
  formatCurrency,
  showLoading,
  hideLoading,
  copyToClipboard
};
