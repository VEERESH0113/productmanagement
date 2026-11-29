/**
 * Product Management System - Client Application
 * Base API URL: /api/v1/products
 */

const API_BASE_URL = '/api/v1/products';

// Global state
let currentProducts = [];
let productModalInstance = null;
let deleteModalInstance = null;

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Bootstrap Modals
    const productModalEl = document.getElementById('productModal');
    if (productModalEl) {
        productModalInstance = new bootstrap.Modal(productModalEl);
    }

    const deleteModalEl = document.getElementById('deleteConfirmModal');
    if (deleteModalEl) {
        deleteModalInstance = new bootstrap.Modal(deleteModalEl);
    }

    // Attach Event Listeners
    setupEventListeners();

    // Initial load of products and dashboard
    loadProducts();
});

/**
 * Attach UI event listeners
 */
function setupEventListeners() {
    // Open Add Product Modal
    const btnOpenAddModal = document.getElementById('btnOpenAddModal');
    if (btnOpenAddModal) {
        btnOpenAddModal.addEventListener('click', openAddModal);
    }

    // Product Form Submit (Add or Update)
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleFormSubmit);
    }

    // Filter by Price button
    const btnFilterPrice = document.getElementById('btnFilterPrice');
    if (btnFilterPrice) {
        btnFilterPrice.addEventListener('click', () => {
            const minPrice = document.getElementById('filterMinPrice').value;
            filterByPrice(minPrice);
        });
    }

    // Filter by Category button
    const btnFilterCategory = document.getElementById('btnFilterCategory');
    if (btnFilterCategory) {
        btnFilterCategory.addEventListener('click', () => {
            const category = document.getElementById('filterCategory').value;
            filterByCategory(category);
        });
    }

    // Top Stock button
    const btnTopStock = document.getElementById('btnTopStock');
    if (btnTopStock) {
        btnTopStock.addEventListener('click', () => {
            const limit = document.getElementById('topStockLimit').value;
            loadTopStock(limit);
        });
    }

    // Apply Filter Combined Button
    const btnApplyFilters = document.getElementById('btnApplyFilters');
    if (btnApplyFilters) {
        btnApplyFilters.addEventListener('click', applyCombinedFilter);
    }

    // Clear Filters Button
    const btnClearFilters = document.getElementById('btnClearFilters');
    if (btnClearFilters) {
        btnClearFilters.addEventListener('click', resetFilters);
    }

    // Refresh Table Button
    const btnRefreshTable = document.getElementById('btnRefreshTable');
    if (btnRefreshTable) {
        btnRefreshTable.addEventListener('click', () => {
            resetFilters();
            showAlert('Inventory refreshed successfully.', 'info');
        });
    }

    // Confirm Delete Button in Modal
    const btnConfirmDelete = document.getElementById('btnConfirmDelete');
    if (btnConfirmDelete) {
        btnConfirmDelete.addEventListener('click', () => {
            const productId = document.getElementById('deleteProductId').value;
            if (productId) {
                deleteProduct(productId);
            }
        });
    }
}

/**
 * Helper to show toast / alert messages
 */
function showAlert(message, type = 'success') {
    const alertPlaceholder = document.getElementById('alertPlaceholder');
    if (!alertPlaceholder) return;

    const wrapper = document.createElement('div');
    const icon = type === 'success' ? 'bi-check-circle-fill' :
                 type === 'danger' ? 'bi-exclamation-triangle-fill' :
                 type === 'warning' ? 'bi-exclamation-circle-fill' : 'bi-info-circle-fill';

    wrapper.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-sm d-flex align-items-center gap-2" role="alert">
            <i class="bi ${icon} fs-5"></i>
            <div>${message}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    alertPlaceholder.innerHTML = '';
    alertPlaceholder.appendChild(wrapper);

    // Auto dismiss after 5 seconds
    setTimeout(() => {
        const bsAlert = bootstrap.Alert.getOrCreateInstance(wrapper.querySelector('.alert'));
        if (bsAlert) bsAlert.close();
    }, 5000);
}

/**
 * 1. loadProducts()
 * Fetches all products from backend
 */
async function loadProducts() {
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
            throw new Error(`Failed to load products: HTTP ${response.status}`);
        }
        const data = await response.json();
        currentProducts = data;
        renderProducts(data);
        updateDashboard(data);
        return data;
    } catch (error) {
        console.error('Error in loadProducts:', error);
        showAlert(error.message || 'Error fetching products from server.', 'danger');
        renderProducts([]);
    }
}

/**
 * 2. addProduct()
 * Submits new product to backend via POST
 */
async function addProduct(productData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            const msg = errData.message || (errData.fieldErrors ? Object.values(errData.fieldErrors).join(', ') : 'Failed to add product.');
            throw new Error(msg);
        }

        const createdProduct = await response.json();
        showAlert(`Product "${createdProduct.productName}" added successfully!`, 'success');
        if (productModalInstance) productModalInstance.hide();
        await loadProducts();
        return createdProduct;
    } catch (error) {
        console.error('Error in addProduct:', error);
        showModalError(error.message);
    }
}

/**
 * 3. getProductById()
 * Retrieves single product by ID
 */
async function getProductById(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${productId}`);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || `Product not found with ID ${productId}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error in getProductById:', error);
        showAlert(error.message, 'danger');
        return null;
    }
}

/**
 * 4. updateProduct()
 * Updates existing product via PUT
 */
async function updateProduct(productId, productData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            const msg = errData.message || (errData.fieldErrors ? Object.values(errData.fieldErrors).join(', ') : 'Failed to update product.');
            throw new Error(msg);
        }

        const updated = await response.json();
        showAlert(`Product "${updated.productName}" updated successfully!`, 'success');
        if (productModalInstance) productModalInstance.hide();
        await loadProducts();
        return updated;
    } catch (error) {
        console.error('Error in updateProduct:', error);
        showModalError(error.message);
    }
}

/**
 * 5. deleteProduct()
 * Deletes product via DELETE (handles HTTP 204 cleanly)
 */
async function deleteProduct(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${productId}`, {
            method: 'DELETE'
        });

        if (response.status === 204) {
            // Success with No Content - do not parse JSON
            showAlert(`Product #${productId} has been deleted.`, 'success');
            if (deleteModalInstance) deleteModalInstance.hide();
            await loadProducts();
            return;
        }

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || `Failed to delete product (HTTP ${response.status})`);
        }

        showAlert(`Product #${productId} deleted successfully.`, 'success');
        if (deleteModalInstance) deleteModalInstance.hide();
        await loadProducts();
    } catch (error) {
        console.error('Error in deleteProduct:', error);
        showAlert(error.message, 'danger');
        if (deleteModalInstance) deleteModalInstance.hide();
    }
}

/**
 * 6. filterByPrice()
 * Filter by minimum price using URLSearchParams
 */
async function filterByPrice(minPrice) {
    if (minPrice === '' || minPrice === null || isNaN(minPrice) || parseFloat(minPrice) < 0) {
        showAlert('Please enter a valid minimum price (>= 0.00).', 'warning');
        return;
    }

    try {
        const params = new URLSearchParams({ minPrice: parseFloat(minPrice).toFixed(2) });
        const response = await fetch(`${API_BASE_URL}/reports/price?${params.toString()}`);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to filter products by price.');
        }

        const data = await response.json();
        renderProducts(data);
        document.getElementById('activeFilterBadge').textContent = `Filtered: Price >= $${parseFloat(minPrice).toFixed(2)}`;
        showAlert(`Found ${data.length} product(s) with price >= $${parseFloat(minPrice).toFixed(2)}.`, 'info');
    } catch (error) {
        console.error('Error in filterByPrice:', error);
        showAlert(error.message, 'danger');
    }
}

/**
 * 7. filterByCategory()
 * Filter by category without case sensitivity using URLSearchParams
 */
async function filterByCategory(category) {
    if (!category || !category.trim()) {
        showAlert('Please enter a category name to filter.', 'warning');
        return;
    }

    try {
        const params = new URLSearchParams({ category: category.trim() });
        const response = await fetch(`${API_BASE_URL}/reports/category?${params.toString()}`);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to filter products by category.');
        }

        const data = await response.json();
        renderProducts(data);
        document.getElementById('activeFilterBadge').textContent = `Filtered: Category "${category.trim()}"`;
        showAlert(`Found ${data.length} product(s) in category "${category.trim()}".`, 'info');
    } catch (error) {
        console.error('Error in filterByCategory:', error);
        showAlert(error.message, 'danger');
    }
}

/**
 * 8. loadTopStock()
 * Load top-stock products in descending order of quantity
 */
async function loadTopStock(limit = 5) {
    try {
        const params = new URLSearchParams({ limit: limit });
        const response = await fetch(`${API_BASE_URL}/reports/top-stock?${params.toString()}`);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to fetch top-stock products.');
        }

        const data = await response.json();
        renderProducts(data);
        document.getElementById('activeFilterBadge').textContent = `Filtered: Top ${limit} Stock Items`;
        showAlert(`Loaded top ${data.length} products by inventory stock.`, 'info');
    } catch (error) {
        console.error('Error in loadTopStock:', error);
        showAlert(error.message, 'danger');
    }
}

/**
 * Apply combined filter based on which inputs are filled
 */
async function applyCombinedFilter() {
    const minPrice = document.getElementById('filterMinPrice').value.trim();
    const category = document.getElementById('filterCategory').value.trim();

    if (minPrice !== '' && !isNaN(minPrice)) {
        await filterByPrice(minPrice);
    } else if (category !== '') {
        await filterByCategory(category);
    } else {
        const limit = document.getElementById('topStockLimit').value;
        await loadTopStock(limit);
    }
}

/**
 * 9. updateDashboard()
 * Calculate 4 statistics dynamically from current products
 */
function updateDashboard(products) {
    if (!Array.isArray(products)) return;

    const totalProducts = products.length;
    let totalInventory = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;

    products.forEach(p => {
        const qty = Number(p.quantity) || 0;
        totalInventory += qty;
        if (qty === 0) {
            outOfStockCount++;
        } else if (qty < 5) {
            lowStockCount++;
        }
    });

    document.getElementById('statTotalProducts').textContent = totalProducts.toLocaleString();
    document.getElementById('statTotalInventory').textContent = totalInventory.toLocaleString();
    document.getElementById('statLowStock').textContent = lowStockCount.toLocaleString();
    document.getElementById('statOutOfStock').textContent = outOfStockCount.toLocaleString();
}

/**
 * 10. renderProducts()
 * Renders the products array into the table body
 */
function renderProducts(products) {
    const tbody = document.getElementById('productTableBody');
    const countBadge = document.getElementById('tableCountBadge');
    if (!tbody) return;

    if (!Array.isArray(products) || products.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7">
                    <div class="empty-state">
                        <i class="bi bi-inbox"></i>
                        <h6 class="fw-bold text-secondary">No products found</h6>
                        <p class="small text-muted mb-0">No records match the current criteria or the inventory is empty.</p>
                    </div>
                </td>
            </tr>
        `;
        if (countBadge) countBadge.textContent = '0 products';
        return;
    }

    if (countBadge) countBadge.textContent = `${products.length} product${products.length > 1 ? 's' : ''}`;

    tbody.innerHTML = products.map(product => {
        // Stock Status badge styling
        let badgeClass = 'bg-success';
        let statusText = product.stockStatus || (product.quantity === 0 ? 'Out of Stock' : (product.quantity < 5 ? 'Low Stock' : 'In Stock'));

        if (statusText === 'Out of Stock') {
            badgeClass = 'bg-danger';
        } else if (statusText === 'Low Stock') {
            badgeClass = 'bg-warning text-dark';
        }

        const formattedPrice = parseFloat(product.price).toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD'
        });

        // Escape XSS strings safely
        const safeName = escapeHtml(product.productName);
        const safeCategory = escapeHtml(product.category);

        return `
            <tr>
                <td class="ps-4 fw-semibold text-secondary">#${product.productId}</td>
                <td class="fw-semibold text-dark">${safeName}</td>
                <td><span class="badge bg-light text-dark border px-2 py-1 rounded-pill">${safeCategory}</span></td>
                <td class="text-end fw-bold text-dark">${formattedPrice}</td>
                <td class="text-center fw-semibold">${product.quantity}</td>
                <td class="text-center">
                    <span class="badge ${badgeClass} px-3 py-2 rounded-pill">${statusText}</span>
                </td>
                <td class="text-center pe-4">
                    <div class="d-inline-flex gap-1">
                        <button class="btn btn-sm btn-outline-primary btn-action" title="Edit Product" onclick="openEditModal(${product.productId})">
                            <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger btn-action" title="Delete Product" onclick="openDeleteModal(${product.productId}, '${safeName.replace(/'/g, "\\'")}')">
                            <i class="bi bi-trash3-fill"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * 11. validateProductForm()
 * Client-side validation before sending request to backend
 */
function validateProductForm() {
    const nameInput = document.getElementById('modalProductName');
    const categoryInput = document.getElementById('modalCategory');
    const priceInput = document.getElementById('modalPrice');
    const quantityInput = document.getElementById('modalQuantity');

    let isValid = true;
    hideModalError();

    // Validate Name
    if (!nameInput.value || !nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        isValid = false;
    } else {
        nameInput.classList.remove('is-invalid');
    }

    // Validate Category
    if (!categoryInput.value || !categoryInput.value.trim()) {
        categoryInput.classList.add('is-invalid');
        isValid = false;
    } else {
        categoryInput.classList.remove('is-invalid');
    }

    // Validate Price
    const priceVal = parseFloat(priceInput.value);
    if (isNaN(priceVal) || priceVal <= 0) {
        priceInput.classList.add('is-invalid');
        isValid = false;
    } else {
        priceInput.classList.remove('is-invalid');
    }

    // Validate Quantity
    const qtyVal = parseInt(quantityInput.value, 10);
    if (isNaN(qtyVal) || qtyVal < 0) {
        quantityInput.classList.add('is-invalid');
        isValid = false;
    } else {
        quantityInput.classList.remove('is-invalid');
    }

    return isValid;
}

/**
 * 12. resetFilters()
 * Resets search fields and reloads complete inventory
 */
async function resetFilters() {
    document.getElementById('filterMinPrice').value = '';
    document.getElementById('filterCategory').value = '';
    document.getElementById('topStockLimit').value = '5';
    document.getElementById('activeFilterBadge').textContent = 'Showing All Products';
    await loadProducts();
}

/**
 * Modal Handling: Open Add Modal
 */
function openAddModal() {
    document.getElementById('modalProductId').value = '';
    document.getElementById('productForm').reset();
    document.getElementById('modalTitleText').textContent = 'Add New Product';
    document.getElementById('modalHeaderIcon').className = 'bi bi-plus-circle';
    document.getElementById('saveBtnText').textContent = 'Save Product';

    // Clear validation classes
    ['modalProductName', 'modalCategory', 'modalPrice', 'modalQuantity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('is-invalid');
    });
    hideModalError();

    if (productModalInstance) productModalInstance.show();
}

/**
 * Modal Handling: Open Edit Modal
 */
async function openEditModal(productId) {
    const product = await getProductById(productId);
    if (!product) return;

    document.getElementById('modalProductId').value = product.productId;
    document.getElementById('modalProductName').value = product.productName;
    document.getElementById('modalCategory').value = product.category;
    document.getElementById('modalPrice').value = product.price;
    document.getElementById('modalQuantity').value = product.quantity;

    document.getElementById('modalTitleText').textContent = `Edit Product #${product.productId}`;
    document.getElementById('modalHeaderIcon').className = 'bi bi-pencil-square';
    document.getElementById('saveBtnText').textContent = 'Update Product';

    // Clear validation classes
    ['modalProductName', 'modalCategory', 'modalPrice', 'modalQuantity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('is-invalid');
    });
    hideModalError();

    if (productModalInstance) productModalInstance.show();
}

/**
 * Modal Handling: Open Delete Modal
 */
function openDeleteModal(productId, productName) {
    document.getElementById('deleteProductId').value = productId;
    document.getElementById('deleteProductName').textContent = `"${productName}" (#${productId})`;
    if (deleteModalInstance) deleteModalInstance.show();
}

/**
 * Handle Add/Edit form submission
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    if (!validateProductForm()) {
        return;
    }

    const productId = document.getElementById('modalProductId').value;
    const productData = {
        productName: document.getElementById('modalProductName').value.trim(),
        category: document.getElementById('modalCategory').value.trim(),
        price: parseFloat(document.getElementById('modalPrice').value),
        quantity: parseInt(document.getElementById('modalQuantity').value, 10)
    };

    setSaveLoading(true);

    try {
        if (productId) {
            await updateProduct(productId, productData);
        } else {
            await addProduct(productData);
        }
    } finally {
        setSaveLoading(false);
    }
}

/**
 * Helper to show modal inline error
 */
function showModalError(msg) {
    const alertEl = document.getElementById('modalAlert');
    if (alertEl) {
        alertEl.textContent = msg;
        alertEl.classList.remove('d-none');
    }
}

function hideModalError() {
    const alertEl = document.getElementById('modalAlert');
    if (alertEl) {
        alertEl.textContent = '';
        alertEl.classList.add('d-none');
    }
}

/**
 * Toggle Save button spinner
 */
function setSaveLoading(isLoading) {
    const spinner = document.getElementById('saveSpinner');
    const btn = document.getElementById('btnSaveProduct');
    if (spinner && btn) {
        if (isLoading) {
            spinner.classList.remove('d-none');
            btn.setAttribute('disabled', 'true');
        } else {
            spinner.classList.add('d-none');
            btn.removeAttribute('disabled');
        }
    }
}

/**
 * Helper to safely escape HTML
 */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
