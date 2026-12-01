(() => {
  'use strict';

  const STORAGE_KEYS = {
    INITIALIZED: 'kantinku_initialized_v3',
    MENUS: 'kantinku_menus_v3',
    CART: 'kantinku_cart_v3',
    WA_NUMBER: 'kantinku_wa_number_v1',
    ORDERS: 'kantinku_orders_v3',
    ADMIN_SESSION: 'kantinku_admin_session_v1'
  };

  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'kantinku123'
  };

  const DEFAULT_WA_NUMBER = '6281234567890';

  const CATEGORY_DEFAULT_IMAGES = {
    Makanan: 'assets/images/ramen-shoyu.jpg',
    Minuman: 'assets/images/ocha-dingin.jpg',
    Camilan: 'assets/images/gyoza.jpg'
  };

  const INITIAL_MENUS = [
    // MAKANAN (RAMEN)
    {
      id: 'menu-ramen-shoyu',
      name: 'Ramen Shoyu',
      price: 15000,
      category: 'Makanan',
      description: 'Mie ramen kenyal dalam kuah kaldu ayam kecap asin gurih dengan chashu, telur ajitama, nori, jamur kuping, dan daun bawang.',
      image: 'assets/images/ramen-shoyu.jpg',
      available: true
    },
    {
      id: 'menu-ramen-miso',
      name: 'Ramen Miso',
      price: 16000,
      category: 'Makanan',
      description: 'Kuah miso hangat yang kaya rasa dan gurih, lengkap dengan tauge segar, bawang bombai manis, dan mie kenyal.',
      image: 'assets/images/ramen-miso.jpg',
      available: true
    },
    {
      id: 'menu-ramen-pedas',
      name: 'Ramen Pedas',
      price: 17000,
      category: 'Makanan',
      description: 'Ramen kuah kaldu pedas nikmat dengan minyak cabai, mie lembut, dan irisan daun bawang segar.',
      image: 'assets/images/ramen-pedas.jpg',
      available: true
    },
    {
      id: 'menu-ramen-kari',
      name: 'Ramen Kari Katsu',
      price: 18000,
      category: 'Makanan',
      description: 'Kuah kari Jepang kental dan harum berpadu mie ramen lembut serta potongan daging gurih.',
      image: 'assets/images/ramen-kari.jpg',
      available: true
    },
    {
      id: 'menu-tori-paitan',
      name: 'Tori Paitan Ramen',
      price: 18000,
      category: 'Makanan',
      description: 'Kuah kaldu ayam creamy yang gurih lembut, disajikan bersama chashu, rebung, nori, dan telur ajitama.',
      image: 'assets/images/tori-paitan.jpg',
      available: true
    },
    // MINUMAN
    {
      id: 'menu-ocha-dingin',
      name: 'Ocha Dingin',
      price: 5000,
      category: 'Minuman',
      description: 'Teh hijau Jepang segar tanpa gula untuk menemani semangkuk ramen hangat.',
      image: 'assets/images/ocha-dingin.jpg',
      available: true
    },
    {
      id: 'menu-matcha-latte',
      name: 'Matcha Latte',
      price: 10000,
      category: 'Minuman',
      description: 'Perpaduan matcha Jepang lembut dan susu segar dingin yang creamy dengan rasa manis seimbang.',
      image: 'assets/images/matcha-latte.jpg',
      available: true
    },
    {
      id: 'menu-es-teh',
      name: 'Es Teh Manis',
      price: 5000,
      category: 'Minuman',
      description: 'Teh manis segar disajikan dingin dengan es batu, irisan lemon, dan daun mint.',
      image: 'assets/images/es-teh.jpg',
      available: true
    },
    {
      id: 'menu-air-mineral',
      name: 'Air Mineral',
      price: 4000,
      category: 'Minuman',
      description: 'Air mineral dingin dan higienis untuk menemani aktivitas belajar sepanjang hari.',
      image: 'assets/images/air-mineral.jpg',
      available: true
    },
    // CAMILAN
    {
      id: 'menu-gyoza',
      name: 'Gyoza Ayam',
      price: 12000,
      category: 'Camilan',
      description: 'Pangsit ayam panggang ala Jepang berkulit renyah dengan isian lembut gurih dan saus cocol spesial.',
      image: 'assets/images/gyoza.jpg',
      available: true
    },
    {
      id: 'menu-karaage',
      name: 'Chicken Karaage',
      price: 12000,
      category: 'Camilan',
      description: 'Potongan ayam goreng berbumbu bawang putih dan jahe yang renyah di luar serta juicy di dalam.',
      image: 'assets/images/karaage.jpg',
      available: true
    },
    {
      id: 'menu-takoyaki',
      name: 'Takoyaki',
      price: 10000,
      category: 'Camilan',
      description: 'Bola-bola gurih hangat berbalut saus takoyaki manis gurih, aonori, dan taburan katsuobushi.',
      image: 'assets/images/takoyaki.jpg',
      available: true
    },
    {
      id: 'menu-ebi-furai',
      name: 'Ebi Furai',
      price: 12000,
      category: 'Camilan',
      description: 'Udang goreng tepung roti panko yang renyah keemasan disajikan bersama irisan kol segar.',
      image: 'assets/images/ebi-furai.jpg',
      available: true
    }
  ];

  // Application State
  const state = {
    currentView: 'home',
    activeCategory: 'Semua',
    searchQuery: '',
    adminSearchQuery: '',
    adminCategoryFilter: 'Semua',
    isAdminLoggedIn: false,
    menus: [],
    cart: [],
    waNumber: DEFAULT_WA_NUMBER,
    orders: [],
    pendingImageData: '',
    lastGeneratedWaUrl: '',
    lastGeneratedWaMessage: '',
    confirmCallback: null
  };

  // DOM References
  const dom = {
    mainNav: document.getElementById('main-nav'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    navLinks: document.querySelectorAll('.nav-link'),
    navCartBadge: document.getElementById('nav-cart-badge'),
    mobileCartBadge: document.getElementById('mobile-cart-badge'),

    views: {
      home: document.getElementById('view-home'),
      cart: document.getElementById('view-cart'),
      admin: document.getElementById('view-admin')
    },

    heroSeeMenuBtn: document.getElementById('hero-see-menu-btn'),
    heroShowcase: document.getElementById('hero-showcase'),
    menuSection: document.getElementById('menu-section'),
    menuResultInfo: document.getElementById('menu-result-info'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    categoryPills: document.querySelectorAll('.category-pill'),
    menuGrid: document.getElementById('menu-grid'),
    menuEmptyState: document.getElementById('menu-empty-state'),
    resetFilterBtn: document.getElementById('reset-filter-btn'),

    cartEmptyState: document.getElementById('cart-empty-state'),
    cartFilledLayout: document.getElementById('cart-filled-layout'),
    cartItemsList: document.getElementById('cart-items-list'),
    cartTotalItems: document.getElementById('cart-total-items'),
    cartTotalPrice: document.getElementById('cart-total-price'),
    cartUnavailableAlert: document.getElementById('cart-unavailable-alert'),
    clearCartBtn: document.getElementById('clear-cart-btn'),
    checkoutBtn: document.getElementById('checkout-btn'),

    adminLoginWrap: document.getElementById('admin-login-wrap'),
    adminLoginForm: document.getElementById('admin-login-form'),
    adminUsernameInput: document.getElementById('admin-username'),
    adminPasswordInput: document.getElementById('admin-password'),
    adminLoginError: document.getElementById('admin-login-error'),
    adminPanel: document.getElementById('admin-panel'),
    adminLogoutBtn: document.getElementById('admin-logout-btn'),

    statTotalMenu: document.getElementById('stat-total-menu'),
    statAvailableMenu: document.getElementById('stat-available-menu'),
    statSoldoutMenu: document.getElementById('stat-soldout-menu'),
    statTotalOrders: document.getElementById('stat-total-orders'),

    menuFormCard: document.getElementById('menu-form-card'),
    menuFormTitle: document.getElementById('menu-form-title'),
    adminMenuForm: document.getElementById('admin-menu-form'),
    editMenuIdInput: document.getElementById('edit-menu-id'),
    menuNameInput: document.getElementById('menu-name-input'),
    menuPriceInput: document.getElementById('menu-price-input'),
    menuCategoryInput: document.getElementById('menu-category-input'),
    menuStatusInput: document.getElementById('menu-status-input'),
    menuDescInput: document.getElementById('menu-desc-input'),
    menuImageInput: document.getElementById('menu-image-input'),
    menuImagePreview: document.getElementById('menu-image-preview'),
    uploadFilename: document.getElementById('upload-filename'),
    resetImageBtn: document.getElementById('reset-image-btn'),
    adminMenuError: document.getElementById('admin-menu-error'),
    saveMenuBtn: document.getElementById('save-menu-btn'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),

    waSettingsForm: document.getElementById('wa-settings-form'),
    waNumberInput: document.getElementById('wa-number-input'),
    waSettingsError: document.getElementById('wa-settings-error'),

    adminSearchInput: document.getElementById('admin-search-input'),
    adminCategoryFilter: document.getElementById('admin-category-filter'),
    adminMenuList: document.getElementById('admin-menu-list'),
    adminOrdersList: document.getElementById('admin-orders-list'),
    clearOrdersBtn: document.getElementById('clear-orders-btn'),

    checkoutModal: document.getElementById('checkout-modal'),
    closeCheckoutModalBtn: document.getElementById('close-checkout-modal'),
    cancelCheckoutBtn: document.getElementById('cancel-checkout-btn'),
    checkoutFormStep: document.getElementById('checkout-form-step'),
    checkoutSuccessStep: document.getElementById('checkout-success-step'),
    checkoutForm: document.getElementById('checkout-form'),
    buyerNameInput: document.getElementById('buyer-name-input'),
    buyerNameError: document.getElementById('buyer-name-error'),
    waMessagePreview: document.getElementById('wa-message-preview'),
    waDirectLink: document.getElementById('wa-direct-link'),
    copyWaMsgBtn: document.getElementById('copy-wa-msg-btn'),
    finishOrderClearBtn: document.getElementById('finish-order-clear-btn'),

    confirmModal: document.getElementById('confirm-modal'),
    confirmModalTitle: document.getElementById('confirm-modal-title'),
    confirmModalMessage: document.getElementById('confirm-modal-message'),
    confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
    confirmOkBtn: document.getElementById('confirm-ok-btn'),

    toastContainer: document.getElementById('toast-container')
  };

  // Utility Functions
  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return 'Rp' + num.toLocaleString('id-ID');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeWaNumber(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('0')) {
      digits = '62' + digits.slice(1);
    } else if (digits.startsWith('8')) {
      digits = '62' + digits;
    }
    return digits;
  }

  function readStorageJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorageJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.className = 'toast' + (isError ? ' is-error' : '');

    const iconSvg = isError
      ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
      : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    toast.innerHTML = `${iconSvg}<span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  // Storage Initialization (Seed only once)
  function initStorage() {
    const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED) === 'true';

    if (!isInitialized) {
      writeStorageJson(STORAGE_KEYS.MENUS, INITIAL_MENUS);
      writeStorageJson(STORAGE_KEYS.CART, []);
      writeStorageJson(STORAGE_KEYS.ORDERS, []);
      localStorage.setItem(STORAGE_KEYS.WA_NUMBER, DEFAULT_WA_NUMBER);
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    }

    state.menus = readStorageJson(STORAGE_KEYS.MENUS, INITIAL_MENUS);
    state.cart = readStorageJson(STORAGE_KEYS.CART, []);
    state.orders = readStorageJson(STORAGE_KEYS.ORDERS, []);
    state.waNumber = localStorage.getItem(STORAGE_KEYS.WA_NUMBER) || DEFAULT_WA_NUMBER;
    state.isAdminLoggedIn = sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true';

    syncCartWithMenus();
  }

  function saveMenus() {
    const ok = writeStorageJson(STORAGE_KEYS.MENUS, state.menus);
    if (!ok) {
      showToast('Penyimpanan penuh. Coba gunakan gambar berukuran lebih kecil.', true);
    }
    return ok;
  }

  function saveCart() {
    writeStorageJson(STORAGE_KEYS.CART, state.cart);
  }

  function saveOrders() {
    writeStorageJson(STORAGE_KEYS.ORDERS, state.orders);
  }

  function syncCartWithMenus() {
    const validIds = new Set(state.menus.map((m) => m.id));
    const filtered = state.cart.filter((item) => validIds.has(item.menuId) && item.qty > 0);
    if (filtered.length !== state.cart.length) {
      state.cart = filtered;
      saveCart();
    }
  }

  // Navigation
  function navigateTo(target) {
    const scrollToMenu = target === 'menu';
    const viewName = scrollToMenu ? 'home' : target;

    if (!dom.views[viewName]) return;

    state.currentView = viewName;

    Object.entries(dom.views).forEach(([name, el]) => {
      const active = name === viewName;
      el.hidden = !active;
      el.classList.toggle('is-active', active);
    });

    dom.navLinks.forEach((btn) => {
      const nav = btn.dataset.nav;
      const isActive =
        (target === 'home' && nav === 'home') ||
        (target === 'menu' && nav === 'menu') ||
        (target === 'cart' && nav === 'cart') ||
        (target === 'admin' && nav === 'admin');
      btn.classList.toggle('is-active', isActive);
    });

    closeMobileNav();

    if (viewName === 'cart') {
      renderCart();
    } else if (viewName === 'admin') {
      renderAdminView();
    } else if (scrollToMenu) {
      requestAnimationFrame(() => {
        dom.menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function closeMobileNav() {
    dom.mainNav.classList.remove('is-open');
    dom.mobileMenuToggle.setAttribute('aria-expanded', 'false');
  }

  // Cart Operations
  function getCartTotalCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartQtyForMenu(menuId) {
    const found = state.cart.find((item) => item.menuId === menuId);
    return found ? found.qty : 0;
  }

  function updateCartBadges(animate = false) {
    const total = getCartTotalCount();
    [dom.navCartBadge, dom.mobileCartBadge].forEach((badge) => {
      badge.textContent = String(total);
      if (animate) {
        badge.classList.remove('is-bouncing');
        void badge.offsetWidth;
        badge.classList.add('is-bouncing');
      }
    });
  }

  function addToCart(menuId, triggerBtn = null) {
    const menu = state.menus.find((m) => m.id === menuId);
    if (!menu) return;

    if (!menu.available) {
      showToast(`${menu.name} sedang habis dan tidak bisa dipesan.`, true);
      return;
    }

    const existing = state.cart.find((item) => item.menuId === menuId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ menuId, qty: 1 });
    }

    saveCart();
    updateCartBadges(true);
    renderMenuGrid();
    renderHeroShowcase();
    showToast(`${menu.name} ditambahkan ke keranjang`);

    if (triggerBtn) {
      triggerBtn.classList.remove('is-added');
      void triggerBtn.offsetWidth;
      triggerBtn.classList.add('is-added');
      const labelEl = triggerBtn.querySelector('.btn-label');
      if (labelEl) {
        const originalText = labelEl.textContent;
        labelEl.textContent = 'Ditambahkan';
        setTimeout(() => {
          labelEl.textContent = originalText;
        }, 700);
      }
    }
  }

  function changeCartQty(menuId, delta) {
    const item = state.cart.find((c) => c.menuId === menuId);
    if (!item) return;

    if (item.qty + delta <= 0) {
      const menu = state.menus.find((m) => m.id === menuId);
      const name = menu ? menu.name : 'menu ini';
      openConfirmModal(
        'Hapus dari Keranjang',
        `Hapus ${name} dari keranjang pesananmu?`,
        'Ya, Hapus',
        () => {
          removeFromCart(menuId);
        }
      );
      return;
    }

    item.qty += delta;
    saveCart();
    updateCartBadges(false);
    renderCart();
    renderMenuGrid();
  }

  function removeFromCart(menuId) {
    const menu = state.menus.find((m) => m.id === menuId);
    state.cart = state.cart.filter((item) => item.menuId !== menuId);
    saveCart();
    updateCartBadges(false);
    renderCart();
    renderMenuGrid();
    if (menu) {
      showToast(`${menu.name} dihapus dari keranjang`);
    }
  }

  // Rendering: Hero Showcase
  function renderHeroShowcase() {
    const preferredIds = ['menu-ramen-shoyu', 'menu-ocha-dingin', 'menu-ramen-pedas'];
    let featured = preferredIds
      .map((id) => state.menus.find((m) => m.id === id))
      .filter(Boolean);

    if (featured.length < 3) {
      const extras = state.menus.filter((m) => !featured.some((f) => f.id === m.id));
      featured = featured.concat(extras).slice(0, 3);
    }

    dom.heroShowcase.innerHTML = featured
      .map((item, idx) => {
        const isTall = idx === 0;
        const fallbackImg = CATEGORY_DEFAULT_IMAGES[item.category] || 'assets/images/ramen-shoyu.jpg';
        return `
          <article class="hero-feature-card ${isTall ? 'is-tall' : ''}">
            <div class="hero-feature-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${fallbackImg}';">
            </div>
            <div class="hero-feature-body">
              <div>
                <h3 class="hero-feature-name">${escapeHtml(item.name)}</h3>
                <span class="hero-feature-price">${formatRupiah(item.price)}</span>
              </div>
              <button
                type="button"
                class="hero-quick-btn"
                data-add-id="${escapeHtml(item.id)}"
                aria-label="Tambah ${escapeHtml(item.name)} ke keranjang"
                ${item.available ? '' : 'disabled title="Stok Habis"'}
              >
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Rendering: Storefront Menu Grid
  function getFilteredMenus() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.menus.filter((item) => {
      const matchCategory = state.activeCategory === 'Semua' || item.category === state.activeCategory;
      const matchQuery = !query || item.name.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });
  }

  function renderMenuGrid() {
    const filtered = getFilteredMenus();
    dom.menuResultInfo.textContent = `Menampilkan ${filtered.length} dari ${state.menus.length} menu`;

    if (filtered.length === 0) {
      dom.menuGrid.innerHTML = '';
      dom.menuEmptyState.hidden = false;
      return;
    }

    dom.menuEmptyState.hidden = true;

    dom.menuGrid.innerHTML = filtered
      .map((item) => {
        const inCartQty = getCartQtyForMenu(item.id);
        const fallbackImg = CATEGORY_DEFAULT_IMAGES[item.category] || 'assets/images/ramen-shoyu.jpg';
        const statusClass = item.available ? 'is-available' : 'is-soldout';
        const statusText = item.available ? 'Tersedia' : 'Habis';

        return `
          <article class="menu-card ${item.available ? '' : 'is-soldout'}">
            <div class="menu-card-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';">
              <span class="status-badge ${statusClass}">${statusText}</span>
              <span class="category-tag">${escapeHtml(item.category)}</span>
            </div>
            <div class="menu-card-body">
              <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
              <p class="menu-card-desc">${escapeHtml(item.description)}</p>
              <div class="menu-card-footer">
                <div class="menu-price-wrap">
                  <span class="menu-price">${formatRupiah(item.price)}</span>
                  ${inCartQty > 0 ? `<span class="menu-in-cart-hint">${inCartQty} di keranjang</span>` : ''}
                </div>
                <button
                  type="button"
                  class="btn btn-primary btn-add-cart"
                  data-add-id="${escapeHtml(item.id)}"
                  ${item.available ? '' : 'disabled'}
                >
                  ${
                    item.available
                      ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span class="btn-label">Tambah</span>`
                      : '<span class="btn-label">Habis</span>'
                  }
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Rendering: Cart View
  function getDetailedCartItems() {
    return state.cart
      .map((entry) => {
        const menu = state.menus.find((m) => m.id === entry.menuId);
        if (!menu) return null;
        return {
          menu,
          qty: entry.qty,
          subtotal: menu.price * entry.qty
        };
      })
      .filter(Boolean);
  }

  function renderCart() {
    syncCartWithMenus();
    const items = getDetailedCartItems();

    if (items.length === 0) {
      dom.cartEmptyState.hidden = false;
      dom.cartFilledLayout.hidden = true;
      dom.clearCartBtn.hidden = true;
      dom.checkoutBtn.disabled = true;
      return;
    }

    dom.cartEmptyState.hidden = true;
    dom.cartFilledLayout.hidden = false;
    dom.clearCartBtn.hidden = false;

    let totalItems = 0;
    let totalPrice = 0;
    let hasSoldOutItem = false;

    dom.cartItemsList.innerHTML = items
      .map(({ menu, qty, subtotal }) => {
        totalItems += qty;
        totalPrice += subtotal;
        if (!menu.available) hasSoldOutItem = true;
        const fallbackImg = CATEGORY_DEFAULT_IMAGES[menu.category] || 'assets/images/ramen-shoyu.jpg';

        return `
          <article class="cart-item-card ${menu.available ? '' : 'is-unavailable'}">
            <div class="cart-item-thumb">
              <img src="${escapeHtml(menu.image)}" alt="${escapeHtml(menu.name)}" onerror="this.onerror=null;this.src='${fallbackImg}';">
            </div>
            <div class="cart-item-info">
              <h3>${escapeHtml(menu.name)}</h3>
              <p class="cart-item-unit">${formatRupiah(menu.price)} / porsi</p>
              ${menu.available ? '' : '<span class="cart-item-soldout-note">Stok habis — hapus untuk melanjutkan</span>'}
            </div>
            <div class="cart-item-controls">
              <div class="qty-stepper" aria-label="Jumlah ${escapeHtml(menu.name)}">
                <button type="button" class="qty-btn" data-qty-minus="${escapeHtml(menu.id)}" aria-label="Kurangi jumlah ${escapeHtml(menu.name)}">-</button>
                <span class="qty-value">${qty}</span>
                <button type="button" class="qty-btn" data-qty-plus="${escapeHtml(menu.id)}" aria-label="Tambah jumlah ${escapeHtml(menu.name)}">+</button>
              </div>
              <div class="cart-item-subtotal">${formatRupiah(subtotal)}</div>
              <button type="button" class="icon-delete-btn" data-remove-id="${escapeHtml(menu.id)}" aria-label="Hapus ${escapeHtml(menu.name)} dari keranjang">
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/>
                  <path d="M14 11v6"/>
                </svg>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    dom.cartTotalItems.textContent = `${totalItems} item`;
    dom.cartTotalPrice.textContent = formatRupiah(totalPrice);
    dom.cartUnavailableAlert.hidden = !hasSoldOutItem;
    dom.checkoutBtn.disabled = hasSoldOutItem || items.length === 0;
  }

  // WhatsApp Checkout Format
  function buildWhatsAppMessage(buyerName) {
    const items = getDetailedCartItems();
    const displayName = buyerName.trim() || '[Nama Pemesan]';
    let total = 0;

    const lines = [
      'HALO KANTINKU, SAYA INGIN MEMESAN:',
      '',
      `Nama: ${displayName}`,
      ''
    ];

    items.forEach(({ menu, qty, subtotal }, index) => {
      total += subtotal;
      lines.push(`${index + 1}. ${menu.name}`);
      lines.push(`   Jumlah: ${qty}`);
      lines.push(`   Harga: ${formatRupiah(menu.price)}`);
      lines.push(`   Subtotal: ${formatRupiah(subtotal)}`);
      lines.push('');
    });

    lines.push(`TOTAL: ${formatRupiah(total)}`);
    lines.push('');
    lines.push('Mohon konfirmasi pesanan saya. Terima kasih!');

    return {
      text: lines.join('\n'),
      total,
      items
    };
  }

  function openCheckoutModal() {
    const items = getDetailedCartItems();
    if (items.length === 0) return;

    dom.checkoutFormStep.hidden = false;
    dom.checkoutSuccessStep.hidden = true;
    dom.buyerNameError.hidden = true;
    dom.buyerNameInput.value = '';
    updateCheckoutPreview();

    dom.checkoutModal.hidden = false;
    requestAnimationFrame(() => dom.buyerNameInput.focus());
  }

  function closeCheckoutModal() {
    dom.checkoutModal.hidden = true;
  }

  function updateCheckoutPreview() {
    const { text } = buildWhatsAppMessage(dom.buyerNameInput.value);
    dom.waMessagePreview.textContent = text;
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const buyerName = dom.buyerNameInput.value.trim();

    if (!buyerName) {
      dom.buyerNameError.textContent = 'Mohon masukkan nama pemesan terlebih dahulu.';
      dom.buyerNameError.hidden = false;
      dom.buyerNameInput.focus();
      return;
    }

    dom.buyerNameError.hidden = true;

    const { text, total, items } = buildWhatsAppMessage(buyerName);
    const waTarget = normalizeWaNumber(state.waNumber) || DEFAULT_WA_NUMBER;
    const waUrl = `https://wa.me/${waTarget}?text=${encodeURIComponent(text)}`;

    state.lastGeneratedWaUrl = waUrl;
    state.lastGeneratedWaMessage = text;

    // Record order for Admin dashboard stats & log
    const orderRecord = {
      id: 'ORD-' + Date.now(),
      buyerName,
      createdAt: new Date().toISOString(),
      total,
      items: items.map(({ menu, qty, subtotal }) => ({
        name: menu.name,
        qty,
        subtotal
      }))
    };

    state.orders.unshift(orderRecord);
    saveOrders();

    dom.waDirectLink.href = waUrl;
    dom.checkoutFormStep.hidden = true;
    dom.checkoutSuccessStep.hidden = false;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  // Confirm Modal
  function openConfirmModal(title, message, okLabel, onConfirm) {
    dom.confirmModalTitle.textContent = title;
    dom.confirmModalMessage.textContent = message;
    dom.confirmOkBtn.textContent = okLabel || 'Ya, Lanjutkan';
    state.confirmCallback = onConfirm;
    dom.confirmModal.hidden = false;
    requestAnimationFrame(() => dom.confirmCancelBtn.focus());
  }

  function closeConfirmModal() {
    dom.confirmModal.hidden = true;
    state.confirmCallback = null;
  }

  // Admin View & Operations
  function renderAdminView() {
    if (!state.isAdminLoggedIn) {
      dom.adminLoginWrap.hidden = false;
      dom.adminPanel.hidden = true;
      return;
    }

    dom.adminLoginWrap.hidden = true;
    dom.adminPanel.hidden = false;
    dom.waNumberInput.value = state.waNumber;

    renderAdminStats();
    renderAdminMenuList();
    renderAdminOrdersList();
  }

  function renderAdminStats() {
    const total = state.menus.length;
    const available = state.menus.filter((m) => m.available).length;
    const soldout = total - available;

    dom.statTotalMenu.textContent = String(total);
    dom.statAvailableMenu.textContent = String(available);
    dom.statSoldoutMenu.textContent = String(soldout);
    dom.statTotalOrders.textContent = String(state.orders.length);
  }

  function renderAdminMenuList() {
    const query = state.adminSearchQuery.trim().toLowerCase();
    const cat = state.adminCategoryFilter;

    const filtered = state.menus.filter((item) => {
      const matchCat = cat === 'Semua' || item.category === cat;
      const matchQuery = !query || item.name.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      dom.adminMenuList.innerHTML = '<p class="admin-empty-note">Belum ada menu yang sesuai filter.</p>';
      return;
    }

    dom.adminMenuList.innerHTML = filtered
      .map((item) => {
        const fallbackImg = CATEGORY_DEFAULT_IMAGES[item.category] || 'assets/images/ramen-shoyu.jpg';
        return `
          <div class="admin-menu-row">
            <div class="admin-menu-thumb">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${fallbackImg}';">
            </div>
            <div class="admin-menu-meta">
              <h3>${escapeHtml(item.name)}</h3>
              <div class="admin-menu-sub">
                <span>${escapeHtml(item.category)}</span>
                <span>&bull;</span>
                <strong>${formatRupiah(item.price)}</strong>
                <span class="pill-status ${item.available ? 'is-available' : 'is-soldout'}">
                  ${item.available ? 'Tersedia' : 'Habis'}
                </span>
              </div>
            </div>
            <div class="admin-row-actions">
              <button type="button" class="btn btn-sm btn-outline" data-admin-toggle="${escapeHtml(item.id)}">
                ${item.available ? 'Tandai Habis' : 'Tandai Tersedia'}
              </button>
              <button type="button" class="btn btn-sm btn-ghost" data-admin-edit="${escapeHtml(item.id)}">Edit</button>
              <button type="button" class="btn btn-sm btn-danger-ghost" data-admin-delete="${escapeHtml(item.id)}">Hapus</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderAdminOrdersList() {
    if (state.orders.length === 0) {
      dom.adminOrdersList.innerHTML = '<p class="admin-empty-note">Belum ada pesanan masuk melalui WhatsApp.</p>';
      dom.clearOrdersBtn.hidden = true;
      return;
    }

    dom.clearOrdersBtn.hidden = false;
    dom.adminOrdersList.innerHTML = state.orders
      .slice(0, 10)
      .map((order) => {
        const dateStr = new Date(order.createdAt).toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        });
        const itemsSummary = order.items.map((i) => `${i.name} (${i.qty}x)`).join(', ');

        return `
          <div class="order-log-item">
            <div class="order-log-top">
              <strong>${escapeHtml(order.buyerName)}</strong>
              <strong class="tabular-num">${formatRupiah(order.total)}</strong>
            </div>
            <div class="order-log-time">${escapeHtml(dateStr)}</div>
            <p class="order-log-items">${escapeHtml(itemsSummary)}</p>
          </div>
        `;
      })
      .join('');
  }

  function resetAdminMenuForm() {
    dom.adminMenuForm.reset();
    dom.editMenuIdInput.value = '';
    dom.menuFormTitle.textContent = 'Tambah Menu Baru';
    dom.saveMenuBtn.textContent = 'Simpan Menu';
    dom.cancelEditBtn.hidden = true;
    dom.adminMenuError.hidden = true;
    state.pendingImageData = '';
    const defaultImg = CATEGORY_DEFAULT_IMAGES[dom.menuCategoryInput.value] || CATEGORY_DEFAULT_IMAGES.Makanan;
    dom.menuImagePreview.src = defaultImg;
    dom.uploadFilename.textContent = 'Format JPG, PNG, WebP, atau SVG';
  }

  function startEditMenu(menuId) {
    const menu = state.menus.find((m) => m.id === menuId);
    if (!menu) return;

    dom.editMenuIdInput.value = menu.id;
    dom.menuNameInput.value = menu.name;
    dom.menuPriceInput.value = menu.price;
    dom.menuCategoryInput.value = menu.category;
    dom.menuStatusInput.value = menu.available ? 'available' : 'soldout';
    dom.menuDescInput.value = menu.description;
    state.pendingImageData = menu.image;
    dom.menuImagePreview.src = menu.image;
    dom.uploadFilename.textContent = 'Menggunakan gambar menu saat ini';

    dom.menuFormTitle.textContent = `Edit Menu: ${menu.name}`;
    dom.saveMenuBtn.textContent = 'Simpan Perubahan';
    dom.cancelEditBtn.hidden = false;
    dom.adminMenuError.hidden = true;

    dom.menuFormCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => dom.menuNameInput.focus());
  }

  function toggleMenuAvailability(menuId) {
    const menu = state.menus.find((m) => m.id === menuId);
    if (!menu) return;

    menu.available = !menu.available;
    saveMenus();
    renderAdminStats();
    renderAdminMenuList();
    renderMenuGrid();
    renderHeroShowcase();
    showToast(`${menu.name} diubah menjadi ${menu.available ? 'Tersedia' : 'Habis'}`);
  }

  function deleteMenu(menuId) {
    const menu = state.menus.find((m) => m.id === menuId);
    if (!menu) return;

    openConfirmModal(
      'Hapus Menu',
      `Yakin ingin menghapus "${menu.name}" dari daftar menu kantin?`,
      'Ya, Hapus Menu',
      () => {
        state.menus = state.menus.filter((m) => m.id !== menuId);
        saveMenus();
        syncCartWithMenus();
        updateCartBadges(false);
        if (dom.editMenuIdInput.value === menuId) {
          resetAdminMenuForm();
        }
        renderAdminStats();
        renderAdminMenuList();
        renderMenuGrid();
        renderHeroShowcase();
        showToast(`Menu ${menu.name} berhasil dihapus`);
      }
    );
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      reader.onload = () => {
        const result = String(reader.result || '');
        if (file.type === 'image/svg+xml') {
          resolve(result);
          return;
        }
        const img = new Image();
        img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
        img.onload = () => {
          const maxDim = 640;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Event Listeners
  function bindEvents() {
    // Global navigation clicks (header, buttons with data-nav)
    document.addEventListener('click', (e) => {
      const navTrigger = e.target.closest('[data-nav]');
      if (navTrigger) {
        e.preventDefault();
        navigateTo(navTrigger.dataset.nav);
        return;
      }

      const addTrigger = e.target.closest('[data-add-id]');
      if (addTrigger) {
        addToCart(addTrigger.dataset.addId, addTrigger);
        return;
      }

      const plusBtn = e.target.closest('[data-qty-plus]');
      if (plusBtn) {
        changeCartQty(plusBtn.dataset.qtyPlus, 1);
        return;
      }

      const minusBtn = e.target.closest('[data-qty-minus]');
      if (minusBtn) {
        changeCartQty(minusBtn.dataset.qtyMinus, -1);
        return;
      }

      const removeBtn = e.target.closest('[data-remove-id]');
      if (removeBtn) {
        const menuId = removeBtn.dataset.removeId;
        const menu = state.menus.find((m) => m.id === menuId);
        openConfirmModal(
          'Hapus Pesanan',
          `Hapus ${menu ? menu.name : 'item ini'} dari keranjang?`,
          'Ya, Hapus',
          () => removeFromCart(menuId)
        );
        return;
      }

      const toggleAdminBtn = e.target.closest('[data-admin-toggle]');
      if (toggleAdminBtn) {
        toggleMenuAvailability(toggleAdminBtn.dataset.adminToggle);
        return;
      }

      const editAdminBtn = e.target.closest('[data-admin-edit]');
      if (editAdminBtn) {
        startEditMenu(editAdminBtn.dataset.adminEdit);
        return;
      }

      const deleteAdminBtn = e.target.closest('[data-admin-delete]');
      if (deleteAdminBtn) {
        deleteMenu(deleteAdminBtn.dataset.adminDelete);
      }
    });

    // Mobile Menu Toggle
    dom.mobileMenuToggle.addEventListener('click', () => {
      const open = dom.mainNav.classList.toggle('is-open');
      dom.mobileMenuToggle.setAttribute('aria-expanded', String(open));
    });

    // Hero CTA
    dom.heroSeeMenuBtn.addEventListener('click', () => {
      dom.menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Live Search
    dom.searchInput.addEventListener('input', () => {
      state.searchQuery = dom.searchInput.value;
      dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderMenuGrid();
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      state.searchQuery = '';
      dom.clearSearchBtn.hidden = true;
      renderMenuGrid();
      dom.searchInput.focus();
    });

    // Category Pills
    dom.categoryPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activeCategory = pill.dataset.category;
        dom.categoryPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-selected', String(active));
        });
        renderMenuGrid();
      });
    });

    // Reset Filter Button
    dom.resetFilterBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.activeCategory = 'Semua';
      dom.searchInput.value = '';
      dom.clearSearchBtn.hidden = true;
      dom.categoryPills.forEach((p) => {
        const active = p.dataset.category === 'Semua';
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      renderMenuGrid();
    });

    // Cart Actions
    dom.clearCartBtn.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      openConfirmModal(
        'Kosongkan Keranjang',
        'Semua menu di keranjang akan dihapus. Lanjutkan?',
        'Ya, Kosongkan',
        () => {
          state.cart = [];
          saveCart();
          updateCartBadges(false);
          renderCart();
          renderMenuGrid();
          showToast('Keranjang telah dikosongkan');
        }
      );
    });

    dom.checkoutBtn.addEventListener('click', openCheckoutModal);
    dom.closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
    dom.cancelCheckoutBtn.addEventListener('click', closeCheckoutModal);
    dom.buyerNameInput.addEventListener('input', updateCheckoutPreview);
    dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    dom.copyWaMsgBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.lastGeneratedWaMessage);
        showToast('Teks pesanan berhasil disalin');
      } catch {
        showToast('Gagal menyalin otomatis. Silakan salin manual.', true);
      }
    });

    dom.finishOrderClearBtn.addEventListener('click', () => {
      state.cart = [];
      saveCart();
      updateCartBadges(false);
      renderCart();
      renderMenuGrid();
      closeCheckoutModal();
      showToast('Pesanan selesai dicatat. Terima kasih!');
    });

    dom.checkoutModal.addEventListener('click', (e) => {
      if (e.target === dom.checkoutModal) closeCheckoutModal();
    });

    // Confirm Modal
    dom.confirmCancelBtn.addEventListener('click', closeConfirmModal);
    dom.confirmOkBtn.addEventListener('click', () => {
      const cb = state.confirmCallback;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });
    dom.confirmModal.addEventListener('click', (e) => {
      if (e.target === dom.confirmModal) closeConfirmModal();
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.confirmModal.hidden) closeConfirmModal();
        else if (!dom.checkoutModal.hidden) closeCheckoutModal();
      }
    });

    // Admin Login
    dom.adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = dom.adminUsernameInput.value.trim();
      const pass = dom.adminPasswordInput.value;

      if (user === ADMIN_CREDENTIALS.username && pass === ADMIN_CREDENTIALS.password) {
        state.isAdminLoggedIn = true;
        sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
        dom.adminLoginError.hidden = true;
        dom.adminLoginForm.reset();
        renderAdminView();
        showToast('Berhasil masuk ke Dashboard Admin');
      } else {
        dom.adminLoginError.textContent = 'Username atau password salah. Coba admin / kantinku123.';
        dom.adminLoginError.hidden = false;
      }
    });

    dom.adminLogoutBtn.addEventListener('click', () => {
      state.isAdminLoggedIn = false;
      sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
      resetAdminMenuForm();
      renderAdminView();
      showToast('Anda telah keluar dari mode admin');
    });

    // Admin Menu Form
    dom.menuCategoryInput.addEventListener('change', () => {
      if (!state.pendingImageData) {
        dom.menuImagePreview.src = CATEGORY_DEFAULT_IMAGES[dom.menuCategoryInput.value] || CATEGORY_DEFAULT_IMAGES.Makanan;
      }
    });

    dom.menuImageInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const compressed = await compressImageFile(file);
        state.pendingImageData = compressed;
        dom.menuImagePreview.src = compressed;
        dom.uploadFilename.textContent = file.name;
        dom.adminMenuError.hidden = true;
      } catch (err) {
        dom.adminMenuError.textContent = err.message || 'Gagal memproses gambar.';
        dom.adminMenuError.hidden = false;
      }
    });

    dom.resetImageBtn.addEventListener('click', () => {
      state.pendingImageData = '';
      dom.menuImageInput.value = '';
      const def = CATEGORY_DEFAULT_IMAGES[dom.menuCategoryInput.value] || CATEGORY_DEFAULT_IMAGES.Makanan;
      dom.menuImagePreview.src = def;
      dom.uploadFilename.textContent = 'Menggunakan gambar bawaan kategori';
    });

    dom.cancelEditBtn.addEventListener('click', () => {
      resetAdminMenuForm();
    });

    dom.adminMenuForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = dom.editMenuIdInput.value;
      const name = dom.menuNameInput.value.trim();
      const price = Number(dom.menuPriceInput.value);
      const category = dom.menuCategoryInput.value;
      const available = dom.menuStatusInput.value === 'available';
      const description = dom.menuDescInput.value.trim();

      if (!name) {
        dom.adminMenuError.textContent = 'Nama menu wajib diisi.';
        dom.adminMenuError.hidden = false;
        dom.menuNameInput.focus();
        return;
      }
      if (!Number.isFinite(price) || price < 500) {
        dom.adminMenuError.textContent = 'Harga menu minimal Rp500.';
        dom.adminMenuError.hidden = false;
        dom.menuPriceInput.focus();
        return;
      }
      if (!description) {
        dom.adminMenuError.textContent = 'Deskripsi menu wajib diisi.';
        dom.adminMenuError.hidden = false;
        dom.menuDescInput.focus();
        return;
      }

      dom.adminMenuError.hidden = true;
      const imageToSave =
        state.pendingImageData ||
        CATEGORY_DEFAULT_IMAGES[category] ||
        CATEGORY_DEFAULT_IMAGES.Makanan;

      if (editId) {
        const target = state.menus.find((m) => m.id === editId);
        if (target) {
          target.name = name;
          target.price = Math.round(price);
          target.category = category;
          target.available = available;
          target.description = description;
          target.image = imageToSave;
          if (saveMenus()) {
            showToast(`Menu ${name} berhasil diperbarui`);
          }
        }
      } else {
        const newMenu = {
          id: 'menu-' + Date.now(),
          name,
          price: Math.round(price),
          category,
          description,
          image: imageToSave,
          available
        };
        state.menus.unshift(newMenu);
        if (saveMenus()) {
          showToast(`Menu baru "${name}" berhasil ditambahkan`);
        }
      }

      resetAdminMenuForm();
      renderAdminStats();
      renderAdminMenuList();
      renderMenuGrid();
      renderHeroShowcase();
    });

    // Admin WA Settings
    dom.waSettingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const normalized = normalizeWaNumber(dom.waNumberInput.value);
      if (normalized.length < 10) {
        dom.waSettingsError.textContent = 'Masukkan nomor WhatsApp yang valid (minimal 10 digit).';
        dom.waSettingsError.hidden = false;
        dom.waNumberInput.focus();
        return;
      }
      dom.waSettingsError.hidden = true;
      state.waNumber = normalized;
      localStorage.setItem(STORAGE_KEYS.WA_NUMBER, normalized);
      dom.waNumberInput.value = normalized;
      showToast(`Nomor WhatsApp penjual disimpan (${normalized})`);
    });

    // Admin Filter Controls
    dom.adminSearchInput.addEventListener('input', () => {
      state.adminSearchQuery = dom.adminSearchInput.value;
      renderAdminMenuList();
    });

    dom.adminCategoryFilter.addEventListener('change', () => {
      state.adminCategoryFilter = dom.adminCategoryFilter.value;
      renderAdminMenuList();
    });

    dom.clearOrdersBtn.addEventListener('click', () => {
      if (state.orders.length === 0) return;
      openConfirmModal(
        'Hapus Riwayat Pesanan',
        'Semua catatan pesanan masuk di dashboard akan dihapus. Lanjutkan?',
        'Ya, Hapus Riwayat',
        () => {
          state.orders = [];
          saveOrders();
          renderAdminStats();
          renderAdminOrdersList();
          showToast('Riwayat pesanan berhasil dihapus');
        }
      );
    });
  }

  // Boot
  function init() {
    initStorage();
    bindEvents();
    updateCartBadges(false);
    renderHeroShowcase();
    renderMenuGrid();
    resetAdminMenuForm();
  }

  init();
})();
