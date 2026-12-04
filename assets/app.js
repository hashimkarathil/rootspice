
const STORE_KEY = "rootSpiceProductsV1";
const SETTINGS_KEY = "rootSpiceSettingsV1";
const CART_KEY = "rootSpiceCartV1";

const DEFAULT_NUMBER = "917736948900";

const seedProducts = [


{
    id: "p1",
    name: "Kerala Mango Pickle",
    category: "Pickles",
    price: 180,
    description: "A traditional Kerala-style mango pickle with a delicious balance of tang, warmth and spice. A perfect companion for rice, kanji and everyday meals.",
    front: "https://www.cookingandme.com/wp-content/uploads/2013/09/9735417666_8b999a4a19_z.jpg",
    back: "https://i.pinimg.com/originals/1a/14/df/1a14df869f9b8198059f861fe5a24bf0.jpg"
},
{
    id: "p2",
    name: "Lime Pickle",
    category: "Pickles",
    price: 150,
    description: "Bright, tangy lime pieces blended with a fragrant traditional spice mix. A bold little addition to your favourite meals.",
    front: "https://gayatristore.co.uk/cdn/shop/articles/Lime_Pickle_Recipe_2.png?crop=center&height=1200&v=1778678461&width=1200",
    back: "https://cloudfront-ap-southeast-2.images.arcpublishing.com/nzme/TSRGNRJYQBKSYJRX2NKY4AC6M4.jpg"
},
{
    id: "p3",
    name: "Chilli Powder",
    category: "Spice Powders",
    price: 120,
    description: "A vibrant, aromatic chilli powder to bring colour and a satisfying warmth to curries, marinades and everyday cooking.",
    front: "https://www.dhaarafoods.co.uk/cdn/shop/files/Dhaara_Foods_Red_Chilli_Powder.webp?v=1772203098&width=1946",
    back: "https://reddys.farm/cdn/shop/articles/Add_a_heading.jpg?v=1740011167"
},
{
    id: "p4",
    name: "Turmeric Powder",
    category: "Spice Powders",
    price: 100,
    description: "Golden turmeric powder with an earthy aroma. A pantry essential for curries, dals and homemade spice blends.",
    front: "https://joshispices.com/products/turmeric-powder-hero.jpg",
    back: "https://img500.exportersindia.com/product_images/bc-500/2021/11/9283862/turmeric-powder-1637220890-6082986.jpeg"
},

        
  
{
    id: "p5",
    name: "Garlic Pickle",
    category: "Pickles",
    price: 160,
    description: "Traditional spicy garlic pickle made with whole garlic cloves, aromatic spices and a rich tangy masala.",
    front: "https://gayatristore.co.uk/cdn/shop/articles/Blog_Page_on_Garlic_Pickle_Recipe.png?crop=center&height=1200&v=1779358190&width=1200",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqydKD8vy6s6TJhwW6OM0zR2iH8RtCR2Z2q1UEcUzbDg&s=10"
},
{
    id: "p6",
    name: "Mixed Vegetable Pickle",
    category: "Pickles",
    price: 170,
    description: "A delicious combination of mixed vegetables blended with traditional Indian pickle spices.",
    front: "https://www.prabhatkhabar.com/_next/image?q=75&url=https%3A%2F%2Fwpmedia.prabhatkhabar.com%2Fuploads%2F2026%2F02%2FGajar-Gobhi-Shalgam-Ka-Achar.jpg&w=1200",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWfbfyGAZarOoNeOjtaupkTu3H9a2TiUrxucB0yljUUQ&s=10"
},
{
    id: "p7",
    name: "Gooseberry Pickle",
    category: "Pickles",
    price: 180,
    description: "Tangy Indian gooseberry pickle prepared with aromatic spices and traditional seasoning.",
    front: "https://livecityin.com/content/uploads/photos/2025/12/livecityin_9e91292d9fc7bcdc656688e3e377a545.png",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEZohrQfpVRAd97YEikAt9Rqjnu28AwpmSY68J1UMJgA&s=10"
},
{
    id: "p8",
    name: "Ginger Pickle",
    category: "Pickles",
    price: 150,
    description: "A traditional ginger pickle with a bold combination of ginger, chilli and aromatic spices.",
    front: "https://rajaproducts.in/cdn/shop/files/Ginger_Pickle_Styled_Shot.png?v=1758236010&width=3840",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAvnnJiQgIYOsa2-IXV4B9108JbNFPiKWj-f1cnm2CA&s=10"
},
{
    id: "p9",
    name: "Coriander Powder",
    category: "Spice Powders",
    price: 100,
    description: "Fresh aromatic coriander powder for curries, gravies and everyday Indian cooking.",
    front: "https://cdn.shopify.com/s/files/1/0261/7960/0481/files/Coriander_Powder_png.png?v=1780490188",
    back: "https://static.wixstatic.com/media/c7c732_a0449e2c49e74175b90bfe4b92942ed2~mv2.jpg/v1/fill/w_2194%2Ch_1479%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/c7c732_a0449e2c49e74175b90bfe4b92942ed2~mv2.jpg"
},
{
    id: "p10",
    name: "Cumin Powder",
    category: "Spice Powders",
    price: 110,
    description: "Finely ground cumin powder with a warm earthy aroma, perfect for seasoning and traditional recipes.",
    front: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS022xrRuzdNdW28unTG3v4EVZHeM92wmczU1D1kHbK5Q&s=10",
    back: "https://i5.walmartimages.com/seo/Gillnx-Organic-Cumin-Powder-1-lb-16-oz-454-g-Ground-Spice-Non-GMO-Small-Farmer-Grown_0eb167a7-43ed-4263-b144-9c16b11bc310.e196ca0b5f9d440b7b463544d0e6a129.png"
},
{
    id: "p11",
    name: "Black Pepper Powder",
    category: "Spice Powders",
    price: 140,
    description: "Strong and aromatic ground black pepper for seasoning, curries and everyday cooking.",
    front: "https://www.caterforce.co.uk/app/uploads/2024/03/ac2db445c3df35ac4741b65ce1bb5ae96d991305_Ground_Black_Pepper_result.jpg",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhRAQF3Gh2mw53S246crjJmmXOgZmmF5QrVyyt4KDEsw&s=10"
},
{
    id: "p12",
    name: "Garam Masala",
    category: "Spice Powders",
    price: 130,
    description: "A fragrant traditional blend of roasted Indian spices that adds rich flavour to your favourite dishes.",
    front: "https://cdn.shopify.com/s/files/1/1751/6601/products/Garam_masala_powder_1_1400x.jpg?v=1580209063",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLlK0ZRSxHGdE_3Ip-UGHpTrV7FDx2SI3Ia2us6GVcDQ&s=10"
},
{
    id: "p13",
    name: "Sambar Powder",
    category: "Spice Powders",
    price: 120,
    description: "Traditional South Indian sambar powder made for delicious homemade sambar and vegetable curries.",
    front: "https://www.delightfoods.com/cdn/shop/files/Mylapore_Sambar_Podi_product.webp?v=1768977911&width=1946",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6gtKnt5Ljy5erKXidG77HuRlwPli8uqFAOq91HoBuA&s=10"
},
{
    id: "p14",
    name: "Chicken Masala",
    category: "Spice Powders",
    price: 140,
    description: "A flavourful Indian chicken masala blend for preparing rich, aromatic chicken curries.",
    front: "https://dukaan.b-cdn.net/1000x1000/webp/upload_file_service/c8ec4031-358b-4b52-a5c6-177a1e150f70/chicken-masala.jpeg",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZcEN6K_IG9NIMuYisU55YI_n4ZcJXyAZdjwG47pVZDQ&s=10"
},
{
    id: "p15",
    name: "Biryani Masala",
    category: "Spice Powders",
    price: 150,
    description: "Aromatic biryani masala with a balanced blend of traditional whole spices for delicious biryani.",
    front: "https://dukaan.b-cdn.net/1000x1000/webp/upload_file_service/b4047e29-071e-4935-bf7a-740f202898ae/big-biryani-masala-13294.jpg",
    back: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzNK2fzt_nMJNhkoppYKpC98fkqIYAmX1CaI_Isbdv5A&s=10"
}


];


// --------------------------------------------------
// STORAGE
// --------------------------------------------------

function getProducts() {
    try {
        const products = JSON.parse(localStorage.getItem(STORE_KEY));

        return Array.isArray(products) ? products : seedProducts;
    } catch {
        return seedProducts;
    }
}

function saveProducts(products) {
    localStorage.setItem(STORE_KEY, JSON.stringify(products));
}

function getSettings() {
    try {
        return {
            whatsapp: DEFAULT_NUMBER,
            ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}")
        };
    } catch {
        return { whatsapp: DEFAULT_NUMBER };
    }
}

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
        return Array.isArray(cart) ? cart : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}


// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function money(value) {
    return "₹" + Number(value).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function safeText(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );
}

function isInStock(product) {
    // Existing products without this property are treated as In Stock.
    return product.inStock !== false;
}

function getBadge(product) {
    return product.badge === "new" ? "new" : "none";
}

function waLink(message) {
    const number = getSettings().whatsapp.replace(/\D/g, "") || DEFAULT_NUMBER;

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
    window.open(waLink(message), "_blank", "noopener");
}

function showToast(message) {
    let toast = document.getElementById("store-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "store-toast";
        toast.className = "store-toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toast._timer);

    toast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// --------------------------------------------------
// CART BADGE
// --------------------------------------------------

function cartCount() {
    return getCart().reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );
}

function updateCartBadges() {
    document.querySelectorAll(".cart-count, #cart-count").forEach(element => {
        element.textContent = cartCount();
        element.hidden = cartCount() === 0;
    });
}


// --------------------------------------------------
// WHATSAPP ORDER
// --------------------------------------------------

function sendOrder(items, heading = "Hello! I would like to place an order:") {
    if (!items.length) {
        showToast("Your cart is empty.");
        return;
    }

    // Always check the latest stock before ordering.
    const products = getProducts();

    const unavailable = items.filter(item => {
        const product = products.find(p => p.id === item.id);
        return !product || !isInStock(product);
    });

    if (unavailable.length) {
        showToast("Some products are out of stock. Please update your cart.");
        renderCart();
        return;
    }

    const lines = items.map(item =>
        `• ${item.name} × ${item.quantity} = ${money(item.price * item.quantity)}`
    );

    const total = items.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );

    const message =
        `${heading}\n\n` +
        `${lines.join("\n")}\n\n` +
        `Total: ${money(total)}\n\n` +
        `Please confirm availability and delivery details.`;

    openWhatsApp(message);
}


// --------------------------------------------------
// ADD TO CART
// --------------------------------------------------

function addToCart(id, quantity = 1) {
    const product = getProducts().find(item => item.id === id);

    if (!product) return;

    if (!isInStock(product)) {
        showToast("Sorry, this product is currently out of stock.");
        return;
    }

    const cart = getCart();
    const qty = Math.max(1, Math.min(99, Number(quantity) || 1));

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity = Math.min(99, existing.quantity + qty);
        existing.name = product.name;
        existing.price = Number(product.price);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: qty
        });
    }

    saveCart(cart);
    updateCartBadges();

    showToast(`${product.name} added to cart.`);
}


// --------------------------------------------------
// PRODUCT BADGES
// --------------------------------------------------

function productBadgesHTML(product) {
    const badges = [];

    if (getBadge(product) === "new") {
        badges.push('<span class="product-badge badge-new">NEW</span>');
    }

    if (!isInStock(product)) {
        badges.push('<span class="product-badge badge-out">OUT OF STOCK</span>');
    }

    return badges.length
        ? `<div class="product-badges">${badges.join("")}</div>`
        : "";
}


// --------------------------------------------------
// PRODUCT CARDS
// --------------------------------------------------

function cardHTML(product) {
    const inStock = isInStock(product);

    return `
        <article class="product-card">

            <div class="product-image">

                <a href="product.html?id=${encodeURIComponent(product.id)}">
                    <img
                        src="${safeText(product.front)}"
                        alt="${safeText(product.name)}"
                        loading="lazy"
                    >
                </a>

                ${productBadgesHTML(product)}

                ${
                    inStock
                        ? `<button
                                class="quick-add"
                                type="button"
                                data-add="${safeText(product.id)}"
                            >
                                Add to Cart ↗
                           </button>`
                        : `<span class="quick-add quick-add-disabled">
                                Out of Stock
                           </span>`
                }

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${safeText(product.category)}
                </span>

                <h3>
                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        ${safeText(product.name)}
                    </a>
                </h3>

                <span class="product-price">
                    ${money(product.price)}
                </span>

            </div>

        </article>
    `;
}

function bindAddButtons(root = document) {
    root.querySelectorAll("[data-add]").forEach(button => {
        button.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();

            addToCart(button.dataset.add);
        });
    });
}

function renderCards(target, items) {
    if (!target) return;

    target.innerHTML = items.map(cardHTML).join("");

    bindAddButtons(target);
}


// --------------------------------------------------
// HOME PAGE
// --------------------------------------------------

function initHome() {
    renderCards(
        document.getElementById("featured-products"),
        getProducts().slice(0, 4)
    );

    const contactLink = document.getElementById("contact-whatsapp");

    if (contactLink) {
        contactLink.href = waLink(
            "Hello! I would like to know more about your products."
        );
    }

    const contactNumber = document.getElementById("contact-number");

    if (contactNumber) {
        contactNumber.textContent =
            "+" + getSettings().whatsapp.replace(/\D/g, "");
    }
}


// --------------------------------------------------
// PRODUCT CATALOG
// --------------------------------------------------

function initCatalog() {
    const grid = document.getElementById("catalog-products");

    if (!grid) return;

    const search = document.getElementById("product-search");
    const category = document.getElementById("category-filter");
    const sort = document.getElementById("sort-filter");

    function update() {
        let products = getProducts();

        const query = search.value.trim().toLowerCase();

        if (query) {
            products = products.filter(product =>
                (
                    product.name + " " +
                    product.category + " " +
                    product.description
                ).toLowerCase().includes(query)
            );
        }

        if (category.value !== "all") {
            products = products.filter(
                product => product.category === category.value
            );
        }

        if (sort.value === "low") {
            products.sort((a, b) => a.price - b.price);
        }

        if (sort.value === "high") {
            products.sort((a, b) => b.price - a.price);
        }

        if (sort.value === "az") {
            products.sort((a, b) => a.name.localeCompare(b.name));
        }

        renderCards(grid, products);

        const count = document.getElementById("results-count");

        if (count) {
            count.textContent =
                `${products.length} product${products.length === 1 ? "" : "s"} found`;
        }

        const empty = document.getElementById("empty-state");

        if (empty) {
            empty.hidden = products.length > 0;
        }
    }

    [search, category, sort].forEach(element => {
        if (element) {
            element.addEventListener("input", update);
            element.addEventListener("change", update);
        }
    });

    update();
}


// --------------------------------------------------
// PRODUCT DETAILS
// --------------------------------------------------

function initDetail() {
    const root = document.getElementById("product-detail");

    if (!root) return;

    const id = new URLSearchParams(location.search).get("id");
    const product = getProducts().find(item => item.id === id);

    if (!product) {
        root.innerHTML = `
            <div class="empty-state">
                Product not found.
                <a class="text-link" href="products.html">Browse products</a>
            </div>
        `;
        return;
    }

    document.title = product.name + " | Root & Spice";

    let currentView = "front";

    const inStock = isInStock(product);

    const stockHTML = inStock
        ? '<span class="detail-stock stock-available">● In Stock</span>'
        : '<span class="detail-stock stock-unavailable">● Out of Stock</span>';

    root.innerHTML = `
        <div class="detail-gallery">

            <div class="detail-main-image">

                <img
                    id="detail-image"
                    src="${safeText(product.front)}"
                    alt="${safeText(product.name)} front view"
                >

                ${productBadgesHTML(product)}

            </div>

            <div class="thumb-row">

                <button class="thumb active" data-view="front" aria-label="Front view">
                    <img src="${safeText(product.front)}" alt="Front view">
                </button>

                <button class="thumb" data-view="back" aria-label="Back view">
                    <img src="${safeText(product.back)}" alt="Back view">
                </button>

            </div>

        </div>

        <div class="detail-copy">

            <span class="product-category">
                ${safeText(product.category)}
            </span>

            <h1>${safeText(product.name)}</h1>

            <div class="detail-price">
                ${money(product.price)}
            </div>

            ${stockHTML}

            <p class="detail-description">
                ${safeText(product.description)}
            </p>

            <div class="quantity-row">

                <label for="detail-qty">Quantity</label>

                <div class="quantity-control">

                    <button id="qty-minus" aria-label="Decrease quantity">−</button>

                    <input
                        id="detail-qty"
                        value="1"
                        type="number"
                        min="1"
                        max="99"
                        inputmode="numeric"
                        ${!inStock ? "disabled" : ""}
                    >

                    <button id="qty-plus" aria-label="Increase quantity">+</button>

                </div>

            </div>

            <div class="detail-actions">

                <button
                    class="btn btn-primary"
                    id="detail-add"
                    ${!inStock ? "disabled" : ""}
                >
                    Add to Cart
                </button>

                <button
                    class="btn btn-outline"
                    id="detail-buy"
                    ${!inStock ? "disabled" : ""}
                >
                    Buy Now ↗
                </button>

            </div>

            <p class="hint">
                ${
                    inStock
                        ? "Add products to your cart and checkout through WhatsApp."
                        : "This product is currently unavailable. Please check again later."
                }
            </p>

        </div>
    `;

    // Front / Back image gallery
    root.querySelectorAll("[data-view]").forEach(button => {
        button.addEventListener("click", () => {
            currentView = button.dataset.view;

            root.querySelectorAll(".thumb").forEach(thumb => {
                thumb.classList.toggle("active", thumb === button);
            });

            const image = document.getElementById("detail-image");

            image.src = product[currentView];
            image.alt = product.name + " " + currentView + " view";
        });
    });

    const quantityInput = document.getElementById("detail-qty");

    document.getElementById("qty-minus").onclick = () => {
        quantityInput.value = Math.max(
            1,
            (Number(quantityInput.value) || 1) - 1
        );
    };

    document.getElementById("qty-plus").onclick = () => {
        quantityInput.value = Math.min(
            99,
            (Number(quantityInput.value) || 1) + 1
        );
    };

    const getQuantity = () => Math.min(
        99,
        Math.max(1, parseInt(quantityInput.value, 10) || 1)
    );

    document.getElementById("detail-add").onclick = () => {
        if (!isInStock(product)) {
            showToast("This product is out of stock.");
            return;
        }

        addToCart(product.id, getQuantity());
    };

    document.getElementById("detail-buy").onclick = () => {
        if (!isInStock(product)) {
            showToast("This product is out of stock.");
            return;
        }

        sendOrder(
            [{
                id: product.id,
                name: product.name,
                price: Number(product.price),
                quantity: getQuantity()
            }],
            "Hello! I would like to buy this product:"
        );
    };

    renderCards(
        document.getElementById("related-products"),
        getProducts()
            .filter(item => item.id !== product.id)
            .slice(0, 4)
    );
}


// --------------------------------------------------
// CART PAGE
// --------------------------------------------------

function renderCart() {
    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    const cart = getCart();
    const products = getProducts();

    const empty = document.getElementById("cart-empty");
    const content = document.getElementById("cart-content");

    if (!cart.length) {
        cartItems.innerHTML = "";

        if (empty) empty.hidden = false;
        if (content) content.hidden = true;

        updateCartBadges();
        return;
    }

    if (empty) empty.hidden = true;
    if (content) content.hidden = false;

    let subtotal = 0;

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const inStock = isInStock(product);
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const price = Number(product.price);

        subtotal += price * quantity;

        return `
            <div class="cart-item">

                <img
                    src="${safeText(product.front)}"
                    alt="${safeText(product.name)}"
                >

                <div class="cart-item-info">

                    <h3>${safeText(product.name)}</h3>

                    <p>${money(price)}</p>

                    <small class="${inStock ? 'stock-in' : 'stock-out'}">
                        ${inStock ? "In Stock" : "Out of Stock"}
                    </small>

                    <div class="cart-quantity">

                        <button
                            type="button"
                            data-cart-minus="${safeText(item.id)}"
                            aria-label="Decrease quantity"
                        >−</button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-cart-plus="${safeText(item.id)}"
                            aria-label="Increase quantity"
                            ${!inStock ? "disabled" : ""}
                        >+</button>

                    </div>

                </div>

                <div class="cart-item-end">

                    <strong>${money(price * quantity)}</strong>

                    <button
                        type="button"
                        class="cart-remove"
                        data-cart-remove="${safeText(item.id)}"
                    >
                        Remove
                    </button>

                </div>

            </div>
        `;
    }).join("");

    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (subtotalElement) subtotalElement.textContent = money(subtotal);
    if (totalElement) totalElement.textContent = money(subtotal);

    // Disable checkout if any product is unavailable.
    const hasUnavailable = cart.some(item => {
        const product = products.find(p => p.id === item.id);
        return !product || !isInStock(product);
    });

    const checkoutButton = document.getElementById("buy-all-btn");

    if (checkoutButton) {
        checkoutButton.disabled = hasUnavailable;

        checkoutButton.title = hasUnavailable
            ? "Remove out-of-stock products before checkout."
            : "";
    }

    cartItems.querySelectorAll("[data-cart-minus]").forEach(button => {
        button.onclick = () => changeCartQuantity(button.dataset.cartMinus, -1);
    });

    cartItems.querySelectorAll("[data-cart-plus]").forEach(button => {
        button.onclick = () => changeCartQuantity(button.dataset.cartPlus, 1);
    });

    cartItems.querySelectorAll("[data-cart-remove]").forEach(button => {
        button.onclick = () => removeFromCart(button.dataset.cartRemove);
    });

    updateCartBadges();
}

function changeCartQuantity(id, change) {
    const cart = getCart();
    const item = cart.find(product => product.id === id);

    if (!item) return;

    const product = getProducts().find(p => p.id === id);

    if (!product) {
        removeFromCart(id);
        return;
    }

    if (change > 0 && !isInStock(product)) {
        showToast("This product is out of stock.");
        return;
    }

    item.quantity = Math.max(
        1,
        Math.min(99, item.quantity + change)
    );

    saveCart(cart);
    renderCart();
}

function removeFromCart(id) {
    saveCart(getCart().filter(item => item.id !== id));

    renderCart();
    updateCartBadges();

    showToast("Product removed from cart.");
}

function clearCart() {
    saveCart([]);
    renderCart();
    updateCartBadges();
}


// --------------------------------------------------
// CART CHECKOUT
// --------------------------------------------------


function initCheckout() {
    const buyAllButton = document.getElementById("buy-all-btn");

    if (!buyAllButton) return;

    const addressToggle = document.getElementById("delivery-address-toggle");
    const addressWrap = document.getElementById("delivery-address-wrap");

    if (addressToggle && addressWrap) {
        addressToggle.addEventListener("change", () => {
            addressWrap.hidden = !addressToggle.checked;
        });
    }

    buyAllButton.addEventListener("click", () => {
        const cart = getCart();

        if (!cart.length) {
            showToast("Your cart is empty.");
            return;
        }

        const products = getProducts();

        // Recheck stock before checkout
        const unavailable = cart.some(item => {
            const product = products.find(p => p.id === item.id);
            return !product || !isInStock(product);
        });

        if (unavailable) {
            showToast("Please remove out-of-stock products before checkout.");
            renderCart();
            return;
        }

        const items = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return {
                id: product.id,
                name: product.name,
                price: Number(product.price),
                quantity: Number(item.quantity)
            };
        });

        const customerName =
            document.getElementById("customer-name")?.value.trim() || "";

        const customerPhone =
            document.getElementById("customer-phone")?.value.trim() || "";

        const wantsAddress = addressToggle?.checked || false;

        const address = wantsAddress
            ? document.getElementById("delivery-address")?.value.trim() || ""
            : "";

        if (wantsAddress && !address) {
            showToast("Please enter your delivery address.");
            return;
        }

        const lines = items.map(item =>
            `• ${item.name} × ${item.quantity} = ${money(item.price * item.quantity)}`
        );

        const total = items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        let message =
            "Hello! I would like to place an order:\n\n" +
            lines.join("\n") +
            `\n\nTotal: ${money(total)}`;

        if (customerName) {
            message += `\nCustomer name: ${customerName}`;
        }

        if (customerPhone) {
            message += `\nPhone: ${customerPhone}`;
        }

        if (address) {
            message += `\nDelivery address: ${address}`;
        }

        message += "\n\nPlease confirm my order.";

        // Open WhatsApp checkout
        openWhatsApp(message);

        // Clear cart after opening WhatsApp
        clearCart();

        // Reset checkout fields
        document.getElementById("customer-name").value = "";
        document.getElementById("customer-phone").value = "";
        document.getElementById("delivery-address").value = "";

        if (addressToggle) {
            addressToggle.checked = false;
        }

        if (addressWrap) {
            addressWrap.hidden = true;
        }

        showToast("Checkout opened! Your cart is now empty.");
    });
}



// --------------------------------------------------
// MOBILE NAVIGATION
// --------------------------------------------------

function initNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("open");

            toggle.setAttribute(
                "aria-expanded",
                nav.classList.contains("open")
            );
        });
    }
}


// --------------------------------------------------
// INITIALIZE
// --------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();

    updateCartBadges();

    initHome();
    initCatalog();
    initDetail();

    renderCart();
    initCheckout();
});
