// ============================================
// SLAITE E-COMMERCE - 30+ PRODUK LENGKAP
// Full Featured: Stock, Login, Admin, Index, Transaksi, Edit
// ============================================

// Data 30+ PRODUK REALISTIS
let products = [
    // LAPTOP & KOMPUTER
    { id: 1, name: "Asus ROG Strix G15", price: 18500000, stock: 8, image: "💻", category: "Laptop Gaming" },
    { id: 2, name: "MacBook Pro M2", price: 28500000, stock: 5, image: "💻", category: "Laptop Premium" },
    { id: 3, name: "Lenovo IdeaPad 5", price: 9500000, stock: 15, image: "💻", category: "Laptop Office" },
    { id: 4, name: "HP Pavilion 15", price: 12500000, stock: 12, image: "💻", category: "Laptop Gaming" },
    
    // SMARTPHONE
    { id: 5, name: "iPhone 15 Pro Max", price: 22500000, stock: 10, image: "📱", category: "Smartphone Premium" },
    { id: 6, name: "Samsung S24 Ultra", price: 19500000, stock: 8, image: "📱", category: "Smartphone Premium" },
    { id: 7, name: "Xiaomi 14 Pro", price: 12500000, stock: 20, image: "📱", category: "Smartphone" },
    { id: 8, name: "Realme GT5", price: 6500000, stock: 25, image: "📱", category: "Smartphone Gaming" },
    
    // AUDIO
    { id: 9, name: "AirPods Pro 2", price: 3850000, stock: 30, image: "🎧", category: "TWS" },
    { id: 10, name: "Sony WH-1000XM5", price: 6500000, stock: 18, image: "🎧", category: "Headphone" },
    { id: 11, name: "JBL Tune 760NC", price: 1850000, stock: 40, image: "🎧", category: "Headphone" },
    
    // WEARABLE
    { id: 12, name: "Apple Watch Ultra", price: 12500000, stock: 12, image: "⌚", category: "Smartwatch Premium" },
    { id: 13, name: "Samsung Galaxy Watch 6", price: 4850000, stock: 22, image: "⌚", category: "Smartwatch" },
    { id: 14, name: "Xiaomi Smart Band 8", price: 650000, stock: 100, image: "⌚", category: "Fitness Tracker" },
    
    // TABLET
    { id: 15, name: "iPad Pro 12.9", price: 18500000, stock: 7, image: "📲", category: "Tablet Premium" },
    { id: 16, name: "Samsung Tab S9", price: 12500000, stock: 10, image: "📲", category: "Tablet" },
    { id: 17, name: "Lenovo Tab P11", price: 3850000, stock: 25, image: "📲", category: "Tablet" },
    
    // KAMERA
    { id: 18, name: "Canon EOS R6", price: 28500000, stock: 4, image: "📷", category: "Mirrorless" },
    { id: 19, name: "Sony A7 IV", price: 38500000, stock: 3, image: "📷", category: "Mirrorless" },
    { id: 20, name: "GoPro Hero 12", price: 7850000, stock: 15, image: "📹", category: "Action Cam" },
    
    // GAMING
    { id: 21, name: "PS5 Slim", price: 9500000, stock: 6, image: "🎮", category: "Console" },
    { id: 22, name: "Nintendo Switch OLED", price: 5850000, stock: 12, image: "🎮", category: "Console" },
    { id: 23, name: "Razer DeathAdder V3", price: 1250000, stock: 35, image: "🖱️", category: "Gaming Mouse" },
    
    // HOME & FASHION
    { id: 24, name: "Dyson V15 Vacuum", price: 12500000, stock: 8, image: "🧹", category: "Home Appliance" },
    { id: 25, name: "Philips Air Fryer", price: 1850000, stock: 28, image: "🍟", category: "Kitchen" },
    { id: 26, name: "Ray-Ban Wayfarer", price: 2850000, stock: 20, image: "🕶️", category: "Eyewear" },
    
    // ACCESSORIES
    { id: 27, name: "Apple MagSafe Charger", price: 850000, stock: 50, image: "🔌", category: "Charger" },
    { id: 28, name: "Samsung 2TB SSD", price: 2850000, stock: 40, image: "💾", category: "Storage" },
    { id: 29, name: "SanDisk 1TB MicroSD", price: 1250000, stock: 60, image: "💾", category: "Storage" },
    { id: 30, name: "TP-Link AX5400 Router", price: 2850000, stock: 25, image: "📶", category: "Networking" },
    
    // POPULAR
    { id: 31, name: "Powerbank Anker 20000mAh", price: 650000, stock: 80, image: "🔋", category: "Powerbank" },
    { id: 32, name: "Logitech MX Master 3S", price: 1850000, stock: 30, image: "🖱️", category: "Mouse" },
    { id: 33, name: "Keyboard Mechanical RGB", price: 950000, stock: 45, image: "⌨️", category: "Keyboard" }
];

let cart = [];
let orders = [];
let isLoggedIn = false;
let currentUser = null;

// Admin credentials
const adminCredentials = {
    username: "admin",
    password: "admin123"
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    loadData();
});

// ======================================
// UTILITY FUNCTIONS
// ======================================
function saveData() {
    localStorage.setItem('slaite-products', JSON.stringify(products));
    localStorage.setItem('slaite-cart', JSON.stringify(cart));
    localStorage.setItem('slaite-orders', JSON.stringify(orders));
    localStorage.setItem('slaite-user', JSON.stringify({ isLoggedIn, currentUser }));
}

function loadData() {
    const savedProducts = localStorage.getItem('slaite-products');
    const savedCart = localStorage.getItem('slaite-cart');
    const savedOrders = localStorage.getItem('slaite-orders');
    const savedUser = localStorage.getItem('slaite-user');
    
    if (savedProducts) products = JSON.parse(savedProducts);
    if (savedCart) cart = JSON.parse(savedCart);
    if (savedOrders) orders = JSON.parse(savedOrders);
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        isLoggedIn = userData.isLoggedIn;
        currentUser = userData.currentUser;
    }
    
    renderProducts();
    updateCartCount();
}

function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID').format(number);
}

// ======================================
// PRODUCT FUNCTIONS
// ======================================
function renderProducts() {
    renderFilteredProducts(products);
}

function renderFilteredProducts(filteredProducts) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="addToCart(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="category-badge">${product.category}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">Rp ${formatRupiah(product.price)}</div>
                <div class="product-stock ${product.stock === 0 ? 'out-of-stock' : ''}">
                    ${product.stock === 0 ? '❌ Stok Habis' : `✅ Stok: ${product.stock}`}
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) {
        showNotification('❌ Produk tidak tersedia atau stok habis!', 'error');
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        if (cartItem.quantity >= product.stock) {
            showNotification('❌ Stok tidak mencukupi!', 'error');
            return;
        }
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    product.stock--;
    saveData();
    updateCartCount();
    renderProducts();
    showNotification(`✅ ${product.name} ditambahkan ke keranjang!`);
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
    });
    
    renderFilteredProducts(filteredProducts);
}

// ======================================
// CART FUNCTIONS
// ======================================
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function showCart() {
    document.getElementById('cartModal').style.display = 'block';
    renderCart();
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = cart.length === 0 ? 
        '<div style="text-align: center; padding: 3rem; color: #666;"><i class="fas fa-shopping-cart" style="font-size: 4rem; margin-bottom: 1rem;"></i><p>Keranjang kosong 😢</p></div>' :
        cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rp ${formatRupiah(item.price)} <span style="color: #666;">× ${item.quantity}</span></p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️ Hapus</button>
                    </div>
                </div>
            </div>
        `).join('');
    
    document.getElementById('cartTotal').textContent = formatRupiah(total);
}

function changeQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        products.find(p => p.id === productId).stock++;
        saveData();
        renderCart();
        renderProducts();
        updateCartCount();
    }
}

function removeFromCart(productId) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        products.find(p => p.id === productId).stock += cartItem.quantity;
        cart = cart.filter(item => item.id !== productId);
        saveData();
        renderCart();
        renderProducts();
        updateCartCount();
        showNotification('🗑️ Item dihapus dari keranjang');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Keranjang kosong!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const order = {
        id: 'TRX' + Date.now().toString().slice(-6),
        items: [...cart],
        total,
        date: new Date().toLocaleString('id-ID'),
        status: 'Menunggu Pembayaran'
    };
    
    orders.push(order);
    cart = [];
    saveData();
    closeCart();
    
    document.getElementById('transactionId').textContent = order.id;
    document.getElementById('checkoutTotal').textContent = formatRupiah(total);
    document.getElementById('checkoutDate').textContent = order.date;
    document.getElementById('checkoutModal').style.display = 'block';
    updateCartCount();
    renderProducts();
}

// ======================================
// LOGIN FUNCTIONS
// ======================================
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === adminCredentials.username && password === adminCredentials.password) {
        isLoggedIn = true;
        currentUser = username;
        saveData();
        closeLogin();
        showNotification('✅ Login berhasil! Selamat datang Admin 🛠️');
        document.querySelector('.admin-btn').textContent = 'Admin Panel';
    } else {
        showNotification('❌ Username atau password salah!', 'error');
    }
});

// ======================================
// ADMIN FUNCTIONS
// ======================================
function showAdmin() {
    if (!isLoggedIn) {
        alert('Silakan login terlebih dahulu!');
        showLogin();
        return;
    }
    document.getElementById('adminModal').style.display = 'block';
    renderAdminProducts();
    renderAdminOrders();
}

function closeAdmin() {
    document.getElementById('adminModal').style.display = 'none';
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

function renderAdminProducts() {
    const adminProducts = document.getElementById('adminProducts');
    adminProducts.innerHTML = products.map(product => `
        <div class="product-card" style="margin-bottom: 1.5rem; cursor: default;">
            <div class="product-image">${product.image}</div>
            <div style="padding: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">${product.name}</h4>
                <p><strong>Harga:</strong> Rp ${formatRupiah(product.price)}</p>
                <p><strong>Stock:</strong> ${product.stock}</p>
                <p><strong>Kategori:</strong> ${product.category}</p>
                <button onclick="deleteProduct(${product.id})" style="background: #dc3545; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer; margin-top: 0.5rem;">🗑️ Hapus</button>
            </div>
        </div>
    `).join('');
}

function renderAdminOrders() {
    const adminOrders = document.getElementById('adminOrders');
    adminOrders.innerHTML = orders.length === 0 ? 
        '<p style="text-align: center; color: #666; padding: 3rem;">📭 Belum ada pesanan</p>' :
        orders.map(order => `
            <div style="border: 2px solid #e9ecef; padding: 1.5rem; margin-bottom: 1rem; border-radius: 15px; background: #f8f9fa;">
                <h4 style="color: #495057;">🆔 ${order.id}</h4>
                <p><strong>📅 Tanggal:</strong> ${order.date}</p>
                <p><strong>💰 Total:</strong> <span style="color: #28a745; font-size: 1.3rem;">Rp ${formatRupiah(order.total)}</span></p>
                <p><strong>📦 Status:</strong> 
                    <span style="padding: 5px 12px; border-radius: 20px; font-weight: 600; 
                        ${order.status === 'Selesai' ? 'background: #d4edda; color: #155724;' : 
                          order.status === 'Dikirim' ? 'background: #cce5ff; color: #004085;' : 
                          'background: #fff3cd; color: #856404;'}">
                        ${order.status}
                    </span>
                </p>
                <div style="margin-top: 1rem;">
                    <button onclick="updateOrderStatus('${order.id}', 'Dikirim')" 
                            style="background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 20px; margin-right: 0.5rem; cursor: pointer;">🚚 Kirim</button>
                    <button onclick="updateOrderStatus('${order.id}', 'Selesai')" 
                            style="background: #28a745; color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer;">✅ Selesai</button>
                </div>
            </div>
        `).join('');
}

document.getElementById('addProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('productName').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const category = document.getElementById('productCategory').value;
    
    const newProduct = {
        id: Date.now(),
        name,
        price,
        stock,
        image: '🛍️',
        category: category
    };
    
    products.push(newProduct);
    saveData();
    renderProducts();
    renderAdminProducts();
    this.reset();
    showNotification(`✅ Produk "${name}" berhasil ditambahkan!`);
});

function deleteProduct(productId) {
    if (confirm('Yakin ingin menghapus produk ini?')) {
        products = products.filter(p => p.id !== productId);
        saveData();
        renderProducts();
        renderAdminProducts();
        showNotification('🗑️ Produk berhasil dihapus');
    }
}

function updateOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = status;
        saveData();
        renderAdminOrders();
        showNotification(`✅ Status pesanan ${orderId} diupdate ke "${status}"`);
    }
}

// ======================================
// UI HELPERS
// ======================================
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'error' ? '#dc3545' : '#28a745';
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 18px 25px;
        border-radius: 15px;
        z-index: 3000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: slideInRight 0.4s ease-out;
        font-weight: 500;
        max-width: 350px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.4s ease-in reverse';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}