// --- Product Database ---
const PRODUCTS = [
    {
        id: 1,
        name: "AeroBook Pro 15",
        category: "Laptops",
        price: 1299.99,
        oldPrice: 1499.99,
        rating: 5,
        ratingCount: 142,
        image: "https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=500&q=80",
        description: "Supercharged laptop featuring a next-generation M-series style processor, 16GB unified RAM, and a stunning 120Hz Liquid Retina display. Engineered for professional workflows.",
        features: ["Apple/M-Style Architecture", "16GB LPDDR5 RAM", "512GB Ultra-Fast NVMe SSD", "15.4-inch Liquid Retina Display"]
    },
    {
        id: 2,
        name: "Quantum X1 Phone",
        category: "Smartphones",
        price: 899.99,
        oldPrice: null,
        rating: 5,
        ratingCount: 98,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
        description: "Next-generation flagship smartphone with a 200MP camera sensor, Snapdragon octa-core CPU, and an all-day 5000mAh battery with 120W wireless charging capability.",
        features: ["200MP Triple Camera", "Snapdragon 8 Gen 3", "5000mAh Battery", "6.8-inch AMOLED 144Hz Screen"]
    },
    {
        id: 3,
        name: "SoundWave Aura ANC",
        category: "Headphones",
        price: 249.99,
        oldPrice: 299.99,
        rating: 4,
        ratingCount: 215,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
        description: "High-fidelity wireless over-ear headphones with custom Smart Active Noise Cancelation, spatial audio rendering, and an ultra-long 40-hour battery capacity.",
        features: ["Smart Hybrid Active Noise Cancelling", "40mm Bio-Diaphragm Drivers", "Spatial Audio Rendering", "40-Hour Bluetooth Playback"]
    },
    {
        id: 4,
        name: "Chronos Watch GT",
        category: "Smartwatches",
        price: 199.99,
        oldPrice: null,
        rating: 4,
        ratingCount: 88,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
        description: "Advanced fitness smartwatch featuring high-precision ECG analysis, real-time pulse monitoring, sleep cycle analytics, offline GPS mapping, and AMOLED glass.",
        features: ["ECG & Heart Rate Sensors", "Built-in Standalone GPS", "30-Day Activity Sleep Tracking", "Sleek AMOLED Display"]
    },
    {
        id: 5,
        name: "Apex Elite Gaming Mouse",
        category: "Gaming",
        price: 79.99,
        oldPrice: 99.99,
        rating: 5,
        ratingCount: 164,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80",
        description: "Ultra-lightweight gaming mouse featuring a 26K DPI optical sensor, custom RGB matrix, and a zero-latency wireless dual connection.",
        features: ["26,000 DPI Optical Sensor", "Dual Wireless (2.4Ghz + BT)", "59g Ultra-Lightweight Build", "Mechanical Switch Durability"]
    },
    {
        id: 6,
        name: "Matrix-87 Mechanical Keyboard",
        category: "Accessories",
        price: 129.99,
        oldPrice: 149.99,
        rating: 5,
        ratingCount: 112,
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=500&q=80",
        description: "TKL layout mechanical keyboard with hot-swappable yellow switches, PBT double-shot keycaps, and interior sound-absorbing dampening foam panels.",
        features: ["87-Key Tenkeyless Layout", "Hot-Swappable Yellow Switches", "Premium PBT Keycaps", "Full Custom RGB Programming"]
    },
    {
        id: 7,
        name: "Vortex VR Headset Gen-2",
        category: "Gaming",
        price: 499.99,
        oldPrice: null,
        rating: 4,
        ratingCount: 76,
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=500&q=80",
        description: "Immersive standalone VR system with 4K resolution screens, spatial surround sound sensors, and dual ergonomics motion touch controllers.",
        features: ["Standalone 4K Display Panels", "3D Spatial Surround Sound", "Dual Touch Motion Controllers", "Huge Gaming Title Ecosystem"]
    },
    {
        id: 8,
        name: "OptiSync Hub Pro",
        category: "Accessories",
        price: 59.99,
        oldPrice: null,
        rating: 4,
        ratingCount: 54,
        image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=500&q=80",
        description: "8-in-1 multi-port docking station with dual 4K HDMI outputs, high-speed 10Gbps USB-C data streams, and 100W Smart Power Delivery passthrough.",
        features: ["Dual 4K HDMI Output Ports", "100W Power Delivery Support", "10Gbps SuperSpeed USB-C Data", "Gigabit Ethernet RJ45 Connection"]
    },
    {
        id: 9,
        name: "AeroBuds Pro TWS",
        category: "Headphones",
        price: 99.99,
        oldPrice: 129.99,
        rating: 5,
        ratingCount: 175,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80",
        description: "Ergonomic true-wireless noise-isolating earbuds with instant Bluetooth 5.3 pairing, sweatproof rating casing, and compact wireless charging case.",
        features: ["Bluetooth 5.3 Quick Connect", "IPX5 Sweat & Water Resistance", "Smart Touch Tap Controls", "Wireless Qi Fast Charging Case"]
    }
];

// --- Application State ---
let cart = JSON.parse(localStorage.getItem('technova_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('technova_wishlist')) || [];
let activeFilter = 'all';
let searchQuery = '';

// --- DOM Elements ---
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const hamburgerTrigger = document.getElementById('hamburger-trigger');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavClose = document.getElementById('mobile-nav-close');

const productsGrid = document.getElementById('products-grid');
const productsCountLabel = document.getElementById('products-count-label');
const searchInput = document.getElementById('search-input');
const mobileSearchInput = document.getElementById('mobile-search-input');
const filterTabs = document.querySelectorAll('.filter-tab');

const cartTrigger = document.getElementById('cart-trigger');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const checkoutBtn = document.getElementById('checkout-btn');

const wishlistTrigger = document.getElementById('wishlist-trigger');
const wishlistDrawer = document.getElementById('wishlist-drawer');
const wishlistOverlay = document.getElementById('wishlist-overlay');
const wishlistClose = document.getElementById('wishlist-close');
const wishlistBadge = document.getElementById('wishlist-badge');
const wishlistItemsContainer = document.getElementById('wishlist-items-container');

const productModal = document.getElementById('product-modal');
const modalClose = document.getElementById('modal-close');
const modalContentGrid = document.getElementById('modal-content-grid');

const scrollTopBtn = document.getElementById('scroll-top-btn');

const chatbotTrigger = document.getElementById('chatbot-trigger');
const chatbotContainer = document.getElementById('chatbot-container');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSendBtn = document.getElementById('chatbot-send-btn');

const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');
const toastContainer = document.getElementById('toast-container');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateBadges();
    setupEventListeners();
});

// --- Scroll & Navigation Effects ---
window.addEventListener('scroll', () => {
    // Sticky Header class toggling
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Scroll to Top Button class toggling
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // Nav active section indicator on scroll
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            const id = sec.getAttribute('id');
            const targetNavLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (targetNavLink) {
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                targetNavLink.classList.add('active');
            }
        }
    });
});

// Scroll to Top event listener
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Menu Drawer Controls ---
const toggleMobileMenu = () => {
    mobileNavDrawer.classList.toggle('open');
    mobileNavOverlay.classList.toggle('open');
};
const closeMobileMenu = () => {
    mobileNavDrawer.classList.remove('open');
    mobileNavOverlay.classList.remove('open');
};

hamburgerTrigger.addEventListener('click', toggleMobileMenu);
mobileNavClose.addEventListener('click', closeMobileMenu);
mobileNavOverlay.addEventListener('click', closeMobileMenu);

// Drawer state logic utility
const openDrawer = (drawer, overlay) => {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent back scroll
};
const closeDrawer = (drawer, overlay) => {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
};

// Event listeners for drawers
cartTrigger.addEventListener('click', () => {
    renderCart();
    openDrawer(cartDrawer, cartOverlay);
});
cartClose.addEventListener('click', () => closeDrawer(cartDrawer, cartOverlay));
cartOverlay.addEventListener('click', () => closeDrawer(cartDrawer, cartOverlay));

wishlistTrigger.addEventListener('click', () => {
    renderWishlist();
    openDrawer(wishlistDrawer, wishlistOverlay);
});
wishlistClose.addEventListener('click', () => closeDrawer(wishlistDrawer, wishlistOverlay));
wishlistOverlay.addEventListener('click', () => closeDrawer(wishlistDrawer, wishlistOverlay));

// Modal view trigger helpers
const openModal = () => {
    productModal.classList.add('open');
    document.body.style.overflow = 'hidden';
};
const closeModal = () => {
    productModal.classList.remove('open');
    document.body.style.overflow = '';
};
modalClose.addEventListener('click', closeModal);
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeModal();
});

// --- Rendering Products Grid ---
const renderProducts = () => {
    // Filter product inventory
    const filtered = PRODUCTS.filter(p => {
        const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    productsCountLabel.innerText = searchQuery ? 
        `Found ${filtered.length} products matching "${searchQuery}"` : 
        `Showing ${filtered.length} products`;

    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-secondary);">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <h4>No gadgets found</h4>
                <p style="font-size: 0.9rem; margin-top: 0.3rem;">Try checking spelling or adjusting keywords.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const isWishlisted = wishlist.includes(p.id);
        const hasSale = p.oldPrice !== null;
        
        const card = document.createElement('div');
        card.className = 'product-card glass-card';
        
        card.innerHTML = `
            ${hasSale ? `<span class="product-badge badge-sale">SALE</span>` : ''}
            <button class="wishlist-btn-toggle ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${p.id})">
                <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <div class="product-image" onclick="openProductQuickView(${p.id})">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${p.category}</span>
                <h3 class="product-name" onclick="openProductQuickView(${p.id})" style="cursor:pointer;">${p.name}</h3>
                <p class="product-desc">${p.description}</p>
                <div class="rating-container">
                    ${renderStars(p.rating)}
                    <span class="rating-count">(${p.ratingCount})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">
                        $${p.price.toFixed(2)}
                        ${hasSale ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}
                    </span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})" aria-label="Add to Cart">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
};

const renderStars = (rating) => {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHtml += `<i class="fa-solid fa-star"></i>`;
        } else {
            starsHtml += `<i class="fa-regular fa-star"></i>`;
        }
    }
    return starsHtml;
};

// --- Quick View Modal Builder ---
window.openProductQuickView = (id) => {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const isWishlisted = wishlist.includes(p.id);
    const hasSale = p.oldPrice !== null;
    
    modalContentGrid.innerHTML = `
        <div class="modal-image-col">
            <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="modal-info-col">
            <span class="modal-cat">${p.category}</span>
            <h2 class="modal-name">${p.name}</h2>
            <div class="rating-container" style="margin-bottom: 1.2rem;">
                ${renderStars(p.rating)}
                <span class="rating-count">(${p.ratingCount} Customer Reviews)</span>
            </div>
            <div class="product-price" style="font-size: 1.8rem; margin-bottom: 1.2rem;">
                $${p.price.toFixed(2)}
                ${hasSale ? `<span class="old-price" style="font-size: 1.1rem;">$${p.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <p class="modal-desc">${p.description}</p>
            
            <ul class="modal-details-list">
                ${p.features.map(f => `<li><i class="fa-solid fa-circle-check" style="color: var(--accent-blue); margin-right: 0.5rem;"></i> <span>${f}</span></li>`).join('')}
            </ul>
            
            <div class="modal-action-row">
                <button class="btn btn-primary" onclick="addToCart(${p.id}); closeModal();" style="flex-grow:1;">
                    Add to Cart <i class="fa-solid fa-cart-plus"></i>
                </button>
                <button class="btn btn-secondary ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id}); updateModalWishlistBtn(this, ${p.id});" style="padding: 0.8rem 1rem;">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart" style="${isWishlisted ? 'color: var(--danger-color);' : ''}"></i>
                </button>
            </div>
        </div>
    `;
    openModal();
};

const updateModalWishlistBtn = (btnEl, id) => {
    const isWishlisted = wishlist.includes(id);
    const icon = btnEl.querySelector('i');
    if (isWishlisted) {
        icon.className = 'fa-solid fa-heart';
        icon.style.color = 'var(--danger-color)';
    } else {
        icon.className = 'fa-regular fa-heart';
        icon.style.color = '';
    }
};

// --- Cart State Management ---
window.addToCart = (id) => {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: p.id, quantity: 1 });
    }

    saveCart();
    updateBadges();
    showToast(`"${p.name}" added to cart!`, 'success');
};

const saveCart = () => {
    localStorage.setItem('technova_cart', JSON.stringify(cart));
};

window.updateCartQty = (id, change) => {
    const cartItem = cart.find(item => item.id === id);
    if (!cartItem) return;

    cartItem.quantity += change;
    if (cartItem.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }
    
    saveCart();
    updateBadges();
    renderCart();
};

window.removeFromCart = (id) => {
    const p = PRODUCTS.find(prod => prod.id === id);
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateBadges();
    renderCart();
    if (p) showToast(`"${p.name}" removed from cart.`, 'danger');
};

const renderCart = () => {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-drawer-msg">
                <i class="fa-solid fa-basket-shopping empty-drawer-icon"></i>
                <h4 style="color: var(--white);">Your cart is empty</h4>
                <p style="font-size: 0.85rem;">Browse products to populate your list.</p>
                <button class="btn btn-primary" onclick="closeDrawer(cartDrawer, cartOverlay)" style="margin-top: 1rem; font-size: 0.85rem; padding: 0.5rem 1rem;">Shop Gadgets</button>
            </div>
        `;
        cartSubtotal.innerText = '$0.00';
        checkoutBtn.style.display = 'none';
        return;
    }

    checkoutBtn.style.display = 'inline-flex';
    let subtotal = 0;

    cart.forEach(item => {
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (!p) return;

        subtotal += p.price * item.quantity;

        const row = document.createElement('div');
        row.className = 'drawer-item';
        row.innerHTML = `
            <div class="drawer-item-img">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="drawer-item-info">
                <h4 class="drawer-item-name">${p.name}</h4>
                <span class="drawer-item-price">$${p.price.toFixed(2)}</span>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateCartQty(${p.id}, -1)">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQty(${p.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${p.id})" aria-label="Remove Product"><i class="fa-solid fa-trash-can"></i></button>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
};

// Checkout event
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Simulate successful checkout transaction
    showToast('Processing payment...', 'success');
    
    setTimeout(() => {
        closeDrawer(cartDrawer, cartOverlay);
        cart = [];
        saveCart();
        updateBadges();
        
        // Show success screen dialog or alert
        alert('🎉 Order Placed Successfully!\n\nThank you for shopping at TechNova Store. A receipt and tracking number has been sent to your customer email.');
    }, 1500);
});

// --- Wishlist State Management ---
window.toggleWishlist = (id) => {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const index = wishlist.indexOf(id);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`"${p.name}" removed from wishlist.`, 'danger');
    } else {
        wishlist.push(id);
        showToast(`"${p.name}" saved to wishlist!`, 'success');
    }

    localStorage.setItem('technova_wishlist', JSON.stringify(wishlist));
    updateBadges();
    renderProducts();
};

const renderWishlist = () => {
    wishlistItemsContainer.innerHTML = '';
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="empty-drawer-msg">
                <i class="fa-solid fa-heart-crack empty-drawer-icon"></i>
                <h4 style="color: var(--white);">Your wishlist is empty</h4>
                <p style="font-size: 0.85rem;">Click heart icons to track products.</p>
            </div>
        `;
        return;
    }

    wishlist.forEach(id => {
        const p = PRODUCTS.find(prod => prod.id === id);
        if (!p) return;

        const row = document.createElement('div');
        row.className = 'drawer-item';
        row.innerHTML = `
            <div class="drawer-item-img">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="drawer-item-info">
                <h4 class="drawer-item-name">${p.name}</h4>
                <span class="drawer-item-price">$${p.price.toFixed(2)}</span>
                <button class="btn btn-primary" onclick="addToCart(${p.id}); toggleWishlist(${p.id}); renderWishlist();" style="font-size: 0.75rem; padding: 0.3rem 0.6rem; margin-top: 0.5rem;">
                    Buy Item <i class="fa-solid fa-cart-plus"></i>
                </button>
            </div>
            <button class="remove-item-btn" onclick="toggleWishlist(${p.id}); renderWishlist();" aria-label="Remove Saved Item"><i class="fa-solid fa-trash-can"></i></button>
        `;
        wishlistItemsContainer.appendChild(row);
    });
};

// Sync badges
const updateBadges = () => {
    // Cart Count sum of quantities
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.innerText = totalQty;
    
    // Wishlist Count absolute length
    wishlistBadge.innerText = wishlist.length;
};

// --- Live Search & Filtering Bindings ---
const setupEventListeners = () => {
    // Search listener Desktop
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Search listener Mobile
    mobileSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Category Tabs Filter click events
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilter = tab.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Direct redirection handlers (Offers redirect)
    document.querySelectorAll('[data-filter-redirect]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetFilter = link.getAttribute('data-filter-redirect');
            const matchingTab = document.querySelector(`.filter-tab[data-filter="${targetFilter}"]`);
            if (matchingTab) {
                // Focus/Tab change
                filterTabs.forEach(t => t.classList.remove('active'));
                matchingTab.classList.add('active');
                activeFilter = targetFilter;
                renderProducts();
            }
        });
    });

    // Category Grid Direct Click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            const tab = document.querySelector(`.filter-tab[data-filter="${cat}"]`);
            if (tab) {
                window.location.hash = '#products';
                tab.click();
            }
        });
    });

    // Footer direct filter mapping
    document.querySelectorAll('[data-filter-link]').forEach(link => {
        link.addEventListener('click', () => {
            const cat = link.getAttribute('data-filter-link');
            const tab = document.querySelector(`.filter-tab[data-filter="${cat}"]`);
            if (tab) {
                tab.click();
            }
        });
    });

    // FAQ Accordion Controls
    document.querySelectorAll('.faq-header').forEach(headerBtn => {
        headerBtn.addEventListener('click', () => {
            const currentItem = headerBtn.parentElement;
            const isActive = currentItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
            if (!isActive) {
                currentItem.classList.add('active');
            }
        });
    });

    // Form submissions Handling
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm(contactForm)) {
            showToast('Message sent! Nova AI will get back to you shortly.', 'success');
            contactForm.reset();
        }
    });

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        if (emailInput.value.trim() && emailInput.checkValidity()) {
            showToast('Subscribed! Check your inbox for a 10% coupon code.', 'success');
            newsletterForm.reset();
        } else {
            showToast('Please specify a valid email address.', 'danger');
        }
    });
};

const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--danger-color)';
        } else {
            input.style.borderColor = '';
        }

        if (input.type === 'email' && input.value.trim()) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(input.value.trim())) {
                isValid = false;
                input.style.borderColor = 'var(--danger-color)';
            }
        }
    });

    if (!isValid) {
        showToast('Please check required fields and syntax correctness.', 'danger');
    }
    return isValid;
};

// --- Toast Alerts Engine ---
const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-solid fa-circle-check';
    if (type === 'danger') iconClass = 'fa-solid fa-circle-exclamation';
    
    toast.innerHTML = `
        <i class="${iconClass} toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);
    
    // trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 50);

    // clear toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
};

// --- Floating AI Chatbot Engine ---
chatbotTrigger.addEventListener('click', () => {
    chatbotContainer.classList.toggle('open');
});
chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('open');
});

// Chatbot messages responder
const handleChatSend = () => {
    const text = chatbotInput.value.trim();
    if (!text) return;

    // Render user message box
    appendChatMessage(text, 'user');
    chatbotInput.value = '';

    // Simulate thinking delay
    setTimeout(() => {
        generateNovaAIResponse(text);
    }, 800);
};

chatbotSendBtn.addEventListener('click', handleChatSend);
chatbotInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChatSend();
});

const appendChatMessage = (content, sender) => {
    const msg = document.createElement('div');
    msg.className = `chat-msg chat-msg-${sender}`;
    msg.innerHTML = content;
    chatbotMessages.appendChild(msg);
    
    // Scroll chat content downwards
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
};

// AI keyword responder logic
const generateNovaAIResponse = (input) => {
    const rawText = input.toLowerCase();
    let reply = "";
    let matchedProducts = [];

    if (rawText.includes('laptop') || rawText.includes('computer') || rawText.includes('notebook')) {
        reply = "I found our premium computer configuration: the **AeroBook Pro 15**. It's built for heavy development work and design projects.";
        matchedProducts = [1];
    } 
    else if (rawText.includes('phone') || rawText.includes('smartphone') || rawText.includes('mobile')) {
        reply = "Looking for a smartphone? Check out the **Quantum X1 Phone**, which has a 200MP camera sensor and Snapdragon processors.";
        matchedProducts = [2];
    }
    else if (rawText.includes('headphone') || rawText.includes('audio') || rawText.includes('earbud') || rawText.includes('sound') || rawText.includes('music')) {
        reply = "Here are our top active noise-canceling audio gear recommendations:";
        matchedProducts = [3, 9];
    }
    else if (rawText.includes('watch') || rawText.includes('smartwatch') || rawText.includes('fitness')) {
        reply = "For tracking fitness and notifications, the **Chronos Watch GT** features excellent AMOLED glass and ECG heart sensors.";
        matchedProducts = [4];
    }
    else if (rawText.includes('gaming') || rawText.includes('game') || rawText.includes('vr') || rawText.includes('mouse')) {
        reply = "Check out our competitive gear: the standalone Vortex VR and the ultra-lightweight Apex Elite Mouse!";
        matchedProducts = [5, 7];
    }
    else if (rawText.includes('keyboard') || rawText.includes('accessory') || rawText.includes('dock') || rawText.includes('hub')) {
        reply = "Increase your desktop output utility with these accessories:";
        matchedProducts = [6, 8];
    }
    else if (rawText.includes('cheap') || rawText.includes('sale') || rawText.includes('discount') || rawText.includes('price')) {
        reply = "These items are currently running special discount tags:";
        // filter products with oldPrice !== null
        matchedProducts = PRODUCTS.filter(p => p.oldPrice !== null).map(p => p.id);
    }
    else if (rawText.includes('hi') || rawText.includes('hello') || rawText.includes('hey')) {
        reply = "Hello! I am Nova. You can ask me questions like 'Suggest headphones', 'Find laptops', or 'What is on sale?'";
    }
    else {
        reply = "I'm not sure I understand. You can search our database by typing categories like 'laptops', 'phones', 'smartwatches', or 'headphones'!";
    }

    appendChatMessage(reply, 'bot');

    // If matches exist, inject interactive product recommendation widgets inside the chat drawer!
    if (matchedProducts.length > 0) {
        matchedProducts.forEach(id => {
            const p = PRODUCTS.find(prod => prod.id === id);
            if (!p) return;

            const recCard = document.createElement('div');
            recCard.className = 'chat-product-recommend';
            recCard.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <div class="chat-product-recommend-info">
                    <span class="chat-product-recommend-name">${p.name}</span>
                    <span class="chat-product-recommend-price">$${p.price.toFixed(2)}</span>
                </div>
                <button class="chat-product-recommend-btn" onclick="addToCart(${p.id})">Add</button>
            `;
            chatbotMessages.appendChild(recCard);
        });
        
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
};
