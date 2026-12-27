/* ==========================================================================
   FlipMart Interactive E-Commerce Engine
   Pure Vanilla JS • Persistent LocalStorage State • Native <dialog> Modals
   ========================================================================== */

(() => {
  'use strict';

  const CATEGORIES = window.FLIPMART_CATEGORIES || [];
  const COUPONS = window.FLIPMART_COUPONS || {};
  const PRODUCTS = window.FLIPMART_PRODUCTS || [];

  const STORAGE_KEYS = {
    cart: 'flipmart_cart_v1',
    wishlist: 'flipmart_wishlist_v1',
    orders: 'flipmart_orders_v1',
    user: 'flipmart_user_v1',
    coupon: 'flipmart_coupon_v1',
    reviews: 'flipmart_reviews_v1'
  };

  /* ---------- State ---------- */
  const state = {
    category: 'all',
    searchQuery: '',
    searchCategory: 'all',
    maxPrice: 150000,
    minRating: 0,
    minDiscount: 0,
    assuredOnly: false,
    brands: new Set(),
    sort: 'featured',
    slideIndex: 0,
    slideTimer: null,
    cart: loadJSON(STORAGE_KEYS.cart, []),
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
    orders: loadJSON(STORAGE_KEYS.orders, []),
    user: loadJSON(STORAGE_KEYS.user, null),
    appliedCoupon: loadJSON(STORAGE_KEYS.coupon, null),
    userReviews: loadJSON(STORAGE_KEYS.reviews, {}),
    modalProductId: null,
    selectedVariants: {}
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore storage quota issues */
    }
  }

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function discountPct(p) {
    if (!p.mrp || p.mrp <= p.price) return 0;
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getProductReviews(product) {
    const custom = state.userReviews[product.id] || [];
    return [...custom, ...(product.reviews || [])];
  }

  /* ---------- Toast ---------- */
  function showToast(message, type = 'default', icon = '✨') {
    const wrap = $('#toastContainer');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = `toast ${type === 'success' ? 'toast-success' : type === 'pink' ? 'toast-pink' : ''}`;
    el.innerHTML = `<span>${icon}</span><span>${escapeHTML(message)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function copyCoupon(code) {
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Coupon ${code} copied! Apply it in your cart.`, 'success', '🎟️');
  }

  /* ---------- Category Strip & Filter Chips ---------- */
  function renderCategoryUI() {
    const strip = $('#categoryStrip');
    const chipBar = $('#filterChipBar');

    if (strip) {
      strip.innerHTML = CATEGORIES.map((c) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.category === c.id}"
          class="cat-item ${state.category === c.id ? 'is-active' : ''}"
          data-cat="${c.id}"
          style="--cat-bg: ${c.bg};"
        >
          <span class="cat-icon-bubble" style="background: ${c.color};">${c.icon}</span>
          <span class="cat-label">${escapeHTML(c.name)}</span>
        </button>
      `).join('');
    }

    if (chipBar) {
      chipBar.innerHTML = CATEGORIES.map((c) => `
        <button
          type="button"
          class="filter-chip ${state.category === c.id ? 'is-active' : ''}"
          data-cat="${c.id}"
        >
          <span>${c.icon}</span>
          <span>${escapeHTML(c.name)}</span>
        </button>
      `).join('');
    }
  }

  function setCategory(catId, scroll = false) {
    state.category = catId || 'all';
    renderCategoryUI();
    renderCatalog();
    if (scroll) {
      const target = $('#catalogSection');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------- Brand Checkboxes ---------- */
  function renderBrandFilters() {
    const box = $('#brandFilterList');
    if (!box) return;
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
    box.innerHTML = brands.map((b) => `
      <label class="check-item">
        <input type="checkbox" value="${escapeHTML(b)}" ${state.brands.has(b) ? 'checked' : ''} data-brand-check />
        <span>${escapeHTML(b)}</span>
      </label>
    `).join('');
  }

  /* ---------- Hero Carousel ---------- */
  function goToSlide(index) {
    const slides = $$('.hero-slide');
    const dots = $$('.hero-dot');
    if (!slides.length) return;
    state.slideIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === state.slideIndex));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === state.slideIndex));
  }

  function startCarousel() {
    stopCarousel();
    state.slideTimer = setInterval(() => goToSlide(state.slideIndex + 1), 5200);
  }

  function stopCarousel() {
    if (state.slideTimer) {
      clearInterval(state.slideTimer);
      state.slideTimer = null;
    }
  }

  function initCarousel() {
    const carousel = $('#heroCarousel');
    if (!carousel) return;
    $('#heroPrev')?.addEventListener('click', () => { goToSlide(state.slideIndex - 1); startCarousel(); });
    $('#heroNext')?.addEventListener('click', () => { goToSlide(state.slideIndex + 1); startCarousel(); });
    $$('.hero-dot').forEach((d) => {
      d.addEventListener('click', () => { goToSlide(Number(d.dataset.goto)); startCarousel(); });
    });
    carousel.addEventListener('mouseenter', stopCarousel);
    carousel.addEventListener('mouseleave', startCarousel);

    // Touch swipe support
    let startX = 0;
    carousel.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) {
        goToSlide(dx < 0 ? state.slideIndex + 1 : state.slideIndex - 1);
        startCarousel();
      }
    }, { passive: true });

    startCarousel();
  }

  /* ---------- Flash Sale Countdown Timer ---------- */
  function initFlashCountdown() {
    const targetKey = 'flipmart_flash_end_v1';
    let end = Number(localStorage.getItem(targetKey));
    if (!end || end < Date.now() + 60000) {
      end = Date.now() + (7 * 3600 + 42 * 60 + 19) * 1000;
      localStorage.setItem(targetKey, String(end));
    }

    const hEl = $('#cdHours');
    const mEl = $('#cdMins');
    const sEl = $('#cdSecs');

    function tick() {
      let diff = Math.max(0, Math.floor((end - Date.now()) / 1000));
      if (diff === 0) {
        end = Date.now() + 8 * 3600 * 1000;
        localStorage.setItem(targetKey, String(end));
        diff = 8 * 3600;
      }
      const h = Math.floor(diff / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      if (hEl) hEl.textContent = String(h).padStart(2, '0');
      if (mEl) mEl.textContent = String(m).padStart(2, '0');
      if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Render Flash Deals ---------- */
  function renderFlashDeals() {
    const grid = $('#flashGrid');
    if (!grid) return;
    const items = PRODUCTS.filter((p) => p.flash);
    grid.innerHTML = items.map((p) => {
      const off = discountPct(p);
      const claimed = p.flashClaimed || 74;
      return `
        <article class="flash-card" data-open-product="${p.id}" tabindex="0" role="button" aria-label="View ${escapeHTML(p.shortTitle)}">
          <div class="flash-img-wrap">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy" />
            <span class="flash-disc-badge">${off}% OFF</span>
          </div>
          <div class="flash-body">
            <div class="flash-title">${escapeHTML(p.shortTitle)}</div>
            <div class="flash-price-row">
              <span class="flash-price">${formatINR(p.price)}</span>
              <span class="flash-mrp">${formatINR(p.mrp)}</span>
            </div>
            <div class="claim-meter">
              <div class="claim-track">
                <div class="claim-fill" style="width: ${claimed}%"></div>
              </div>
              <div class="claim-meta">
                <span>${claimed}% claimed</span>
                <span>Only ${p.stock} left</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ---------- Filtering & Sorting ---------- */
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (q) {
        const hay = `${p.title} ${p.shortTitle} ${p.brand} ${p.category} ${(p.highlights || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (p.price > state.maxPrice) return false;
      if (p.rating < state.minRating) return false;
      if (discountPct(p) < state.minDiscount) return false;
      if (state.assuredOnly && !p.assured) return false;
      if (state.brands.size > 0 && !state.brands.has(p.brand)) return false;
      return true;
    });

    switch (state.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case 'discount-desc':
        list.sort((a, b) => discountPct(b) - discountPct(a));
        break;
      default:
        list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }
    return list;
  }

  function renderActiveFilters() {
    const wrap = $('#activeFilters');
    if (!wrap) return;
    const tags = [];
    if (state.category !== 'all') {
      const cat = CATEGORIES.find((c) => c.id === state.category);
      tags.push({ label: `Category: ${cat ? cat.name : state.category}`, clear: 'category' });
    }
    if (state.searchQuery.trim()) {
      tags.push({ label: `Search: "${state.searchQuery.trim()}"`, clear: 'search' });
    }
    if (state.maxPrice < 150000) {
      tags.push({ label: `Under ${formatINR(state.maxPrice)}`, clear: 'price' });
    }
    if (state.minRating > 0) {
      tags.push({ label: `${state.minRating}★ & above`, clear: 'rating' });
    }
    if (state.minDiscount > 0) {
      tags.push({ label: `${state.minDiscount}%+ off`, clear: 'discount' });
    }
    if (state.assuredOnly) {
      tags.push({ label: 'Assured Only', clear: 'assured' });
    }
    state.brands.forEach((b) => tags.push({ label: b, clear: `brand:${b}` }));

    wrap.innerHTML = tags.map((t) => `
      <span class="af-tag">${escapeHTML(t.label)} <button type="button" data-clear-tag="${escapeHTML(t.clear)}" aria-label="Remove filter">✕</button></span>
    `).join('');
  }

  function renderCatalog() {
    const grid = $('#productsGrid');
    const empty = $('#emptyState');
    const titleEl = $('#catalogTitle');
    const subEl = $('#catalogSubtitle');
    if (!grid) return;

    const list = getFilteredProducts();
    const cat = CATEGORIES.find((c) => c.id === state.category);

    if (titleEl) {
      titleEl.textContent = state.searchQuery.trim()
        ? `Results for "${state.searchQuery.trim()}"`
        : state.category === 'all'
          ? 'Explore All Products'
          : `${cat ? cat.icon + ' ' : ''}${cat ? cat.name : state.category}`;
    }
    if (subEl) {
      subEl.textContent = `Showing ${list.length} top-rated ${list.length === 1 ? 'item' : 'items'} with festive offers`;
    }

    renderActiveFilters();

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;
    grid.innerHTML = list.map((p) => {
      const off = discountPct(p);
      const wished = state.wishlist.includes(p.id);
      const colors = p.variants?.Color || [];
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="pc-media" data-open-product="${p.id}">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy" />
            <span class="pc-badge tag-${p.tagColor || 'blue'}">${escapeHTML(p.tag || `${off}% OFF`)}</span>
            <button
              type="button"
              class="pc-wish-btn ${wished ? 'is-wished' : ''}"
              data-toggle-wish="${p.id}"
              aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>
            <button type="button" class="pc-quick-overlay" data-open-product="${p.id}">Quick View &amp; Specs</button>
          </div>
          <div class="pc-body">
            <div class="pc-meta-top">
              <span class="pc-brand">${escapeHTML(p.brand)}</span>
              ${p.assured ? '<span class="pc-assured">✓ Assured</span>' : ''}
            </div>
            <h3 class="pc-title" data-open-product="${p.id}">${escapeHTML(p.title)}</h3>
            <div class="pc-rating-row">
              <span class="rating-pill">${p.rating.toFixed(1)} ★</span>
              <span class="review-count">(${p.reviewsCount.toLocaleString('en-IN')})</span>
            </div>
            ${colors.length ? `
              <div class="pc-swatches" aria-label="Available colors">
                ${colors.map((c) => `<span class="pc-swatch" title="${escapeHTML(c.name)}" style="background:${c.swatch}"></span>`).join('')}
              </div>
            ` : ''}
            <div class="pc-price-block">
              <span class="pc-price">${formatINR(p.price)}</span>
              <span class="pc-mrp">${formatINR(p.mrp)}</span>
              ${off > 0 ? `<span class="pc-off">${off}% off</span>` : ''}
            </div>
            <div class="pc-delivery">⚡ ${escapeHTML(p.delivery)}</div>
            <div class="pc-actions">
              <button type="button" class="btn-add-cart" data-add-cart="${p.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                Add to Cart
              </button>
              <button type="button" class="btn-buy-icon" data-buy-now="${p.id}" title="Buy Now">Buy</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function resetAllFilters() {
    state.category = 'all';
    state.searchQuery = '';
    state.maxPrice = 150000;
    state.minRating = 0;
    state.minDiscount = 0;
    state.assuredOnly = false;
    state.brands.clear();
    state.sort = 'featured';

    if ($('#searchInput')) $('#searchInput').value = '';
    if ($('#searchCatSelect')) $('#searchCatSelect').value = 'all';
    if ($('#priceRange')) $('#priceRange').value = '150000';
    if ($('#priceReadout')) $('#priceReadout').textContent = formatINR(150000);
    if ($('#filterAssured')) $('#filterAssured').checked = false;
    if ($('#sortSelect')) $('#sortSelect').value = 'featured';
    $$('input[name="minRating"]').forEach((r) => { r.checked = r.value === '0'; });
    $$('input[name="minDiscount"]').forEach((r) => { r.checked = r.value === '0'; });

    renderBrandFilters();
    renderCategoryUI();
    renderCatalog();
  }

  /* ---------- Search Autocomplete ---------- */
  function renderSearchDropdown() {
    const dd = $('#searchDropdown');
    const input = $('#searchInput');
    if (!dd || !input) return;

    const q = input.value.trim().toLowerCase();
    const cat = $('#searchCatSelect')?.value || 'all';

    if (!q) {
      const trending = ['5G Smartphone', 'Sneakers', 'Headphones', 'Air Fryer', 'Espresso', 'Vitamin C', 'Controller'];
      dd.innerHTML = `
        <div class="sd-heading">Trending Searches</div>
        <div class="sd-trend-row">
          ${trending.map((t) => `<button type="button" class="sd-trend-chip" data-trend="${escapeHTML(t)}">🔥 ${escapeHTML(t)}</button>`).join('')}
        </div>
      `;
      dd.hidden = false;
      return;
    }

    const matches = PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      return `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q);
    }).slice(0, 6);

    if (!matches.length) {
      dd.innerHTML = `<div class="sd-heading">No instant matches for "${escapeHTML(q)}"</div>`;
      dd.hidden = false;
      return;
    }

    dd.innerHTML = `
      <div class="sd-heading">Matching Products (${matches.length})</div>
      ${matches.map((p) => `
        <button type="button" class="sd-item" data-open-product="${p.id}">
          <img class="sd-thumb" src="${escapeHTML(p.image)}" alt="" />
          <div class="sd-meta">
            <div class="sd-title">${escapeHTML(p.title)}</div>
            <div class="sd-sub">${escapeHTML(p.brand)} • ${p.rating.toFixed(1)} ★</div>
          </div>
          <span class="sd-price">${formatINR(p.price)}</span>
        </button>
      `).join('')}
    `;
    dd.hidden = false;
  }

  /* ---------- Badges ---------- */
  function updateHeaderBadges() {
    const cartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const wishQty = state.wishlist.length;
    const ordQty = state.orders.length;

    const cc = $('#cartCount');
    const mcc = $('#mobCartCount');
    const wc = $('#wishlistCount');
    const oc = $('#ordersCount');

    if (cc) cc.textContent = String(cartQty);
    if (mcc) mcc.textContent = String(cartQty);
    if (wc) { wc.textContent = String(wishQty); wc.hidden = wishQty === 0; }
    if (oc) { oc.textContent = String(ordQty); oc.hidden = ordQty === 0; }

    const loginLabel = $('#loginBtnLabel');
    if (loginLabel) {
      loginLabel.textContent = state.user ? state.user.name.split(' ')[0] : 'Login';
    }
  }

  /* ---------- Cart Logic ---------- */
  function getDefaultVariant(product) {
    const parts = [];
    if (product.variants) {
      for (const [k, vals] of Object.entries(product.variants)) {
        if (!vals.length) continue;
        const first = vals[0];
        parts.push(`${k}: ${typeof first === 'string' ? first : first.name}`);
      }
    }
    return parts.join(' • ');
  }

  function addToCart(productId, variantText = null, triggerBtn = null) {
    const product = getProduct(productId);
    if (!product) return;
    const variant = variantText || getDefaultVariant(product);
    const key = `${productId}__${variant}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ key, id: productId, variant, qty: 1 });
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    showToast(`Added ${product.shortTitle} to cart`, 'success', '🛒');

    if (triggerBtn) {
      const orig = triggerBtn.innerHTML;
      triggerBtn.classList.add('is-added');
      triggerBtn.textContent = '✓ Added!';
      setTimeout(() => {
        triggerBtn.classList.remove('is-added');
        triggerBtn.innerHTML = orig;
      }, 1100);
    }
  }

  function computeCartTotals() {
    let totalMrp = 0;
    let subtotal = 0;
    state.cart.forEach((item) => {
      const p = getProduct(item.id);
      if (!p) return;
      totalMrp += (p.mrp || p.price) * item.qty;
      subtotal += p.price * item.qty;
    });
    const productDiscount = Math.max(0, totalMrp - subtotal);
    let deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;
    let couponDiscount = 0;
    let activeCoupon = state.appliedCoupon ? COUPONS[state.appliedCoupon] : null;

    if (activeCoupon) {
      if (subtotal < activeCoupon.minOrder) {
        activeCoupon = null;
      } else if (activeCoupon.type === 'percent') {
        couponDiscount = Math.min(activeCoupon.maxDiscount, Math.round((subtotal * activeCoupon.value) / 100));
      } else if (activeCoupon.type === 'flat') {
        couponDiscount = Math.min(subtotal, activeCoupon.value);
      } else if (activeCoupon.type === 'shipping') {
        deliveryFee = 0;
        couponDiscount = 0;
      }
    }

    const platformFee = subtotal > 0 ? 7 : 0;
    const total = Math.max(0, subtotal - couponDiscount + deliveryFee + platformFee);
    const totalSavings = productDiscount + couponDiscount + (subtotal >= 499 ? 49 : 0);

    return { totalMrp, subtotal, productDiscount, couponDiscount, deliveryFee, platformFee, total, totalSavings, activeCoupon };
  }

  function renderCartDrawer() {
    const body = $('#cartBody');
    const foot = $('#cartFooter');
    const countPill = $('#cartDrawerCount');
    if (!body || !foot) return;

    const totalItems = state.cart.reduce((s, c) => s + c.qty, 0);
    if (countPill) countPill.textContent = String(totalItems);

    if (!state.cart.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">🛍️</div>
          <h3>Your cart is empty!</h3>
          <p>Explore our Big Vibe Fest deals and add your favorites to start saving big.</p>
          <button type="button" class="btn-primary-gradient" data-close-dialog="cartDrawer">Start Shopping</button>
        </div>
      `;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = state.cart.map((item) => {
      const p = getProduct(item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" />
          <div class="cart-item-info">
            <h4 class="cart-item-title">${escapeHTML(p.title)}</h4>
            ${item.variant ? `<div class="cart-item-variant">${escapeHTML(item.variant)}</div>` : ''}
            <div class="cart-item-price-row">
              <span class="cart-item-price">${formatINR(p.price * item.qty)}</span>
              <span class="cart-item-mrp">${formatINR(p.mrp * item.qty)}</span>
            </div>
            <div class="cart-item-actions">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-cart-dec="${escapeHTML(item.key)}" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${escapeHTML(item.key)}" aria-label="Increase quantity">+</button>
              </div>
              <div>
                <button type="button" class="link-btn link-btn-blue" data-cart-save="${escapeHTML(item.key)}">Save</button>
                <button type="button" class="link-btn" data-cart-remove="${escapeHTML(item.key)}">Remove</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const t = computeCartTotals();
    foot.innerHTML = `
      <form class="coupon-box" id="couponForm">
        <input type="text" id="couponInput" placeholder="Coupon (e.g. FESTIVE10)" value="${escapeHTML(state.appliedCoupon || '')}" />
        <button type="submit" class="coupon-apply-btn">Apply</button>
      </form>
      <div class="coupon-hints">
        ${Object.keys(COUPONS).map((c) => `<button type="button" class="coupon-chip" data-apply-coupon="${c}">${c}</button>`).join('')}
      </div>
      ${t.activeCoupon ? `
        <div class="coupon-applied-tag">
          <span>🎉 <strong>${t.activeCoupon.code}</strong> applied</span>
          <button type="button" class="link-btn" id="removeCouponBtn">Remove</button>
        </div>
      ` : ''}
      <div class="summary-lines">
        <div class="sum-row"><span>Total MRP</span><span>${formatINR(t.totalMrp)}</span></div>
        <div class="sum-row is-green"><span>Festive Discount</span><span>−${formatINR(t.productDiscount)}</span></div>
        ${t.couponDiscount > 0 ? `<div class="sum-row is-green"><span>Coupon (${t.activeCoupon.code})</span><span>−${formatINR(t.couponDiscount)}</span></div>` : ''}
        <div class="sum-row"><span>Delivery Charges</span><span>${t.deliveryFee === 0 ? '<strong style="color:#15803d">FREE</strong>' : formatINR(t.deliveryFee)}</span></div>
        <div class="sum-row"><span>Platform Fee</span><span>${formatINR(t.platformFee)}</span></div>
        <div class="sum-row is-total"><span>Total Amount</span><span>${formatINR(t.total)}</span></div>
      </div>
      <div class="savings-banner">🎊 You are saving ${formatINR(t.totalSavings)} on this order!</div>
      <button type="button" class="btn-checkout" id="proceedCheckoutBtn">Proceed to Checkout →</button>
    `;

    $('#couponForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      applyCoupon($('#couponInput')?.value.trim().toUpperCase());
    });
    $('#removeCouponBtn')?.addEventListener('click', () => {
      state.appliedCoupon = null;
      saveJSON(STORAGE_KEYS.coupon, null);
      renderCartDrawer();
      showToast('Coupon removed');
    });
    $('#proceedCheckoutBtn')?.addEventListener('click', () => {
      closeDialog('cartDrawer');
      openCheckoutModal();
    });
  }

  function applyCoupon(code) {
    if (!code || !COUPONS[code]) {
      showToast('Invalid coupon. Try FESTIVE10, WELCOME15 or SUPER200.', 'pink', '⚠️');
      return;
    }
    const subtotal = state.cart.reduce((s, item) => {
      const p = getProduct(item.id);
      return s + (p ? p.price * item.qty : 0);
    }, 0);
    const c = COUPONS[code];
    if (subtotal < c.minOrder) {
      showToast(`${code} needs a minimum order of ${formatINR(c.minOrder)}.`, 'pink', 'ℹ️');
      return;
    }
    state.appliedCoupon = code;
    saveJSON(STORAGE_KEYS.coupon, code);
    renderCartDrawer();
    showToast(`Coupon ${code} applied! ${c.label}`, 'success', '🎉');
  }

  /* ---------- Wishlist ---------- */
  function toggleWishlist(productId) {
    const p = getProduct(productId);
    if (!p) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed ${p.shortTitle} from wishlist`, 'default', '💔');
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${p.shortTitle} to wishlist!`, 'pink', '❤️');
    }
    saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
    updateHeaderBadges();
    renderCatalog();
    if ($('#wishlistDrawer')?.open) renderWishlistDrawer();
  }

  function renderWishlistDrawer() {
    const body = $('#wishlistBody');
    const pill = $('#wishlistDrawerCount');
    if (!body) return;
    if (pill) pill.textContent = String(state.wishlist.length);

    if (!state.wishlist.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">💖</div>
          <h3>No saved favorites yet</h3>
          <p>Tap the heart icon on any product to save it here for quick shopping later.</p>
          <button type="button" class="btn-primary-gradient" data-close-dialog="wishlistDrawer">Discover Deals</button>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist.map((id) => {
      const p = getProduct(id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" />
          <div class="cart-item-info">
            <h4 class="cart-item-title">${escapeHTML(p.title)}</h4>
            <div class="cart-item-price-row">
              <span class="cart-item-price">${formatINR(p.price)}</span>
              <span class="cart-item-mrp">${formatINR(p.mrp)}</span>
            </div>
            <div class="cart-item-actions">
              <button type="button" class="btn-add-cart" style="padding:6px 12px;font-size:0.78rem;" data-wish-to-cart="${p.id}">Move to Cart</button>
              <button type="button" class="link-btn" data-toggle-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ---------- Orders Drawer ---------- */
  function renderOrdersDrawer() {
    const body = $('#ordersBody');
    const pill = $('#ordersDrawerCount');
    if (!body) return;
    if (pill) pill.textContent = String(state.orders.length);

    if (!state.orders.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">📦</div>
          <h3>No orders placed yet</h3>
          <p>Once you complete checkout, your orders and delivery estimates will show up right here.</p>
          <button type="button" class="btn-primary-gradient" data-close-dialog="ordersDrawer">Shop Now</button>
        </div>
      `;
      return;
    }

    body.innerHTML = state.orders.map((ord) => `
      <div class="order-card">
        <div class="order-card-head">
          <div><strong>${escapeHTML(ord.id)}</strong> · ${escapeHTML(ord.date)}</div>
          <span class="order-status-pill">${escapeHTML(ord.status)}</span>
        </div>
        <div class="order-mini-items">
          ${ord.items.map((it) => {
            const p = getProduct(it.id);
            return `
              <div class="order-mini-row">
                ${p ? `<img src="${escapeHTML(p.image)}" alt="" />` : ''}
                <span style="flex:1;font-weight:600;">${escapeHTML(it.title)} × ${it.qty}</span>
                <strong>${formatINR(it.price * it.qty)}</strong>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:#475569;padding-top:6px;border-top:1px dashed #e2e8f0;">
          <span>${escapeHTML(ord.payment)} · ${escapeHTML(ord.city)}</span>
          <strong style="color:#0f172a;">Paid: ${formatINR(ord.total)}</strong>
        </div>
      </div>
    `).join('');
  }

  /* ---------- Product Detail Modal ---------- */
  function openProductModal(productId) {
    const p = getProduct(productId);
    const modal = $('#productModal');
    const content = $('#productModalContent');
    if (!p || !modal || !content) return;

    state.modalProductId = p.id;
    state.selectedVariants = {};
    if (p.variants) {
      for (const [group, vals] of Object.entries(p.variants)) {
        if (vals.length) {
          state.selectedVariants[group] = typeof vals[0] === 'string' ? vals[0] : vals[0].name;
        }
      }
    }

    const off = discountPct(p);
    const reviews = getProductReviews(p);

    content.innerHTML = `
      <div class="pd-shell">
        <button type="button" class="dialog-close pd-close-float" data-close-dialog="productModal" aria-label="Close product details">✕</button>
        <div class="pd-grid">
          <div class="pd-img-panel">
            <div class="pd-img-frame">
              <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" />
              <span class="pc-badge tag-${p.tagColor || 'blue'}">${escapeHTML(p.tag || `${off}% OFF`)}</span>
            </div>
            <div class="pd-cta-pair">
              <button type="button" class="pd-btn-cart" id="pdAddCartBtn">🛒 Add to Cart</button>
              <button type="button" class="pd-btn-buy" id="pdBuyNowBtn">⚡ Buy Now</button>
            </div>
          </div>

          <div class="pd-info">
            <div class="pd-brand-line">
              <span class="pc-brand">${escapeHTML(p.brand)}</span>
              ${p.assured ? '<span class="pc-assured">✓ FlipMart Assured</span>' : ''}
            </div>
            <h2 class="pd-title" id="pdTitle">${escapeHTML(p.title)}</h2>
            <div class="pc-rating-row">
              <span class="rating-pill">${p.rating.toFixed(1)} ★</span>
              <span class="review-count">${p.reviewsCount.toLocaleString('en-IN')} Ratings &amp; ${reviews.length} Reviews</span>
            </div>

            <div class="pd-price-box">
              <span class="pd-price">${formatINR(p.price)}</span>
              <span class="pd-mrp">${formatINR(p.mrp)}</span>
              <span class="pd-discount">${off}% off</span>
            </div>

            <div class="pd-offers">
              <div>🏦 <strong>Bank Offer:</strong> 10% Instant Discount on HDFC, Axis &amp; ICICI Cards</div>
              <div>🎟️ <strong>Coupon:</strong> Use <strong>FESTIVE10</strong> or <strong>WELCOME15</strong> at checkout</div>
              <div>🔄 <strong>Easy Return:</strong> 7-Day Replacement Guarantee &amp; Brand Warranty</div>
            </div>

            ${p.variants ? Object.entries(p.variants).map(([group, vals]) => `
              <div class="pd-variant-group">
                <h4>Select ${escapeHTML(group)}</h4>
                <div class="variant-chips">
                  ${vals.map((v, idx) => {
                    const name = typeof v === 'string' ? v : v.name;
                    const swatch = typeof v === 'object' ? v.swatch : null;
                    return `
                      <button type="button" class="var-chip ${idx === 0 ? 'is-selected' : ''}" data-var-group="${escapeHTML(group)}" data-var-val="${escapeHTML(name)}">
                        ${swatch ? `<span class="var-dot" style="background:${swatch}"></span>` : ''}
                        ${escapeHTML(name)}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('') : ''}

            <div class="pincode-box">
              <input type="text" id="pincodeInput" maxlength="6" placeholder="Enter 6-digit pincode" inputmode="numeric" />
              <button type="button" id="checkPinBtn">Check</button>
            </div>
            <div class="pincode-result" id="pincodeResult">📍 ${escapeHTML(p.delivery)} • Cash on Delivery available</div>

            <h3 class="pd-section-title">Highlights</h3>
            <ul class="pd-highlights">
              ${(p.highlights || []).map((h) => `<li>${escapeHTML(h)}</li>`).join('')}
            </ul>

            <h3 class="pd-section-title">Specifications</h3>
            <table class="specs-table">
              ${Object.entries(p.specs || {}).map(([k, v]) => `<tr><td>${escapeHTML(k)}</td><td>${escapeHTML(v)}</td></tr>`).join('')}
            </table>

            <h3 class="pd-section-title">Customer Reviews</h3>
            <div id="pdReviewsList">
              ${reviews.map((r) => `
                <div class="review-card">
                  <div class="review-head">
                    <span><span class="rating-pill">${r.rating} ★</span> <strong>${escapeHTML(r.user)}</strong></span>
                    <span style="color:#64748b">${escapeHTML(r.date)}</span>
                  </div>
                  <p class="review-text">${escapeHTML(r.comment)}</p>
                </div>
              `).join('')}
            </div>

            <form class="review-form" id="addReviewForm">
              <strong style="font-size:0.82rem;">Write a Review</strong>
              <div style="display:flex;gap:8px;">
                <input type="text" id="revName" placeholder="Your name" value="${escapeHTML(state.user?.name || '')}" required style="flex:1" />
                <select id="revRating">
                  <option value="5">5 ★</option>
                  <option value="4">4 ★</option>
                  <option value="3">3 ★</option>
                </select>
              </div>
              <textarea id="revComment" rows="2" placeholder="Share your experience..." required></textarea>
              <button type="submit" class="btn-add-cart" style="align-self:flex-start;padding:7px 14px;font-size:0.8rem;">Post Review</button>
            </form>
          </div>
        </div>
      </div>
    `;

    // Variant selectors
    $$('.var-chip', content).forEach((chip) => {
      chip.addEventListener('click', () => {
        const g = chip.dataset.varGroup;
        const v = chip.dataset.varVal;
        state.selectedVariants[g] = v;
        $$(`.var-chip[data-var-group="${g}"]`, content).forEach((c) => c.classList.toggle('is-selected', c === chip));
      });
    });

    const getSelectedText = () => Object.entries(state.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(' • ');

    $('#pdAddCartBtn', content)?.addEventListener('click', () => {
      addToCart(p.id, getSelectedText());
    });

    $('#pdBuyNowBtn', content)?.addEventListener('click', () => {
      addToCart(p.id, getSelectedText());
      closeDialog('productModal');
      openCheckoutModal();
    });

    $('#checkPinBtn', content)?.addEventListener('click', () => {
      const pin = $('#pincodeInput', content)?.value.trim() || '';
      const out = $('#pincodeResult', content);
      if (!/^\d{6}$/.test(pin)) {
        out.style.color = '#e11d48';
        out.textContent = '⚠️ Please enter a valid 6-digit Indian pincode.';
        return;
      }
      const fast = Number(pin[0]) <= 5;
      out.style.color = '#0f766e';
      out.textContent = fast
        ? `✅ Express delivery to ${pin} by Tomorrow, 9 PM • Free Shipping & COD available!`
        : `✅ Standard delivery to ${pin} within 2–3 days • COD available!`;
    });

    $('#addReviewForm', content)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = $('#revName', content).value.trim();
      const rating = Number($('#revRating', content).value);
      const comment = $('#revComment', content).value.trim();
      if (!user || !comment) return;
      if (!state.userReviews[p.id]) state.userReviews[p.id] = [];
      state.userReviews[p.id].unshift({ user, rating, date: 'Just now', comment });
      saveJSON(STORAGE_KEYS.reviews, state.userReviews);
      showToast('Thanks! Your review has been posted.', 'success', '⭐');
      openProductModal(p.id);
    });

    openDialog('productModal');
  }

  /* ---------- Checkout Modal ---------- */
  function openCheckoutModal() {
    const modal = $('#checkoutModal');
    const content = $('#checkoutContent');
    if (!modal || !content) return;

    const t = computeCartTotals();
    if (!state.cart.length) {
      showToast('Add an item to your cart before checking out!', 'pink', '🛒');
      return;
    }

    content.innerHTML = `
      <div class="ck-shell">
        <div class="ck-head">
          <h2 id="checkoutTitle">Secure Checkout</h2>
          <button type="button" class="dialog-close" data-close-dialog="checkoutModal" aria-label="Close checkout">✕</button>
        </div>
        <div class="savings-banner">Payable Total: <strong>${formatINR(t.total)}</strong> (Saving ${formatINR(t.totalSavings)}!)</div>
        <form id="checkoutForm">
          <div class="ck-grid-2">
            <div class="form-field">
              <label for="ckName">Full Name</label>
              <input type="text" id="ckName" value="${escapeHTML(state.user?.name || '')}" placeholder="e.g. Aarav Sharma" required />
            </div>
            <div class="form-field">
              <label for="ckPhone">Mobile Number</label>
              <input type="tel" id="ckPhone" value="${escapeHTML(state.user?.phone || '')}" placeholder="10-digit number" required pattern="[0-9]{10}" />
            </div>
          </div>
          <div class="form-field">
            <label for="ckAddress">Delivery Address</label>
            <textarea id="ckAddress" rows="2" placeholder="Flat / House No., Street, Landmark" required></textarea>
          </div>
          <div class="ck-grid-2">
            <div class="form-field">
              <label for="ckCity">City</label>
              <input type="text" id="ckCity" placeholder="e.g. Bengaluru" required />
            </div>
            <div class="form-field">
              <label for="ckPin">Pincode</label>
              <input type="text" id="ckPin" maxlength="6" placeholder="560001" required pattern="[0-9]{6}" />
            </div>
          </div>

          <h4 class="pd-section-title" style="margin-top:6px;">Choose Payment Mode</h4>
          <div class="pay-options">
            <label class="pay-opt"><input type="radio" name="payMode" value="UPI (GPay / PhonePe)" checked /><span>📱</span><span>UPI Instant</span></label>
            <label class="pay-opt"><input type="radio" name="payMode" value="Credit / Debit Card" /><span>💳</span><span>Card / EMI</span></label>
            <label class="pay-opt"><input type="radio" name="payMode" value="Cash on Delivery" /><span>💵</span><span>Cash on Delivery</span></label>
          </div>

          <button type="submit" class="btn-checkout">Place Order • ${formatINR(t.total)}</button>
        </form>
      </div>
    `;

    $('#checkoutForm', content)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const payment = $('input[name="payMode"]:checked', content)?.value || 'UPI';
      const city = $('#ckCity', content).value.trim();
      const orderId = 'FM' + Math.floor(10000000 + Math.random() * 90000000);
      const order = {
        id: orderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'Order Confirmed',
        payment,
        city,
        total: t.total,
        items: state.cart.map((c) => {
          const p = getProduct(c.id);
          return { id: c.id, title: p ? p.shortTitle : c.id, price: p ? p.price : 0, qty: c.qty };
        })
      };

      state.orders.unshift(order);
      state.cart = [];
      state.appliedCoupon = null;
      saveJSON(STORAGE_KEYS.orders, state.orders);
      saveJSON(STORAGE_KEYS.cart, state.cart);
      saveJSON(STORAGE_KEYS.coupon, null);
      updateHeaderBadges();

      content.innerHTML = `
        <div class="ck-shell">
          <div class="order-success-box">
            <div class="order-check">✓</div>
            <h2 style="font-family:var(--font-display);margin:0;">Order Placed Successfully!</h2>
            <p style="color:#475569;margin:6px 0;">Woohoo! Your festive goodies are being packed with express care.</p>
            <div class="order-id-pill">Order ID: ${orderId}</div>
            <p style="font-size:0.86rem;color:#0f766e;font-weight:700;margin-bottom:20px;">🚚 Estimated delivery to ${escapeHTML(city)} by Tomorrow</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn-primary-gradient" id="viewOrdersAfterBuy">Track Order</button>
              <button type="button" class="btn-hero-secondary" style="color:#0f172a;border-color:#cbd5e1;" data-close-dialog="checkoutModal">Keep Shopping</button>
            </div>
          </div>
        </div>
      `;

      $('#viewOrdersAfterBuy', content)?.addEventListener('click', () => {
        closeDialog('checkoutModal');
        renderOrdersDrawer();
        openDialog('ordersDrawer');
      });

      fireConfetti();
      showToast(`Order ${orderId} confirmed!`, 'success', '🎉');
    });

    openDialog('checkoutModal');
  }

  /* ---------- Login Modal ---------- */
  function renderLoginModal() {
    const area = $('#loginFormArea');
    if (!area) return;

    if (state.user) {
      area.innerHTML = `
        <h3 style="font-family:var(--font-display);margin:0 0 6px;">Hey, ${escapeHTML(state.user.name)}! 👋</h3>
        <p style="color:#64748b;font-size:0.88rem;margin:0 0 18px;">You’re signed in as a <strong>FlipMart Plus</strong> member with free express delivery.</p>
        <div class="review-card" style="margin-bottom:16px;">
          <div style="font-size:0.83rem;"><strong>Phone:</strong> ${escapeHTML(state.user.phone || 'Not added')}</div>
          <div style="font-size:0.83rem;"><strong>Orders:</strong> ${state.orders.length} • <strong>Wishlist:</strong> ${state.wishlist.length}</div>
        </div>
        <button type="button" class="btn-primary-gradient" id="logoutBtn" style="width:100%;">Sign Out</button>
      `;
      $('#logoutBtn', area)?.addEventListener('click', () => {
        state.user = null;
        saveJSON(STORAGE_KEYS.user, null);
        updateHeaderBadges();
        closeDialog('loginModal');
        showToast('Signed out successfully');
      });
      return;
    }

    area.innerHTML = `
      <h3 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.3rem;">Welcome Back!</h3>
      <p style="color:#64748b;font-size:0.86rem;margin:0 0 18px;">Sign in locally (demo — no password required).</p>
      <form id="loginForm">
        <div class="form-field">
          <label for="loginName">Your Name</label>
          <input type="text" id="loginName" placeholder="e.g. Rohan Verma" required />
        </div>
        <div class="form-field">
          <label for="loginPhone">Mobile Number (optional)</label>
          <input type="tel" id="loginPhone" placeholder="9876543210" maxlength="10" />
        </div>
        <button type="submit" class="btn-checkout">Continue to FlipMart →</button>
      </form>
    `;

    $('#loginForm', area)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#loginName', area).value.trim();
      const phone = $('#loginPhone', area).value.trim();
      if (!name) return;
      state.user = { name, phone };
      saveJSON(STORAGE_KEYS.user, state.user);
      updateHeaderBadges();
      closeDialog('loginModal');
      showToast(`Welcome to FlipMart Plus, ${name}!`, 'success', '🎉');
    });
  }

  /* ---------- Dialog Helpers ---------- */
  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeDialog(id) {
    const dlg = document.getElementById(id);
    if (dlg && dlg.open) dlg.close();
  }

  /* ---------- Confetti Celebration ---------- */
  function fireConfetti() {
    const canvas = $('#confettiCanvas');
    if (!canvas) return;
    canvas.hidden = false;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ['#2874F0', '#FFE500', '#FF416C', '#7C3AED', '#10B981', '#FF6B2B', '#EC4899'];
    const parts = Array.from({ length: 120 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 6,
      vy: 3 + Math.random() * 5,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10
    }));

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 130) requestAnimationFrame(step);
      else canvas.hidden = true;
    }
    step();
  }

  /* ---------- Mobile Filter Drawer ---------- */
  function toggleMobileFilters(open) {
    const panel = $('#filtersPanel');
    const bd = $('#filterBackdrop');
    if (!panel || !bd) return;
    panel.classList.toggle('is-open', open);
    bd.hidden = !open;
  }

  /* ---------- Global Delegated Events ---------- */
  function bindEvents() {
    // Click outside native dialog closes it
    $$('dialog').forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });

    // Global click delegation
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-dialog]');
      if (closeBtn) {
        closeDialog(closeBtn.dataset.closeDialog);
        return;
      }

      const copyBtn = e.target.closest('[data-copy-coupon]');
      if (copyBtn) {
        e.preventDefault();
        copyCoupon(copyBtn.dataset.copyCoupon);
        return;
      }

      const catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        setCategory(catBtn.dataset.cat, catBtn.closest('.category-strip') !== null);
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-cat]');
      if (jumpBtn) {
        setCategory(jumpBtn.dataset.jumpCat, true);
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        e.stopPropagation();
        addToCart(addBtn.dataset.addCart, null, addBtn);
        return;
      }

      const buyBtn = e.target.closest('[data-buy-now]');
      if (buyBtn) {
        e.stopPropagation();
        addToCart(buyBtn.dataset.buyNow);
        openCheckoutModal();
        return;
      }

      const wishMove = e.target.closest('[data-wish-to-cart]');
      if (wishMove) {
        const id = wishMove.dataset.wishToCart;
        addToCart(id);
        state.wishlist = state.wishlist.filter((w) => w !== id);
        saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
        updateHeaderBadges();
        renderWishlistDrawer();
        renderCatalog();
        return;
      }

      const cartInc = e.target.closest('[data-cart-inc]');
      if (cartInc) {
        const item = state.cart.find((c) => c.key === cartInc.dataset.cartInc);
        if (item) { item.qty += 1; saveJSON(STORAGE_KEYS.cart, state.cart); updateHeaderBadges(); renderCartDrawer(); }
        return;
      }

      const cartDec = e.target.closest('[data-cart-dec]');
      if (cartDec) {
        const idx = state.cart.findIndex((c) => c.key === cartDec.dataset.cartDec);
        if (idx >= 0) {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
          saveJSON(STORAGE_KEYS.cart, state.cart);
          updateHeaderBadges();
          renderCartDrawer();
        }
        return;
      }

      const cartRem = e.target.closest('[data-cart-remove]');
      if (cartRem) {
        state.cart = state.cart.filter((c) => c.key !== cartRem.dataset.cartRemove);
        saveJSON(STORAGE_KEYS.cart, state.cart);
        updateHeaderBadges();
        renderCartDrawer();
        showToast('Item removed from cart');
        return;
      }

      const cartSave = e.target.closest('[data-cart-save]');
      if (cartSave) {
        const item = state.cart.find((c) => c.key === cartSave.dataset.cartSave);
        if (item) {
          if (!state.wishlist.includes(item.id)) state.wishlist.push(item.id);
          state.cart = state.cart.filter((c) => c.key !== item.key);
          saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
          saveJSON(STORAGE_KEYS.cart, state.cart);
          updateHeaderBadges();
          renderCartDrawer();
          renderCatalog();
          showToast('Saved for later in Wishlist', 'pink', '❤️');
        }
        return;
      }

      const applyCouponBtn = e.target.closest('[data-apply-coupon]');
      if (applyCouponBtn) {
        applyCoupon(applyCouponBtn.dataset.applyCoupon);
        return;
      }

      const trendBtn = e.target.closest('[data-trend]');
      if (trendBtn) {
        const q = trendBtn.dataset.trend;
        $('#searchInput').value = q;
        state.searchQuery = q;
        state.category = 'all';
        $('#searchDropdown').hidden = true;
        renderCategoryUI();
        renderCatalog();
        $('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const clearTag = e.target.closest('[data-clear-tag]');
      if (clearTag) {
        const key = clearTag.dataset.clearTag;
        if (key === 'category') state.category = 'all';
        else if (key === 'search') { state.searchQuery = ''; $('#searchInput').value = ''; }
        else if (key === 'price') { state.maxPrice = 150000; $('#priceRange').value = '150000'; $('#priceReadout').textContent = formatINR(150000); }
        else if (key === 'rating') { state.minRating = 0; $$('input[name="minRating"]').forEach((r) => { r.checked = r.value === '0'; }); }
        else if (key === 'discount') { state.minDiscount = 0; $$('input[name="minDiscount"]').forEach((r) => { r.checked = r.value === '0'; }); }
        else if (key === 'assured') { state.assuredOnly = false; $('#filterAssured').checked = false; }
        else if (key.startsWith('brand:')) state.brands.delete(key.slice(6));
        renderBrandFilters();
        renderCategoryUI();
        renderCatalog();
        return;
      }

      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        const dd = $('#searchDropdown');
        if (dd) dd.hidden = true;
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      // Close search dropdown on outside click
      if (!e.target.closest('#searchWrapper')) {
        const dd = $('#searchDropdown');
        if (dd) dd.hidden = true;
      }
    });

    // Keyboard open for flash cards
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('[data-open-product]')) {
        openProductModal(e.target.dataset.openProduct);
      }
    });

    // Search events
    const searchInput = $('#searchInput');
    const searchForm = $('#searchForm');
    searchInput?.addEventListener('focus', renderSearchDropdown);
    searchInput?.addEventListener('input', () => {
      state.searchQuery = searchInput.value;
      renderSearchDropdown();
      renderCatalog();
    });
    $('#searchCatSelect')?.addEventListener('change', (e) => {
      state.category = e.target.value;
      renderCategoryUI();
      renderCatalog();
      renderSearchDropdown();
    });
    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = searchInput.value;
      $('#searchDropdown').hidden = true;
      renderCatalog();
      $('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Header / Mobile buttons
    $('#openCartBtn')?.addEventListener('click', () => { renderCartDrawer(); openDialog('cartDrawer'); });
    $('#mobCartBtn')?.addEventListener('click', () => { renderCartDrawer(); openDialog('cartDrawer'); });
    $('#openWishlistBtn')?.addEventListener('click', () => { renderWishlistDrawer(); openDialog('wishlistDrawer'); });
    $('#mobWishlistBtn')?.addEventListener('click', () => { renderWishlistDrawer(); openDialog('wishlistDrawer'); });
    $('#footWishlistLink')?.addEventListener('click', (e) => { e.preventDefault(); renderWishlistDrawer(); openDialog('wishlistDrawer'); });
    $('#openOrdersBtn')?.addEventListener('click', () => { renderOrdersDrawer(); openDialog('ordersDrawer'); });
    $('#footOrdersLink')?.addEventListener('click', (e) => { e.preventDefault(); renderOrdersDrawer(); openDialog('ordersDrawer'); });
    $('#openLoginBtn')?.addEventListener('click', () => { renderLoginModal(); openDialog('loginModal'); });

    // Filter controls
    $('#sortSelect')?.addEventListener('change', (e) => { state.sort = e.target.value; renderCatalog(); });
    $('#filterAssured')?.addEventListener('change', (e) => { state.assuredOnly = e.target.checked; renderCatalog(); });
    $('#priceRange')?.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      $('#priceReadout').textContent = formatINR(state.maxPrice);
      renderCatalog();
    });
    $$('input[name="minRating"]').forEach((r) => {
      r.addEventListener('change', () => { state.minRating = Number(r.value); renderCatalog(); });
    });
    $$('input[name="minDiscount"]').forEach((r) => {
      r.addEventListener('change', () => { state.minDiscount = Number(r.value); renderCatalog(); });
    });
    $('#brandFilterList')?.addEventListener('change', (e) => {
      if (e.target.matches('[data-brand-check]')) {
        if (e.target.checked) state.brands.add(e.target.value);
        else state.brands.delete(e.target.value);
        renderCatalog();
      }
    });
    $('#clearFiltersBtn')?.addEventListener('click', resetAllFilters);
    $('#emptyResetBtn')?.addEventListener('click', resetAllFilters);

    // Mobile filter drawer
    $('#mobileFilterToggle')?.addEventListener('click', () => toggleMobileFilters(true));
    $('#closeFiltersMobile')?.addEventListener('click', () => toggleMobileFilters(false));
    $('#filterBackdrop')?.addEventListener('click', () => toggleMobileFilters(false));

    // Newsletter form
    $('#newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#newsletterEmail')?.value.trim();
      if (!email) return;
      $('#newsletterEmail').value = '';
      showToast(`Subscribed ${email}! Your coupon is SUPER200`, 'success', '🎁');
    });
  }

  /* ---------- Init ---------- */
  function init() {
    renderCategoryUI();
    renderBrandFilters();
    renderFlashDeals();
    renderCatalog();
    updateHeaderBadges();
    initCarousel();
    initFlashCountdown();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
