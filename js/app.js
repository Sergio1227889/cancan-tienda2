// ============================================
// CANCAN - TIENDA MAYORISTA DE JUGUETES PARA PERROS
// ============================================

// Datos de productos mayorista
const products = [
  {
    id: 1,
    name: 'Pelota de Tenis Resistente',
    description: 'Pelotas de tenis profesionales para perros. Resistentes y duraderas.',
    price: 0.85,
    unit: 'Unidad',
    minOrder: 50,
    image: 'images/pelota-tenis.jpg',
    category: 'pelotas',
    badge: 'Popular'
  },
  {
    id: 2,
    name: 'Cuerda de Algodón Trenzada',
    description: 'Cuerda de algodón 100% natural. Perfecta para jugar al tira y afloja.',
    price: 1.20,
    unit: 'Unidad',
    minOrder: 30,
    image: 'images/cuerda-algodon.jpg',
    category: 'cuerdas',
    badge: null
  },
  {
    id: 3,
    name: 'Juguete Kong Resistente',
    description: 'Juguete de goma resistente. Ideal para perros medianos y grandes.',
    price: 2.50,
    unit: 'Unidad',
    minOrder: 20,
    image: 'images/kong.jpg',
    category: 'goma',
    badge: 'Bestseller'
  },
  {
    id: 4,
    name: 'Hueso de Nylon Masticable',
    description: 'Hueso de nylon duradero. Ayuda a limpiar los dientes del perro.',
    price: 1.80,
    unit: 'Unidad',
    minOrder: 40,
    image: 'images/hueso-nylon.jpg',
    category: 'masticables',
    badge: null
  },
  {
    id: 5,
    name: 'Frisbee para Perros',
    description: 'Frisbee de goma suave. Seguro para la boca del perro.',
    price: 1.50,
    unit: 'Unidad',
    minOrder: 35,
    image: 'images/frisbee.jpg',
    category: 'pelotas',
    badge: null
  },
  {
    id: 6,
    name: 'Peluche Chirriante',
    description: 'Juguete de peluche con sonido chirriante. Entretenimiento garantizado.',
    price: 2.20,
    unit: 'Unidad',
    minOrder: 25,
    image: 'images/peluche.jpg',
    category: 'peluches',
    badge: 'Nuevo'
  },
  {
    id: 7,
    name: 'Juego de 10 Pelotas Variadas',
    description: 'Pack de 10 pelotas de diferentes tamaños y texturas.',
    price: 8.50,
    unit: 'Pack',
    minOrder: 10,
    image: 'images/pack-pelotas.jpg',
    category: 'packs',
    badge: 'Oferta'
  },
  {
    id: 8,
    name: 'Juguete Interactivo Dispensador',
    description: 'Juguete que dispensa premios. Estimula la mente del perro.',
    price: 3.80,
    unit: 'Unidad',
    minOrder: 15,
    image: 'images/dispensador.jpg',
    category: 'interactivos',
    badge: null
  },
  {
    id: 9,
    name: 'Cama Ortopédica para Perro',
    description: 'Cama cómoda con espuma ortopédica. Talla M.',
    price: 15.00,
    unit: 'Unidad',
    minOrder: 5,
    image: 'images/cama.jpg',
    category: 'accesorios',
    badge: 'Premium'
  },
  {
    id: 10,
    name: 'Collar Ajustable Reflectante',
    description: 'Collar de nylon con reflectantes. Seguridad garantizada.',
    price: 2.80,
    unit: 'Unidad',
    minOrder: 30,
    image: 'images/collar.jpg',
    category: 'accesorios',
    badge: null
  },
  {
    id: 11,
    name: 'Juguete de Caucho Natural',
    description: 'Juguete 100% caucho natural. Ecológico y duradero.',
    price: 3.20,
    unit: 'Unidad',
    minOrder: 20,
    image: 'images/caucho.jpg',
    category: 'goma',
    badge: 'Eco'
  },
  {
    id: 12,
    name: 'Pack Profesional 50 Juguetes',
    description: 'Pack surtido de 50 juguetes variados. Ideal para tiendas.',
    price: 89.99,
    unit: 'Pack',
    minOrder: 1,
    image: 'images/pack-50.jpg',
    category: 'packs',
    badge: 'Mayorista'
  }
];

// Carrito
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Elementos del DOM
const cartBtn = document.querySelector('.cart-btn');
const cartBadge = document.querySelector('.cart-badge');
const productsContainer = document.getElementById('products-container');
const cartItemsContainer = document.getElementById('cart-items');
const cartSummary = document.getElementById('cart-summary');
const emptyCart = document.getElementById('empty-cart');
const categoryFilter = document.getElementById('category-filter');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

// ============================================
// FUNCIONES DE CARRITO
// ============================================

function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (totalItems > 0) {
    cartBadge.textContent = totalItems;
  } else {
    cartBadge.textContent = '0';
  }
}

function addToCart(product, quantity = 1) {
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity: quantity
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  showNotification(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getCartItems() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// ============================================
// RENDERIZADO DE PRODUCTOS
// ============================================

function renderProducts(productsToShow = products) {
  if (!productsContainer) return;
  
  productsContainer.innerHTML = productsToShow.map(product => `
    <div class="product-card">
      <div class="product-image-container">
        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        <img src="${product.image}" alt="${product.name}" class="product-image">
      </div>
      <div class="product-content">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-pricing">
          <div class="product-price-label">Precio Mayorista</div>
          <div class="product-price">€${product.price.toFixed(2)}</div>
          <div class="product-unit">por ${product.unit} | Mín. ${product.minOrder}</div>
        </div>
        <div class="product-actions">
          <input type="number" class="qty-input" value="1" min="${product.minOrder}" step="1" id="qty-${product.id}">
          <button class="btn btn-primary btn-small" onclick="addToCartWithQty(${product.id})">
            Agregar
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCartWithQty(productId) {
  const product = products.find(p => p.id === productId);
  const qtyInput = document.getElementById(`qty-${productId}`);
  const quantity = parseInt(qtyInput.value) || 1;
  
  if (quantity < product.minOrder) {
    showNotification(`Cantidad mínima: ${product.minOrder}`, 'error');
    return;
  }
  
  addToCart(product, quantity);
}

// ============================================
// RENDERIZADO DEL CARRITO
// ============================================

function renderCart() {
  if (!cartItemsContainer) return;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    if (emptyCart) emptyCart.style.display = 'block';
    if (cartSummary) cartSummary.style.display = 'none';
    return;
  }
  
  if (emptyCart) emptyCart.style.display = 'none';
  if (cartSummary) cartSummary.style.display = 'block';
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <div class="cart-item-price">€${(item.price * item.quantity).toFixed(2)}</div>
        <div style="font-size: 0.875rem; color: #999;">€${item.price.toFixed(2)} x ${item.quantity}</div>
      </div>
      <div class="cart-item-quantity">
        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
        <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        <button class="qty-btn" onclick="removeFromCart(${item.id})" style="color: var(--error);">✕</button>
      </div>
    </div>
  `).join('');
  
  updateCartSummary();
}

function updateCartSummary() {
  if (!cartSummary) return;
  
  const subtotal = getCartTotal();
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;
  const items = getCartItems();
  
  cartSummary.innerHTML = `
    <h3 style="margin-bottom: var(--spacing-lg); color: white;">Resumen del Pedido</h3>
    <div class="summary-row">
      <span>Artículos:</span>
      <span>${items}</span>
    </div>
    <div class="summary-row">
      <span>Subtotal:</span>
      <span>€${subtotal.toFixed(2)}</span>
    </div>
    <div class="summary-row">
      <span>Envío:</span>
      <span>${shipping === 0 ? 'Gratis' : '€' + shipping.toFixed(2)}</span>
    </div>
    ${subtotal > 0 && subtotal <= 200 ? `<div style="font-size: 0.875rem; color: rgba(255,255,255,0.8); margin-bottom: var(--spacing-md);">Envío gratis a partir de €200</div>` : ''}
    <div class="summary-row total">
      <span>Total:</span>
      <span>€${total.toFixed(2)}</span>
    </div>
    <button class="btn btn-secondary" style="width: 100%; margin-top: var(--spacing-lg); color: var(--primary); background-color: white;" onclick="proceedToCheckout()">
      Solicitar Presupuesto
    </button>
  `;
}

// ============================================
// FILTRADO DE PRODUCTOS
// ============================================

function filterProducts(category) {
  if (category === 'todos') {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

if (categoryFilter) {
  categoryFilter.addEventListener('change', (e) => {
    filterProducts(e.target.value);
  });
}

// ============================================
// NOTIFICACIONES
// ============================================

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 6rem;
    right: 1rem;
    background-color: ${type === 'success' ? '#10B981' : '#EF4444'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// CHECKOUT
// ============================================

function proceedToCheckout() {
  if (cart.length === 0) {
    showNotification('El carrito está vacío', 'error');
    return;
  }
  
  const total = getCartTotal();
  const items = cart.map(item => `${item.quantity}x ${item.name} (€${(item.price * item.quantity).toFixed(2)})`).join('\n');
  const message = `Hola CanCan,\n\nMe gustaría solicitar presupuesto para el siguiente pedido:\n\n${items}\n\nTotal: €${total.toFixed(2)}\n\nPor favor, confirmen disponibilidad y envío.`;
  
  const whatsappUrl = `https://wa.me/34612345678?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

// ============================================
// CARRITO MODAL
// ============================================

if (cartBtn) {
  cartBtn.addEventListener('click', () => {
    window.location.href = '/carrito.html';
  });
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  
  if (productsContainer) {
    renderProducts();
  }
  
  if (cartItemsContainer) {
    renderCart();
  }
});

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
