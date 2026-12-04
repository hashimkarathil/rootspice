const ADMIN_USER = 'admin';
const ADMIN_PASS = 'spice@123'; // Demo only. Change before public deployment.

const $ = id => document.getElementById(id);

const PRODUCTS_PER_PAGE = 10;

let currentPage = 1;
let searchQuery = '';
let previewProductId = null;


// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function isLoggedIn() {
    return sessionStorage.getItem('rootSpiceAdminAuth') === 'yes';
}

function isProductInStock(product) {
    return product.inStock !== false;
}

function getProductBadge(product) {
    return product.badge === 'new' ? 'new' : 'none';
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

function safeImageSource(value) {
    const source = String(value || '').trim();

    if (
        /^https?:\/\//i.test(source) ||
        /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,/i.test(source)
    ) {
        return escapeHTML(source);
    }

    return '';
}

function formatPrice(value) {
    return typeof money === 'function'
        ? money(value)
        : '₹' + Number(value || 0).toFixed(2);
}

function getFilteredProducts() {
    const products = getProducts();

    if (!searchQuery) return products;

    return products.filter(product => {
        const searchableText = [
            product.name,
            product.category,
            product.description
        ].join(' ').toLowerCase();

        return searchableText.includes(searchQuery);
    });
}


// --------------------------------------------------
// DASHBOARD
// --------------------------------------------------

function showDashboard() {
    $('login-panel').hidden = true;
    $('dashboard').hidden = false;

    loadAdmin();
}

function loadAdmin() {
    const settings = getSettings();
    const products = getProducts();

    $('wa-number').value = settings.whatsapp || '';

    $('admin-product-count').textContent =
        `(${products.length})`;

    renderAdminProducts();
}


// --------------------------------------------------
// LOGIN
// --------------------------------------------------

$('login-form').addEventListener('submit', event => {
    event.preventDefault();

    if (
        $('admin-user').value === ADMIN_USER &&
        $('admin-pass').value === ADMIN_PASS
    ) {
        sessionStorage.setItem('rootSpiceAdminAuth', 'yes');

        $('login-error').textContent = '';

        showDashboard();
    } else {
        $('login-error').textContent =
            'Incorrect username or password.';
    }
});


// --------------------------------------------------
// LOGOUT
// --------------------------------------------------

$('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('rootSpiceAdminAuth');
    location.reload();
});


// --------------------------------------------------
// WHATSAPP SETTINGS
// --------------------------------------------------

$('settings-form').addEventListener('submit', event => {
    event.preventDefault();

    const number = $('wa-number').value.replace(/\D/g, '');

    if (!/^91\d{10}$/.test(number)) {
        $('settings-success').textContent =
            'Enter a valid Indian number: 91 followed by 10 digits.';
        return;
    }

    localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ whatsapp: number })
    );

    $('settings-success').textContent =
        'WhatsApp destination updated successfully.';
});


// --------------------------------------------------
// IMAGE FILE VALIDATION
// --------------------------------------------------

function readFile(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve('');
            return;
        }

        if (!file.type.startsWith('image/')) {
            reject(new Error('Please select a valid image file.'));
            return;
        }

        if (file.size > 50 * 1024) {
            reject(new Error(
                `${file.name} is larger than 50KB. Please compress it or use an image URL.`
            ));
            return;
        }

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => {
            reject(new Error('Could not read image file.'));
        };

        reader.readAsDataURL(file);
    });
}


// --------------------------------------------------
// IMAGE RESOLUTION
// --------------------------------------------------

async function resolveImage(side, oldImage = '') {
    const mode = document.querySelector(
        `input[name="${side}-mode"]:checked`
    )?.value || 'local';

    if (mode === 'local') {
        const file = $(`${side}-file`).files[0];

        if (file) {
            return await readFile(file);
        }

        return oldImage;
    }

    const url = $(`${side}-url`).value.trim();

    if (url) {
        if (!/^https?:\/\//i.test(url)) {
            throw new Error(
                `${side} image URL must start with http:// or https://.`
            );
        }

        return url;
    }

    return oldImage;
}


// --------------------------------------------------
// IMAGE INPUT MODE
// --------------------------------------------------

function syncImageOptions(side) {
    const mode = document.querySelector(
        `input[name="${side}-mode"]:checked`
    )?.value || 'local';

    $(`${side}-file-wrap`).hidden = mode !== 'local';
    $(`${side}-url-wrap`).hidden = mode !== 'url';
}

['front', 'back'].forEach(side => {
    document.querySelectorAll(
        `input[name="${side}-mode"]`
    ).forEach(radio => {
        radio.addEventListener('change', () => {
            syncImageOptions(side);
        });
    });

    syncImageOptions(side);
});


// --------------------------------------------------
// SAVE PRODUCT
// --------------------------------------------------

async function saveProduct(event) {
    event.preventDefault();

    $('product-error').textContent = '';

    const saveButton = $('save-product-btn');

    if (saveButton.disabled) return;

    saveButton.disabled = true;

    try {
        const products = getProducts();
        const id = $('edit-id').value;

        const oldProduct = products.find(
            product => product.id === id
        );

        const front = await resolveImage(
            'front',
            oldProduct?.front || ''
        );

        const back = await resolveImage(
            'back',
            oldProduct?.back || ''
        );

        if (!front || !back) {
            throw new Error(
                'Please provide both front and back images.'
            );
        }

        const product = {
            id: id || 'p' + Date.now(),

            name: $('p-name').value.trim(),

            category: $('p-category').value,

            price: Number($('p-price').value),

            description: $('p-description').value.trim(),

            front,
            back,

            inStock: $('p-in-stock').checked,

            badge: $('p-badge').value
        };

        if (!product.name) {
            throw new Error('Please enter a product name.');
        }

        if (!product.description) {
            throw new Error('Please enter a product description.');
        }

        if (
            !Number.isFinite(product.price) ||
            product.price <= 0
        ) {
            throw new Error('Please enter a valid product price.');
        }

        if (!['none', 'new'].includes(product.badge)) {
            product.badge = 'none';
        }

        if (oldProduct) {
            const index = products.findIndex(
                item => item.id === id
            );

            products[index] = product;
        } else {
            products.unshift(product);
        }

        saveProducts(products);

        resetProductForm();

        searchQuery = '';
        currentPage = 1;

        $('admin-product-search').value = '';
        $('clear-product-search').hidden = true;

        loadAdmin();

    } catch (error) {
        $('product-error').textContent = error.message;
    } finally {
        saveButton.disabled = false;
    }
}

$('product-form').addEventListener('submit', saveProduct);


// --------------------------------------------------
// EDIT PRODUCT
// --------------------------------------------------

function editProduct(id) {
    const product = getProducts().find(
        item => item.id === id
    );

    if (!product) return;

    closeProductPreview();

    $('edit-id').value = product.id;
    $('p-name').value = product.name;
    $('p-category').value = product.category;
    $('p-price').value = product.price;
    $('p-description').value = product.description;

    $('p-in-stock').checked = isProductInStock(product);
    $('p-badge').value = getProductBadge(product);

    $('front-file').value = '';
    $('back-file').value = '';

    $('front-url').value = String(product.front || '').startsWith('data:')
        ? ''
        : product.front;

    $('back-url').value = String(product.back || '').startsWith('data:')
        ? ''
        : product.back;

    document.querySelector(
        'input[name="front-mode"][value="local"]'
    ).checked = true;

    document.querySelector(
        'input[name="back-mode"][value="local"]'
    ).checked = true;

    syncImageOptions('front');
    syncImageOptions('back');

    $('form-title').textContent = 'Edit product';
    $('save-product-btn').textContent = 'Update product';

    $('product-form').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}


// --------------------------------------------------
// DELETE PRODUCT
// --------------------------------------------------

function deleteProduct(id) {
    const products = getProducts();

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    if (!confirm(`Delete "${product.name}"?`)) {
        return;
    }

    saveProducts(
        products.filter(item => item.id !== id)
    );

    closeProductPreview();

    renderAdminProducts();
}


// --------------------------------------------------
// PRODUCT SEARCH
// --------------------------------------------------

$('admin-product-search').addEventListener('input', event => {
    searchQuery = event.target.value.trim().toLowerCase();

    currentPage = 1;

    $('clear-product-search').hidden = !searchQuery;

    renderAdminProducts();
});

$('clear-product-search').addEventListener('click', () => {
    $('admin-product-search').value = '';

    searchQuery = '';
    currentPage = 1;

    $('clear-product-search').hidden = true;

    renderAdminProducts();
});


// --------------------------------------------------
// RENDER PRODUCT LIST
// --------------------------------------------------

function renderAdminProducts() {
    const products = getFilteredProducts();
    const host = $('admin-products');

    const totalPages = Math.ceil(
        products.length / PRODUCTS_PER_PAGE
    );

    if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
    }

    if (totalPages === 0) {
        currentPage = 1;
    }

    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;

    const pageProducts = products.slice(
        start,
        start + PRODUCTS_PER_PAGE
    );

    $('admin-product-count').textContent =
        `(${products.length})`;

    if (products.length === 0) {
        host.innerHTML = `
            <div class="admin-empty-state">
                <span>⌕</span>
                <h3>${searchQuery ? 'No products found' : 'No products yet'}</h3>
                <p>
                    ${searchQuery
                        ? 'Try searching with another product name or category.'
                        : 'Add your first product using the form.'}
                </p>
            </div>
        `;
    } else {
        host.innerHTML = pageProducts.map(product => {
            const inStock = isProductInStock(product);
            const badge = getProductBadge(product);

            return `
                <article
                    class="admin-product-row"
                    data-preview="${escapeHTML(product.id)}"
                    tabindex="0"
                    role="button"
                    aria-label="Preview ${escapeHTML(product.name)}"
                >
                    <div class="admin-product-thumbnail">
                        <img
                            src="${safeImageSource(product.front)}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy"
                        >

                        ${badge === 'new'
                            ? '<span class="admin-row-badge">NEW</span>'
                            : ''
                        }
                    </div>

                    <div class="admin-product-details">
                        <strong>${escapeHTML(product.name)}</strong>

                        <small>
                            ${escapeHTML(product.category)}
                            · ${escapeHTML(formatPrice(product.price))}
                        </small>

                        <small class="${inStock ? 'stock-in' : 'stock-out'}">
                            ${inStock ? 'In Stock' : 'Out of Stock'}
                        </small>
                    </div>

                    <div class="row-actions">
                        <button
                            type="button"
                            data-edit="${escapeHTML(product.id)}"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            class="delete-btn"
                            data-delete="${escapeHTML(product.id)}"
                        >
                            Delete
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    renderPagination(totalPages, products.length);
}


// --------------------------------------------------
// PAGINATION
// --------------------------------------------------

function renderPagination(totalPages, totalProducts) {
    const host = $('admin-pagination');

    if (totalPages <= 1) {
        host.innerHTML = totalProducts > 0
            ? `<span class="pagination-info">Showing ${totalProducts} products</span>`
            : '';

        return;
    }

    let html = `
        <span class="pagination-info">
            Page ${currentPage} of ${totalPages}
        </span>

        <div class="pagination-buttons">
            <button
                type="button"
                data-page="${currentPage - 1}"
                ${currentPage === 1 ? 'disabled' : ''}
                aria-label="Previous page"
            >
                ←
            </button>
    `;

    for (let page = 1; page <= totalPages; page++) {
        html += `
            <button
                type="button"
                data-page="${page}"
                class="${page === currentPage ? 'active' : ''}"
                ${page === currentPage ? 'aria-current="page"' : ''}
            >
                ${page}
            </button>
        `;
    }

    html += `
            <button
                type="button"
                data-page="${currentPage + 1}"
                ${currentPage === totalPages ? 'disabled' : ''}
                aria-label="Next page"
            >
                →
            </button>
        </div>
    `;

    host.innerHTML = html;
}

$('admin-pagination').addEventListener('click', event => {
    const button = event.target.closest('[data-page]');

    if (!button || button.disabled) return;

    const page = Number(button.dataset.page);

    if (!Number.isInteger(page)) return;

    currentPage = page;

    renderAdminProducts();
});


// --------------------------------------------------
// PRODUCT PREVIEW MODAL
// --------------------------------------------------

function openProductPreview(id) {
    const product = getProducts().find(
        item => item.id === id
    );

    if (!product) return;

    previewProductId = id;

    const inStock = isProductInStock(product);
    const badge = getProductBadge(product);

    $('preview-content').innerHTML = `
        <div class="preview-images">
            <div class="preview-image-item">
                <span>FRONT IMAGE</span>
                <img
                    src="${safeImageSource(product.front)}"
                    alt="${escapeHTML(product.name)} front image"
                >
            </div>

            <div class="preview-image-item">
                <span>BACK IMAGE</span>
                <img
                    src="${safeImageSource(product.back)}"
                    alt="${escapeHTML(product.name)} back image"
                >
            </div>
        </div>

        <div class="preview-product-info">
            <span class="product-category">
                ${escapeHTML(product.category)}
            </span>

            <h3 id="preview-product-name">
                ${escapeHTML(product.name)}
            </h3>

            <strong class="preview-price">
                ${escapeHTML(formatPrice(product.price))}
            </strong>

            <p class="preview-description">
                ${escapeHTML(product.description)}
            </p>

            <div class="preview-status">
                <span class="${inStock ? 'stock-in' : 'stock-out'}">
                    ${inStock ? '● In Stock' : '● Out of Stock'}
                </span>

                ${badge === 'new'
                    ? '<span class="admin-row-badge">NEW</span>'
                    : ''
                }
            </div>
        </div>

        <div class="preview-actions">
            <button
                type="button"
                class="btn btn-primary"
                data-preview-edit="${escapeHTML(product.id)}"
            >
                Edit product
            </button>

            <button
                type="button"
                class="btn btn-outline delete-btn"
                data-preview-delete="${escapeHTML(product.id)}"
            >
                Delete product
            </button>
        </div>
    `;

    const modal = $('product-preview-modal');

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('preview-open');

    $('preview-close-btn').focus();
}

function closeProductPreview() {
    const modal = $('product-preview-modal');

    if (!modal || modal.hidden) return;

    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('preview-open');

    previewProductId = null;
}


// --------------------------------------------------
// PRODUCT LIST EVENT DELEGATION
// --------------------------------------------------

$('admin-products').addEventListener('click', event => {
    const editButton = event.target.closest('[data-edit]');
    const deleteButton = event.target.closest('[data-delete]');

    if (editButton) {
        editProduct(editButton.dataset.edit);
        return;
    }

    if (deleteButton) {
        deleteProduct(deleteButton.dataset.delete);
        return;
    }

    const row = event.target.closest('[data-preview]');

    if (row) {
        openProductPreview(row.dataset.preview);
    }
});

$('admin-products').addEventListener('keydown', event => {
    if (
        event.target.matches('button') ||
        !['Enter', ' '].includes(event.key)
    ) {
        return;
    }

    const row = event.target.closest('[data-preview]');

    if (row) {
        event.preventDefault();
        openProductPreview(row.dataset.preview);
    }
});


// --------------------------------------------------
// MODAL EVENTS
// --------------------------------------------------

$('product-preview-modal').addEventListener('click', event => {
    if (event.target.closest('[data-preview-close]')) {
        closeProductPreview();
        return;
    }

    const editButton = event.target.closest('[data-preview-edit]');

    if (editButton) {
        editProduct(editButton.dataset.previewEdit);
        return;
    }

    const deleteButton = event.target.closest('[data-preview-delete]');

    if (deleteButton) {
        deleteProduct(deleteButton.dataset.previewDelete);
    }
});

$('preview-close-btn').addEventListener('click', closeProductPreview);

document.addEventListener('keydown', event => {
    if (
        event.key === 'Escape' &&
        !$('product-preview-modal').hidden
    ) {
        closeProductPreview();
    }
});


// --------------------------------------------------
// RESET FORM
// --------------------------------------------------

function resetProductForm() {
    $('product-form').reset();

    $('edit-id').value = '';

    $('form-title').textContent = 'Add a product';
    $('save-product-btn').textContent = 'Save product';

    $('product-error').textContent = '';

    $('front-file').value = '';
    $('back-file').value = '';

    $('p-in-stock').checked = true;
    $('p-badge').value = 'none';

    document.querySelector(
        'input[name="front-mode"][value="local"]'
    ).checked = true;

    document.querySelector(
        'input[name="back-mode"][value="local"]'
    ).checked = true;

    syncImageOptions('front');
    syncImageOptions('back');
}

$('clear-form-btn').addEventListener('click', () => {
    setTimeout(resetProductForm, 0);
});


// --------------------------------------------------
// RESTORE SESSION
// --------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    if (isLoggedIn()) {
        showDashboard();
    }
});
