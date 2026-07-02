// ============================================================
// TANDOOR TALES — shop page logic
// Product grid -> favourites + cart -> validated checkout -> confirmation
// ============================================================

const MENU = [
  { id: 'burger', name: 'Fire-Grilled Burger', price: 120, art: 'burger', cat: 'mains', desc: 'Char-grilled patty, smoked chilli mayo, toasted bun.', badge: 'Bestseller' },
  { id: 'pizza', name: 'Tandoor Pizza', price: 250, art: 'pizza', cat: 'mains', desc: 'Wood-fire base, molten cheese, roasted peppers.' },
  { id: 'sandwich', name: 'Grilled Sandwich', price: 90, art: 'sandwich', cat: 'mains', desc: 'Triple-layer veg stack, toasted and pressed.' },
  { id: 'wrap', name: 'Smoky Paneer Wrap', price: 110, art: 'wrap', cat: 'mains', desc: 'Grilled paneer, charred pepper, mint chutney, rolled tight.', badge: 'New' },
  { id: 'fries', name: 'Peri-Peri Fries', price: 80, art: 'fries', cat: 'sides', desc: 'Skin-on fries tossed in smoked peri-peri spice.' },
  { id: 'juice', name: 'Fresh Fruit Juice', price: 60, art: 'juice', cat: 'sides', desc: 'Seasonal fruit, pressed to order, no added sugar.' },
  { id: 'shake', name: 'Salted Caramel Shake', price: 130, art: 'shake', cat: 'sides', desc: 'Thick-blended, salted caramel swirl, whipped top.', badge: 'New' },
  { id: 'donut', name: 'Ember Glaze Donut', price: 70, art: 'donut', cat: 'sweet', desc: 'Fried to order, warm chilli-cherry glaze, rainbow sprinkle.' },
  { id: 'cookie', name: 'Molten Choc Cookie', price: 85, art: 'cookie', cat: 'sweet', desc: 'Double chocolate, gooey center, served warm.', badge: 'Bestseller' }
];

const qtyDraft = {};
const cart = {};
const favourites = new Set();
let activeTab = 'all';

MENU.forEach((m) => { qtyDraft[m.id] = 1; });

const rupee = (n) => `\u20B9${n.toLocaleString('en-IN')}`;

const productGrid = document.getElementById('productGrid');

function productCardHTML(item) {
  const inCart = Boolean(cart[item.id]);
  const isFav = favourites.has(item.id);
  return `
    <div class="card product-card" id="pcard-${item.id}">
      <div class="food-art" data-food-art="${item.art}">
        <div class="grain"></div>
        <span class="price-tag tag-corner">${rupee(item.price)}</span>
        ${item.badge ? `<span class="sticker-badge sticker-${item.badge.toLowerCase().replace(/\s+/g, '-')}">${item.badge}</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}" aria-label="Toggle favourite">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.35-9.5-8.5C.8 8 2.5 4.5 6 4.5c2 0 3.5 1 6 3.5 2.5-2.5 4-3.5 6-3.5 3.5 0 5.2 3.5 3.5 7C19 15.65 12 20 12 20z"/></svg>
        </button>
      </div>
      <div class="product-body">
        <div class="info-top">
          <h3>${item.name}</h3>
        </div>
        <p class="desc">${item.desc}</p>
        <div class="product-actions">
          <div class="qty-stepper">
            <button type="button" class="qty-dec" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
            <input type="text" inputmode="numeric" class="qty-input" data-id="${item.id}" value="${qtyDraft[item.id]}" readonly>
            <button type="button" class="qty-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="add-cart-btn ${inCart ? 'in-cart' : ''}" data-id="${item.id}">
            ${inCart ? `In Cart &middot; ${cart[item.id]}` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>`;
}

function renderGrid() {
  let items = activeTab === 'favourites' ? MENU.filter((m) => favourites.has(m.id)) : MENU;
  if (activeTab !== 'all' && activeTab !== 'favourites') items = items.filter((m) => m.cat === activeTab);

  if (items.length === 0) {
    const msg = activeTab === 'favourites'
      ? 'No favourites yet &mdash; tap the heart on a dish to save it here.'
      : 'No dishes in this category yet.';
    productGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--smoke-dark);padding:30px 0;">${msg}</p>`;
  } else {
    productGrid.innerHTML = items.map(productCardHTML).join('');
  }
  paintFoodArt(productGrid);
}

function updateTabCounts() {
  document.getElementById('countAll').textContent = MENU.length;
  document.getElementById('countFav').textContent = favourites.size;
}

renderGrid();
updateTabCounts();

['tabAll', 'tabFav', 'tabMains', 'tabSides', 'tabSweet'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => setTab(el.dataset.tab));
});

function setTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.shop-tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === tab));
  renderGrid();
}

productGrid.addEventListener('click', (e) => {
  const dec = e.target.closest('.qty-dec');
  const inc = e.target.closest('.qty-inc');
  const fav = e.target.closest('.fav-btn');
  const addBtn = e.target.closest('.add-cart-btn');

  if (dec || inc) {
    const id = (dec || inc).dataset.id;
    qtyDraft[id] = Math.max(1, Math.min(20, qtyDraft[id] + (inc ? 1 : -1)));
    document.querySelector(`.qty-input[data-id="${id}"]`).value = qtyDraft[id];
    return;
  }

  if (fav) {
    const id = fav.dataset.id;
    favourites.has(id) ? favourites.delete(id) : favourites.add(id);
    updateTabCounts();
    if (activeTab === 'favourites') { renderGrid(); } else { fav.classList.toggle('active'); }
    return;
  }

  if (addBtn) {
    const id = addBtn.dataset.id;
    cart[id] = (cart[id] || 0) + qtyDraft[id];
    renderGrid();
    renderCart();
    openCart();
  }
});

// ---------- cart drawer (styled as a running receipt) ----------
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer = document.getElementById('cartDrawer');
const cartDrawerBody = document.getElementById('cartDrawerBody');
const cartBadge = document.getElementById('cartBadge');
const drawerGrandTotal = document.getElementById('drawerGrandTotal');
const itemCountPreview = document.getElementById('itemCountPreview');
const grandTotalPreview = document.getElementById('grandTotalPreview');

function getCartItems() {
  return Object.keys(cart)
    .filter((id) => cart[id] > 0)
    .map((id) => {
      const item = MENU.find((m) => m.id === id);
      return { ...item, qty: cart[id], subtotal: item.price * cart[id] };
    });
}

function cartLineHTML(item) {
  return `
    <div class="cart-line" data-id="${item.id}">
      <div class="cl-name">${item.name} <span class="cl-price">&times; ${rupee(item.price)}</span></div>
      <div class="cl-qty">
        <button type="button" class="cl-dec" data-id="${item.id}" aria-label="Decrease">&minus;</button>
        <span>${item.qty}</span>
        <button type="button" class="cl-inc" data-id="${item.id}" aria-label="Increase">+</button>
      </div>
      <div class="cl-subtotal">${rupee(item.subtotal)}</div>
    </div>`;
}

function renderCart() {
  const items = getCartItems();
  const totalCount = items.reduce((s, i) => s + i.qty, 0);
  const grandTotal = items.reduce((s, i) => s + i.subtotal, 0);

  if (items.length === 0) {
    cartDrawerBody.innerHTML = `
      <div class="cart-empty-state">
        <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#8A7A6C" stroke-width="1.5"><path d="M3 4h2l2.4 12.4a2 2 0 002 1.6h8.2a2 2 0 002-1.6L21 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
        <p>Your ticket is empty. Add a dish to start the order.</p>
      </div>`;
  } else {
    cartDrawerBody.innerHTML = items.map(cartLineHTML).join('');
  }

  cartBadge.style.display = totalCount > 0 ? 'flex' : 'none';
  cartBadge.textContent = totalCount;
  drawerGrandTotal.textContent = rupee(grandTotal);
  itemCountPreview.textContent = totalCount;
  grandTotalPreview.textContent = rupee(grandTotal);
}

cartDrawerBody.addEventListener('click', (e) => {
  const dec = e.target.closest('.cl-dec');
  const inc = e.target.closest('.cl-inc');
  if (!dec && !inc) return;
  const id = (dec || inc).dataset.id;
  cart[id] = Math.max(0, cart[id] + (inc ? 1 : -1));
  if (cart[id] === 0) delete cart[id];
  renderGrid();
  renderCart();
});

function openCart() { cartOverlay.classList.add('show'); cartDrawer.classList.add('show'); }
function closeCart() { cartOverlay.classList.remove('show'); cartDrawer.classList.remove('show'); }

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', closeCart);

renderCart();

// ---------- customer form validation ----------
const form = document.getElementById('customerForm');
const nameInput = document.getElementById('custName');
const mobileInput = document.getElementById('custMobile');
const addressInput = document.getElementById('custAddress');
const formMsg = document.getElementById('formMsg');

mobileInput.addEventListener('input', () => {
  mobileInput.value = mobileInput.value.replace(/\D/g, '').slice(0, 10);
});

function setFieldError(fieldId, errId, message) {
  const field = document.getElementById(fieldId);
  const err = document.getElementById(errId);
  field.classList.toggle('invalid', Boolean(message));
  err.textContent = message || '';
}

function validateForm() {
  let valid = true;

  const name = nameInput.value.trim();
  if (name.length < 2 || !/^[a-zA-Z\s.]+$/.test(name)) {
    setFieldError('fieldName', 'errName', 'Enter a valid name (letters only, 2+ characters).');
    valid = false;
  } else {
    setFieldError('fieldName', 'errName', '');
  }

  const mobile = mobileInput.value.trim();
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    setFieldError('fieldMobile', 'errMobile', 'Enter a valid 10-digit mobile number.');
    valid = false;
  } else {
    setFieldError('fieldMobile', 'errMobile', '');
  }

  const address = addressInput.value.trim();
  if (address.length < 8) {
    setFieldError('fieldAddress', 'errAddress', 'Enter a complete delivery address.');
    valid = false;
  } else {
    setFieldError('fieldAddress', 'errAddress', '');
  }

  return valid;
}

// ---------- order confirmation ----------
const confirmOverlay = document.getElementById('confirmOverlay');
const confOrderNo = document.getElementById('confOrderNo');
const confCustName = document.getElementById('confCustName');
const confCustMobile = document.getElementById('confCustMobile');
const confCustAddress = document.getElementById('confCustAddress');
const confirmLines = document.getElementById('confirmLines');
const confGrandTotal = document.getElementById('confGrandTotal');
const confirmCloseBtn = document.getElementById('confirmCloseBtn');

function showConfirmation(items, grandTotal, customer) {
  confOrderNo.textContent = `#TT-${String(Math.floor(1000 + Math.random() * 9000))}`;
  confCustName.textContent = customer.name;
  confCustMobile.textContent = customer.mobile;
  confCustAddress.textContent = customer.address;
  confGrandTotal.textContent = rupee(grandTotal);
  confirmLines.innerHTML = items.map((i) => `
    <div class="confirm-line"><span>${i.name} &times;${i.qty}</span><span>${rupee(i.subtotal)}</span></div>
  `).join('');
  confirmOverlay.classList.add('show');
}

confirmCloseBtn.addEventListener('click', () => {
  confirmOverlay.classList.remove('show');
  Object.keys(cart).forEach((id) => delete cart[id]);
  renderGrid();
  renderCart();
  form.reset();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- submit ----------
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const items = getCartItems();
  const formValid = validateForm();

  if (items.length === 0) {
    formMsg.textContent = 'Add at least one item to your cart before placing your order.';
    return;
  }
  if (!formValid) {
    formMsg.textContent = 'Please fix the highlighted fields above.';
    return;
  }
  formMsg.textContent = '';

  const grandTotal = items.reduce((sum, i) => sum + i.subtotal, 0);
  const customer = {
    name: nameInput.value.trim(),
    mobile: mobileInput.value.trim(),
    address: addressInput.value.trim()
  };

  showConfirmation(items, grandTotal, customer);
});
