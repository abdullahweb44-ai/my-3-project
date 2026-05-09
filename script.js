// ===== Product Data =====
const products = [
    {
        id: 1,
        name: 'Minimalist T-Shirt',
        category: 'tops',
        price: 49.99,
        description: 'Premium cotton blend'
    },
    {
        id: 2,
        name: 'Silk Blouse',
        category: 'tops',
        price: 89.99,
        description: 'Luxurious silk fabric'
    },
    {
        id: 3,
        name: 'Classic Jeans',
        category: 'bottoms',
        price: 129.99,
        description: 'Premium denim'
    },
    {
        id: 4,
        name: 'Tailored Trousers',
        category: 'bottoms',
        price: 119.99,
        description: 'Perfect fit'
    },
    {
        id: 5,
        name: 'Evening Dress',
        category: 'dresses',
        price: 249.99,
        description: 'Elegant design'
    },
    {
        id: 6,
        name: 'Casual Midi Dress',
        category: 'dresses',
        price: 99.99,
        description: 'Comfortable style'
    },
    {
        id: 7,
        name: 'Leather Belt',
        category: 'accessories',
        price: 59.99,
        description: 'Italian leather'
    },
    {
        id: 8,
        name: 'Silk Scarf',
        category: 'accessories',
        price: 79.99,
        description: 'Premium silk'
    }
];

// ===== State Management =====
let cart = [];
let currentFilter = 'all';

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
    setupEventListeners();
    loadCartFromStorage();
    updateCartCount();
});

// ===== Product Display =====
function initializeProducts() {
    renderProducts(products);
}

function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (productsToRender.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1/-1;"><p>No products found</p></div>';
        return;
    }

    productsToRender.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">👗</div>
        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h3 class="product-name">${product.name}</h3>
            <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="product-btn" onclick="addProductToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    return card;
}

// ===== Filter Functionality =====
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            filterProducts();
        });
    });

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (!e.target.classList.contains('cart-link')) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
            }
            closeHamburgerMenu();
        });
    });

    // Hamburger menu
    document.querySelector('.hamburger').addEventListener('click', toggleHamburgerMenu);

    // Cart link
    document.querySelector('.cart-link').addEventListener('click', openCart);

    // Design controls
    document.getElementById('baseColor').addEventListener('change', updateGarmentPreview);
    document.getElementById('textColor').addEventListener('change', updateGarmentPreview);
    document.getElementById('designText').addEventListener('input', updateGarmentPreview);
    document.getElementById('garmentType').addEventListener('change', updateGarmentPreview);
    document.getElementById('designPrice').addEventListener('change', updatePriceDisplay);

    // Color value display
    document.getElementById('baseColor').addEventListener('input', (e) => {
        document.getElementById('colorValue').textContent = e.target.value.toUpperCase();
    });

    document.getElementById('textColor').addEventListener('input', (e) => {
        document.getElementById('textColorValue').textContent = e.target.value.toUpperCase();
    });
}

function filterProducts() {
    const filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    renderProducts(filtered);
}

// ===== Hamburger Menu =====
function toggleHamburgerMenu() {
    const menu = document.querySelector('.nav-menu');
    menu.classList.toggle('active');
}

function closeHamburgerMenu() {
    const menu = document.querySelector('.nav-menu');
    menu.classList.remove('active');
}

// ===== Scroll Navigation =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        closeHamburgerMenu();
    }
}

// ===== Cart Management =====
function addProductToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const cartItem = {
            id: Date.now(),
            ...product,
            type: 'product'
        };
        cart.push(cartItem);
        saveCartToStorage();
        updateCartCount();
        showNotification(`${product.name} added to cart!`);
    }
}

function addDesignToCart() {
    const garmentType = document.getElementById('garmentType').value;
    const baseColor = document.getElementById('baseColor').value;
    const designText = document.getElementById('designText').value || 'Your Design';
    const textColor = document.getElementById('textColor').value;
    const price = parseFloat(document.getElementById('designPrice').value);

    if (!designText.trim()) {
        showNotification('Please enter design text', 'error');
        return;
    }

    const cartItem = {
        id: Date.now(),
        name: `Custom ${garmentType.charAt(0).toUpperCase() + garmentType.slice(1)}`,
        category: 'custom',
        price: price,
        type: 'design',
        garmentType,
        baseColor,
        designText,
        textColor
    };

    cart.push(cartItem);
    saveCartToStorage();
    updateCartCount();
    showNotification('Custom design added to cart!');
    resetDesignForm();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCartToStorage();
    updateCartCount();
    renderCartItems();
    updateCartSummary();
}

function updateCartCount() {
    const count = cart.length;
    document.querySelector('.cart-count').textContent = count;
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-state"><p>Your cart is empty</p></div>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => {
        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.type === 'design' ? item.designText + ' • ' + item.garmentType : item.description}</p>
            </div>
            <div style="display: flex; align-items: center; gap: 20px;">
                <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        </div>
        `;
    }).join('');
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const shipping = cart.length > 0 ? 10 : 0;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('shipping').textContent = '$' + shipping.toFixed(2);
    document.getElementById('total').textContent = '$' + total.toFixed(2);
}

function saveCartToStorage() {
    localStorage.setItem('velouraCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('velouraCart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch (e) {
            cart = [];
        }
    }
}

// ===== Modal Management =====
function openCart() {
    renderCartItems();
    updateCartSummary();
    document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    closeCart();
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function completeCheckout(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    // Generate order number
    const orderNumber = 'VEL' + Date.now().toString().slice(-8);
    document.getElementById('orderNumber').textContent = orderNumber;

    // Close checkout and show success
    closeCheckout();
    document.getElementById('successModal').classList.add('active');

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
}

function resetAndClose() {
    document.getElementById('successModal').classList.remove('active');
    document.getElementById('checkoutForm').reset();
    resetDesignForm();
}

// ===== Design Studio =====
function updateGarmentPreview() {
    const baseColor = document.getElementById('baseColor').value;
    const textColor = document.getElementById('textColor').value;
    const designText = document.getElementById('designText').value || 'Your Design';
    
    const garmentBase = document.getElementById('garmentBase');
    const garmentText = document.getElementById('garmentText');

    garmentBase.style.backgroundColor = baseColor;
    garmentText.style.color = textColor;
    garmentText.textContent = designText;
}

function updatePriceDisplay() {
    const price = document.getElementById('designPrice').value;
    document.getElementById('priceDisplay').textContent = parseFloat(price).toFixed(2);
}

function resetDesignForm() {
    document.getElementById('garmentType').value = 'tshirt';
    document.getElementById('baseColor').value = '#000000';
    document.getElementById('textColor').value = '#FFFFFF';
    document.getElementById('designText').value = '';
    document.getElementById('designPrice').value = '89.99';
    document.getElementById('colorValue').textContent = '#000000';
    document.getElementById('textColorValue').textContent = '#FFFFFF';
    document.getElementById('priceDisplay').textContent = '89.99';
    updateGarmentPreview();
}

// ===== Notifications =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = type === 'error' ? 'notification error' : 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3500);
}

// ===== Animations =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    .cart-item {
        animation: fadeInUp 0.3s ease;
    }

    .notification {
        animation: slideInRight 0.4s ease;
    }
`;
document.head.appendChild(style);

// ===== Close modals on outside click =====
window.addEventListener('click', (event) => {
    const cartModal = document.getElementById('cartModal');
    const checkoutModal = document.getElementById('checkoutModal');
    const successModal = document.getElementById('successModal');

    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === checkoutModal) {
        closeCheckout();
    }
    if (event.target === successModal) {
        resetAndClose();
    }
});
