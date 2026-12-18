// Lista de los productos. Precios, Referencias. 
const products = [
  // Básico 
  { id: 1, name: 'Camiseta Básica Negra', collection: 'Básicos', category: 'camisetas', price: 59900, image: 'img/productos/1.jpg', tag: ''},
  { id: 2, name: 'Hoodie Básico Gris', collection: 'Básicos', category: 'buzos', price: 129900, image: 'img/productos/2.jpg', tag: 'Nuevo'},
  { id: 3, name: 'Jogger Básico Negro', collection: 'Básicos', category: 'pantalones', price: 99900, image: 'img/productos/3.jpg', tag: ''},
  { id: 4, name: 'Gorra Básica Negra', collection: 'Básicos', category: 'gorras', price: 49900, image: 'img/productos/4.jpg', tag: ''},

  // Oversize
  { id: 5, name: 'Camiseta Oversize Blanca', collection: 'Oversize', category: 'camisetas', price: 79900, image: 'img/productos/5.jpg', tag: 'Top'},
  { id: 6, name: 'Hoodie Oversize Beige', collection: 'Oversize', category: 'buzos', price: 149900, image: 'img/productos/6.jpg', tag: ''},
  { id: 7, name: 'Camiseta Oversize Lavada', collection: 'Oversize', category: 'camisetas', price: 89900, image: 'img/productos/7.jpg', tag: 'Nuevo'},
  { id: 8, name: 'Pantalón Wide Leg', collection: 'Oversize', category: 'pantalones', price: 139900, image: 'img/productos/8.jpg', tag: ''},

  // Streetwear
  { id: 9, name: 'Pantalón Cargo Verde', collection: 'Streetwear', category: 'pantalones', price: 149900, image: 'img/productos/9.jpg', tag: 'Top'},
  { id: 10, name: 'Buzo Cuello Redondo', collection: 'Streetwear', category: 'buzos', price: 119900, image: 'img/productos/10.jpg', tag: ''},
  { id: 11, name: 'Tenis Urbanos Blancos', collection: 'Streetwear', category: 'zapatos', price: 219900, image: 'img/productos/11.jpg', tag: ''},
  { id: 12, name: 'Gorra Truker', collection: 'Streetwear', category: 'gorras', price: 59900, image: 'img/productos/12.jpg', tag: 'Últimas'},

  // Deportivo
  { id: 13, name: 'Camiseta Deportiva Dry', collection: 'Deportivo', category: 'camisetas', price: 69900, image: 'img/productos/13.jpg', tag: ''},
  { id: 14, name: 'Jogger Deportivo', collection: 'Deportivo', category: 'pantalones', price: 109900, image: 'img/productos/14.jpg', tag: ''},
  { id: 15, name: 'Tenis Running', collection: 'Deportivo', category: 'zapatos', price: 24900, image: 'img/productos/15.jpg', tag: 'Top'},
  { id: 16, name: 'Buzo Deportivo Con Cremallera', collection: 'Deportivo', category: 'buzos', price: 139900, image: 'img/productos/16.jpg', tag: ''},
]

const  productGrid = document.getElementById('productGrid');
const sectionTitle = document.getElementById('sectionTitle');
const results = document.getElementById('results');
const brandTabs = document.querySelectorAll('.brand-tab');
const categoryButtons = document.querySelectorAll('.filter');

// Filtros seleccionados actualmente
let currentBrand = 'Todas';
let currentCategory = 'todo';

// 89900 -> "$89.900"
function formatPrice(value) {
  return '$' + value.toLocaleString('es-CO');
}

function renderProducts(list) {
  productGrid.innerHTML = '';
  results.textContent = `${list.length} ${list.length === 1 ? 'producto' : 'productos'}`;

  if (list.length === 0) {
    productGrid.innerHTML = '<p class="empty">No hay productos de esta marca en esta categoría.</p>';
    return;
  }

  list.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.06}s`;

    card.innerHTML = `
      <div class="product-card__image">
        ${product.tag ? `<span class="product-card__tag">${product.tag}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" onerror="this.remove()">
        <button class="product-card__add" data-id="${product.id}">Agregar al carrito</button>
      </div>
      <div class="product-card__info">
        <span class="product-card__brand">${product.collection}</span>
        <h3 class="product-card__name">${product.name}</h3>
        <span class="product-card__price">${formatPrice(product.price)}</span>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// Aplica los dos filtros al mismo tiempo
function applyFilters() {
  const filtered = products.filter(product => {
    const matchBrand = currentBrand === 'Todas' || product.collection === currentBrand;
    const matchCategory = currentCategory === 'todo' || product.category === currentCategory;
    return matchBrand && matchCategory;
  });

  sectionTitle.textContent = currentBrand === 'Todas' ? 'Lo más nuevo' : currentBrand;
  renderProducts(filtered);
}

// Marca como activo el botón clickeado y desmarca los demás
function setActive(buttons, activeButton) {
  buttons.forEach(btn => btn.classList.remove('active'));
  activeButton.classList.add('active');
}

brandTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    setActive(brandTabs, tab);
    currentBrand = tab.dataset.brand;
    applyFilters();
  });
});

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    setActive(categoryButtons, button);
    currentCategory = button.dataset.category;
    applyFilters();
  });
});

applyFilters();


// ==== CARRITO ==== 
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cart');
const overlay = document.getElementById('overlay');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartTotalItems = document.getElementById('cartTotalItems');
const cartCount = document.getElementById('cartCount');
const clearCartBtn = document.getElementById('clearCart');
const toast = document.getElementById('toast');

// El carrito guarada solo el id del producto y la cantidad: [{id: 6, qty: 2}]
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('jfCart')) || [];
  } catch {
    return[]
  }
}

function saveCart() {
  try {
    localStorage.setItem('jfCart', JSON.stringify(cart));
  } catch {}
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('show');
  document.body.classList.add('no-scroll');
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
  document.body.classList.remove('no-scroll');
}

function addToCart(id) {
  const item = cart.find(item => item.id === id);

  if (item) {
    item.qty++; 
  } else {
    cart.push({ id: id, qty: 1});
  }

  updateCart();
  showToast(`${getProduct(id).name} agregado al carrito`);

  // Reinicia la animación del contador 
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
}

function changeQty(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  // Por si se borró un producto de la lista y quedo guardado en el carrito 
  cart = cart.filter(item => getProduct(item.id));
  saveCart();
  renderCard();
}

function renderCard() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + getProduct(item.id).price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotalItems.textContent = `(${totalItems})`;  
  cartTotalEl.textContent = formatPrice(total);

  if (cart.length === 0){
    cartItemsEl.innerHTML = '<p class="cart__empty">Tu carrito esta vacío.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => {
    const product = getProduct(item.id);

    return `
    <div class="cart-item">
      <div class="cart-item__image">
        <img src="${product.image}" alt="${product.name}" onerror="this.remove()">
      </div>
      <div>
        <span class="cart-item__brand">${product.collection}</span>
        <h4 class="cart-item__name">${product.name}</h4>
        <span class="cart-item__price">${formatPrice(product.price * item.qty)}</span>
        <div class="qty">
          <button data-action="minus" data-id="${product.id}">−</button>
          <span>${item.qty}</span>
          <button data-action="plus" data-id="${product.id}">+</button>
        </div>
      </div>
      <button class="cart-item__remove" data-action="remove" data-id="${product.id}">Quitar</button>
    </div> 
   `;
  }). join('');
}

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// Botones "Agregar al carrito" de las tarjetas 
productGrid.addEventListener('click', event => {
  const button = event.target.closest('.product-card__add');
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

// Botones +, - y Quitar dentro del carrito
cartItemsEl.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === 'plus') changeQty(id, 1);
  if (action === 'minus') changeQty(id, -1);
  if (action === 'remove') removeFromCart(id);
});

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', () => {
  cart = [];
  updateCart();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeCart();
});

updateCart();


// ==== WHATSAPP ====
// Número de la tienda: +57 + el celular, sin espacios ni el signo +
const WHATSAPP_NUMBER = '570000000000';

const checkoutBtn = document.getElementById('checkoutBtn');
const whatsappFloat = document.getElementById('whatsappFloat');

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function buildOrderMessage() {
  let message = '¡Hola! Quiero hacer este pedido:\n\n';
  let total = 0;

  cart.forEach(item => {
    const product = getProduct(item.id);
    const subtotal = product.price * item.qty;
    total += subtotal;
    message +=  `. ${item.qty} x ${product.name} (${product.collection}) - ${formatPrice(subtotal)}\n`;
  });

  message += `\n*Total: ${formatPrice(total)}*\n\n¿Me confirman disponibilidad y talla?`;
  return message;
}

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Tu carrito está vacío');
    return;
  }

  window.open(whatsappLink(buildOrderMessage()), '_blank');
});

whatsappFloat.href = whatsappLink('¡Hola! Quiero información sobre sus productos.');


// ==== NOSOTROS, CONTACTO Y FOOTER ====
const contactForm = document.getElementById('contactForm');
const generalMessage = '¡Hola! Quuiero información sobre sus productos';

// Año actual en el footer 
document.getElementById('year').textContent = new Date().getFullYear();

// Links de Whatsapp en contacto y footer 
document.getElementById('contactWhatsapp').href = whatsappLink(generalMessage);
document.getElementById('footerWhatsapp').href = whatsappLink(generalMessage);

// Formulario: arma el mensaje y lo abre en Whatsapp
contactForm.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('contactNombre').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  window.open(whatsappLink(`¡Holaa! soy ${name}.\n\n${message}`), '_blank');
  contactForm.reset();
});

// Marcas del footer: abren el catálogo filtrado en esa marca
document.querySelectorAll('[data-brand-link]').forEach(link => {
  link.addEventListener('click', () => {
    const tab = document.querySelector(`.brand-tab[data-brand="${link.dataset.brandLink}"]`);
    if (tab) tab.click();
  });
});

// Hace aparecer los elementos .reveal cuando entran en pantalla
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));


// ==== CARRUSEL DE LA PORTADA ==== 
const SLIDE_TIME = 5; // Segundo que dura cada foto 

const slider = document.getElementById('heroSlider');
const slides = slider.querySelectorAll('.slide');
const progress = document.getElementById('sliderProgress');
const slideLabel = document.getElementById('slideLabel');
const slideCurrent = document.getElementById('slideCurrent');


let currentSlide = 0;

slider.style.setProperty('--duration', `${SLIDE_TIME}s`);
document.getElementById('slideTotal').textContent = String(slides.length).padStart(2, '0');

// Crea una barrita de progreso por cada foto 
slides.forEach((slide, index) => {
  const bar = document.createElement('button');
  bar.className = 'progress-bar';
  bar.setAttribute('aria-label', `Ir a la foto ${index + 1}`);
  bar.innerHTML = '<span></span>';
  bar.addEventListener('click', () => goToSlide(index));
  progress.appendChild(bar);
});

const bars = progress.querySelectorAll('.progress-bar');

function goToSlide(index) {
  // Si pasa del final vuelve a la primera, y si va antes de la primera salta a la última 
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));

  bars.forEach((bar, i) => {
    bar.classList.remove('active');
    bar.classList.toggle('done', i < currentSlide);
  });

  // Reinicia la animación de la barra actual
  void bars[currentSlide].offsetWidth;
  bars[currentSlide].classList.add('active');
  
  slideCurrent.textContent = String(currentSlide + 1).padStart(2, '0');
  slideLabel.textContent = slides[currentSlide].dataset.label;
}

// Cuando la barra termina de llenarse, pasa a la siguiente foto 
progress.addEventListener('animationend', () => goToSlide(currentSlide +1));

document.getElementById('prevSlide').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextSlide').addEventListener('click', () => goToSlide(currentSlide + 1));

// Deslizar con el dedo en el celular 
let touchStartX = 0;

slider.addEventListener('touchstart', event => {
  touchStartX = event.touches[0].clientX;
}, { passive: true});

slider.addEventListener('touchend', event => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 50) {
    goToSlide(currentSlide + (distance < 0 ? 1 : -1));
  }
});

goToSlide(0);


// ===== MENÚ DE CELULAR =====
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

function toggleMenu(open) {
  menuBtn.classList.toggle('open', open);
  mobileNav.classList.toggle('open', open);
  document.body.classList.toggle('no-scroll', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

menuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.contains('open');
  toggleMenu(!isOpen);
});

// Al tocar un link, se cierra el menú y baja a esa sección
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});


// ===== BUSCADOR =====
const searchBtn = document.getElementById('searchBtn');
const searchPanel = document.getElementById('search');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchSuggestions = document.getElementById('searchSuggestions');
const closeSearchBtn = document.getElementById('closeSearch');

// Palabras extra para cada categoría, así "tenis" encuentra los zapatos
const synonyms = {
  camisetas: 'camisa polo',
  buzos: 'hoodie saco',
  pantalones: 'jogger jean',
  zapatos: 'tenis zapatillas',
  gorras: 'gorra cachucha'
};

// "Camiseta Básica" -> "camiseta basica" (sin mayúsculas ni tildes)
function normalizeText(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function searchProducts(query) {
  const words = normalizeText(query).split(' ').filter(word => word !== '');

  return products.filter(product => {
    const text = normalizeText(
      `${product.name} ${product.collection} ${product.category} ${synonyms[product.category] || ''}`
    );
    // El producto tiene que tener TODAS las palabras que escribió el usuario
    return words.every(word => text.includes(word));
  });
}

function renderSearch() {
  const query = searchInput.value.trim();

  // Las sugerencias solo se ven cuando no hay nada escrito
  searchSuggestions.style.display = query ? 'none' : 'block';

  if (!query) {
    searchResults.innerHTML = '';
    return;
  }

  const found = searchProducts(query);

  if (found.length === 0) {
    searchResults.innerHTML = '<p class="search__empty"></p>';
    searchResults.firstChild.textContent = `No encontramos nada para "${query}".`;
    return;
  }

  searchResults.innerHTML = found.map(product => `
    <div class="search-item">
      <div class="search-item__image">
        <img src="${product.image}" alt="${product.name}" onerror="this.remove()">
      </div>
      <div>
        <span class="search-item__brand">${product.collection}</span>
        <h4 class="search-item__name">${product.name}</h4>
        <span class="search-item__price">${formatPrice(product.price)}</span>
      </div>
      <button class="search-item__add" data-id="${product.id}">Agregar</button>
    </div>
  `).join('');
}

function openSearch() {
  searchPanel.classList.add('open');
  overlay.classList.add('show');
  document.body.classList.add('no-scroll');
  searchInput.focus({ preventScroll: true });
}

function closeSearch() {
  searchPanel.classList.remove('open');
  overlay.classList.remove('show');
  document.body.classList.remove('no-scroll');
}

searchBtn.addEventListener('click', openSearch);
closeSearchBtn.addEventListener('click', closeSearch);
overlay.addEventListener('click', closeSearch);
searchInput.addEventListener('input', renderSearch);

// Al tocar una búsqueda popular, la escribe en la barra
searchSuggestions.addEventListener('click', event => {
  const chip = event.target.closest('.chip');
  if (!chip) return;
  searchInput.value = chip.dataset.search;
  renderSearch();
  searchInput.focus();
});

// Botón "Agregar" de los resultados
searchResults.addEventListener('click', event => {
  const button = event.target.closest('.search-item__add');
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeSearch();
});