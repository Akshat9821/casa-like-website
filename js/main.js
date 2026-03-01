/* ============================================================
   LeatherLux – main.js  (Homepage interactions + shared UI)
   ============================================================ */

/* ── Utility ──────────────────────────────────────── */
const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const formatPrice = n => '₹' + n.toLocaleString('en-IN');

/* ── Header scroll behaviour ──────────────────────── */
const header = qs('.site-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
}, { passive: true });

/* ── Mobile menu ──────────────────────────────────── */
const mobileMenu = $('mobile-menu');
const overlay = $('overlay');

$('mobile-menu-btn')?.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

$('mobile-close-btn')?.addEventListener('click', closeMobileMenu);
overlay?.addEventListener('click', () => {
    closeMobileMenu();
    closeCart();
});

/* ── Search panel ─────────────────────────────────── */
const searchPanel = $('search-panel');
$('search-btn')?.addEventListener('click', () => {
    searchPanel.classList.add('open');
    setTimeout(() => $('search-input')?.focus(), 200);
});
$('search-close')?.addEventListener('click', () => searchPanel.classList.remove('open'));

$('search-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        const q = e.target.value.trim();
        if (q) window.location.href = `collections.html?search=${encodeURIComponent(q)}`;
    }
    if (e.key === 'Escape') searchPanel.classList.remove('open');
});

/* ── Cart Drawer ──────────────────────────────────── */
const cartDrawer = $('cart-drawer');

function openCart() {
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCartDrawer();
}
function closeCart() {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

$('cart-btn')?.addEventListener('click', openCart);
$('cart-close')?.addEventListener('click', closeCart);

function renderCartDrawer() {
    const cartItems = $('cart-items');
    const cartFooter = $('cart-footer');
    const cart = Store.cart;

    if (!cart.length) {
        cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
        <a href="collections.html" class="btn btn-primary">Continue Shopping</a>
      </div>`;
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
    <div class="cart-product-item">
      <div class="cart-product-img">
        <img src="${item.image}" alt="${item.name}" />
      </div>
      <div class="cart-product-details">
        <h4>${item.name}</h4>
        <p>${item.size} | ×${item.qty}</p>
        <button class="cart-remove-btn" onclick="Store.removeFromCart('${item.key}');renderCartDrawer();">Remove</button>
      </div>
      <span class="cart-product-price">${formatPrice(item.price * item.qty)}</span>
    </div>
  `).join('');

    if (cartFooter) {
        cartFooter.style.display = 'block';
        $('cart-subtotal').textContent = formatPrice(Store.cartTotal());
    }
}

/* ── Update cart & wishlist badges everywhere ─────── */
function updateBadges() {
    const cc = Store.cartCount();
    const wc = Store.wishlistCount();
    document.querySelectorAll('#cart-count').forEach(el => { el.textContent = cc; el.style.display = cc ? 'flex' : 'none'; });
    document.querySelectorAll('#wishlist-count').forEach(el => { el.textContent = wc; el.style.display = wc ? 'flex' : 'none'; });
    const ci = $('cart-item-count');
    if (ci) ci.textContent = cc;
}

document.addEventListener('cartUpdated', () => { updateBadges(); renderCartDrawer(); });
document.addEventListener('wishlistUpdated', updateBadges);

/* ── Toast Notification ───────────────────────────── */
function showToast(message, type = 'success') {
    let toast = qs('.ll-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'll-toast';
        toast.style.cssText = `
      position:fixed; bottom:2rem; left:50%; transform:translateX(-50%) translateY(100px);
      background:var(--brown-dark); color:var(--cream);
      padding:0.9rem 2rem; border-radius:8px; font-size:0.88rem; font-weight:500;
      z-index:9999; transition:transform 0.35s cubic-bezier(0.25,0.8,0.25,1);
      box-shadow:0 8px 32px rgba(0,0,0,0.25); white-space:nowrap;
    `;
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    if (type === 'error') toast.style.background = '#c62828';
    else toast.style.background = 'var(--brown-dark)';
    setTimeout(() => toast.style.transform = 'translateX(-50%) translateY(0)', 10);
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.style.transform = 'translateX(-50%) translateY(100px)', 3000);
}
window.showToast = showToast;

/* ── Add-to-cart global helper (used by product cards) */
function addToCartFromCard(productId, event) {
    if (event) event.stopPropagation();
    const added = Store.addToCart(productId);
    if (added) {
        showToast('✓  Added to cart!');
        openCart();
    }
}
window.addToCartFromCard = addToCartFromCard;

/* ── Toggle wishlist from card ───────────────────── */
function toggleWishlistCard(productId, btn, event) {
    if (event) event.stopPropagation();
    const now = Store.toggleWishlist(productId);
    if (btn) btn.classList.toggle('wishlisted', now);
    showToast(now ? '♡  Added to wishlist' : 'Removed from wishlist');
}
window.toggleWishlistCard = toggleWishlistCard;

/* ── Product Card Builder ─────────────────────────── */
function buildProductCard(product, linkPrefix = '') {
    const wishClass = Store.isWishlisted(product.id) ? 'wishlisted' : '';
    const badgeHtml = product.badge
        ? `<span class="product-badge ${product.badge === 'Sale' ? 'sale' : ''}">${product.badge}</span>` : '';
    const discount = product.mrp > product.price
        ? Math.round((1 - product.price / product.mrp) * 100) : 0;

    return `
    <div class="product-card reveal" onclick="window.location='${linkPrefix}product.html?id=${product.id}'">
      <div class="product-img-wrap">
        ${badgeHtml}
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
        <div class="product-actions">
          <button class="product-action-btn ${wishClass}"
            onclick="toggleWishlistCard('${product.id}',this,event)"
            title="Add to Wishlist" aria-label="Wishlist">
            <i class="${Store.isWishlisted(product.id) ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <button class="product-action-btn"
            onclick="addToCartFromCard('${product.id}',event)"
            title="Quick Add to Cart" aria-label="Add to cart">
            <i class="fas fa-shopping-bag"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-collection">${product.collection}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.mrp > product.price ? `<span class="price-original">${formatPrice(product.mrp)}</span>` : ''}
          ${discount > 0 ? `<span style="font-size:0.75rem;font-weight:700;color:#2e7d32;">${discount}% off</span>` : ''}
        </div>
        <button class="product-add-btn" onclick="addToCartFromCard('${product.id}',event)">
          Add to Cart
        </button>
      </div>
    </div>`;
}
window.buildProductCard = buildProductCard;

/* ── Render Featured Products (homepage) ─────────── */
function renderFeaturedProducts() {
    const grid = $('featured-products-grid');
    if (!grid) return;
    const featured = PRODUCTS.slice(0, 4);
    grid.innerHTML = featured.map(p => buildProductCard(p)).join('');
    initReveal();
}

/* ── Newsletter form ──────────────────────────────── */
window.handleNewsletter = function (e) {
    e.preventDefault();
    const email = $('newsletter-email');
    if (!email?.value) return;
    $('newsletter-form').style.display = 'none';
    $('newsletter-success').style.display = 'block';
    email.value = '';
};

/* ── Scroll Reveal (IntersectionObserver) ─────────── */
function initReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
window.initReveal = initReveal;

/* ── On DOM Ready ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    renderFeaturedProducts();
    initReveal();

    // Add reveal class to section headers, category cards, colour cards, etc.
    document.querySelectorAll('.cat-card, .colour-card, .benefit-card, .collection-card, .trust-item')
        .forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 4) * 0.08}s`;
        });
    initReveal();
});
