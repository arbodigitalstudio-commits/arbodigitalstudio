const PRODUCTS = [
  {
    id: 1,
    name: 'Blend "Capítulo Uno"',
    category: 'grano',
    categoryLabel: 'Café en Grano',
    price: 95,
    emoji: '🫘',
    desc: 'Cosecha de altura con notas a cacao oscuro, avellana y panela (340g).'
  },
  {
    id: 2,
    name: 'Honey Geisha de Niebla',
    category: 'grano',
    categoryLabel: 'Café en Grano',
    price: 125,
    emoji: '🌿',
    desc: 'Proceso honey floral con acidez brillante a mandarina y jazmín (250g).'
  },
  {
    id: 3,
    name: 'Latte Vainilla & Cardamomo',
    category: 'bebidas',
    categoryLabel: 'Bebida de Autor',
    price: 34,
    emoji: '☕',
    desc: 'Espresso doble con reducción artesanal de vainilla natural y cardamomo.'
  },
  {
    id: 4,
    name: 'Cold Brew Tónico Cítrico',
    category: 'bebidas',
    categoryLabel: 'Bebida de Autor',
    price: 38,
    emoji: '🧊',
    desc: 'Extracción en frío de 18 horas servido con agua tónica y piel de naranja.'
  },
  {
    id: 5,
    name: 'Box "Tarde de Lluvia"',
    category: 'boxes',
    categoryLabel: 'Box Temático',
    price: 210,
    emoji: '📖',
    desc: 'Bolsa de café 340g + novela corta seleccionada + galletas de mantequilla.'
  },
  {
    id: 6,
    name: 'Kit Prensa Francesa Inicial',
    category: 'boxes',
    categoryLabel: 'Box Temático',
    price: 280,
    emoji: '🎁',
    desc: 'Prensa de vidrio de 600ml + café molido grueso + guía de extracción.'
  }
];

let cart = [];

const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const checkoutFeedback = document.getElementById('checkoutFeedback');

function renderProducts(filter = 'all') {
  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-art">
        <span class="product-cat">${product.categoryLabel}</span>
        <span>${product.emoji}</span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.desc}</p>
      <div class="product-bottom">
        <span class="price">Q${product.price}.00</span>
        <button class="add-btn" onclick="addToCart(${product.id})">+ Agregar</button>
      </div>
    </article>
  `).join('');
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  checkoutFeedback.textContent = '';
  updateCartUI();
  openCart();
}

function addClubBox() {
  const clubId = 99;
  const existing = cart.find(item => item.id === clubId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: clubId,
      name: 'Suscripción Club Café & Letras',
      price: 185,
      qty: 1
    });
  }
  checkoutFeedback.textContent = '';
  updateCartUI();
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  cartCountEl.textContent = totalItems;
  cartSubtotalEl.textContent = `Q${subtotal}.00`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-msg">Tu carrito está vacío. Agrega un café o box para probar la experiencia.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>Q${item.price}.00 c/u</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Restar">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Sumar">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    checkoutFeedback.textContent = 'Agrega al menos un producto para probar el pedido.';
    return;
  }
  checkoutFeedback.textContent = '✓ ¡Pedido de demostración confirmado! Así recibiría la orden tu cliente.';
  cart = [];
  updateCartUI();
});

renderProducts();