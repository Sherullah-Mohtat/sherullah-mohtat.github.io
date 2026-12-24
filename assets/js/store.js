// SphinxForge Shared Storefront Logic (Cart persistence via localStorage, Live Preview Modal, Polar Checkout, Nav & Footer)

const CART_STORAGE_KEY = 'sphinxforge_cart_v1';
const LICENSE_LABEL = 'Unlimited Projects (No Resale)';

let cart = loadCartFromStorage();
let activePreviewTheme = null;
let isPreviewDark = false;

function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveCartToStorage() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
        // Ignore storage quota errors
    }
}

function getBasePath() {
    return window.location.pathname.includes('/pages/') ? '../' : './';
}

function formatPrice(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount)) {
        return 'Coming Soon';
    }
    return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

function calculateItemPrice(basePrice, licenseKey = 'unlimited') {
    if (typeof basePrice !== 'number' || Number.isNaN(basePrice)) {
        return null;
    }
    const multipliers = typeof LICENSE_MULTIPLIERS === 'object' && LICENSE_MULTIPLIERS ? LICENSE_MULTIPLIERS : null;
    const mult = multipliers?.[licenseKey]?.mult ?? 1;
    const raw = basePrice * mult;
    return Number.isInteger(raw) ? raw : Number(raw.toFixed(2));
}

function injectFavicon() {
    const base = getBasePath();
    const iconHref = `${base}assets/images/favicon.jpg`;

    let link = document.querySelector("link[rel='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.type = 'image/jpeg';
    link.href = iconHref;
}

function injectSharedChrome() {
    injectFavicon();
    const base = getBasePath();
    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');

    if (headerMount) {
        headerMount.innerHTML = `
            <header class="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/80">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex items-center justify-between h-16">
                        <a href="${base}index.html" class="flex items-center gap-2.5 group">
                            <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                                </svg>
                            </div>
                            <span class="font-bold text-lg tracking-tight text-slate-900">Sphinx<span class="text-indigo-600">Forge</span></span>
                        </a>

                        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                            <a href="${base}pages/themes.html" class="hover:text-indigo-600 transition-colors">Themes</a>
                            <a href="${base}pages/features.html" class="hover:text-indigo-600 transition-colors">Features</a>
                            <a href="${base}pages/pricing.html" class="hover:text-indigo-600 transition-colors">Pricing</a>
                            <a href="${base}pages/faq.html" class="hover:text-indigo-600 transition-colors">FAQ</a>
                        </nav>

                        <div class="flex items-center gap-2 sm:gap-3">
                            <button id="nav-search-btn" class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 text-xs hover:border-slate-300 hover:bg-white transition-all" aria-label="Search themes">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"/>
                                </svg>
                                <span>Search themes...</span>
                                <kbd class="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded text-slate-400">⌘K</kbd>
                            </button>

                            <button id="cart-toggle-btn" class="relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors" aria-label="Open shopping cart">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                                </svg>
                                <span id="cart-badge" class="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center shadow-sm transition-transform duration-200">0</span>
                            </button>

                            <button id="mobile-menu-btn" class="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors" aria-label="Toggle menu">
                                <svg id="menu-icon-open" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                                </svg>
                                <svg id="menu-icon-close" class="w-5 h-5 hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div id="mobile-menu" class="hidden md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
                    <a href="${base}pages/themes.html" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600">Themes</a>
                    <a href="${base}pages/features.html" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600">Features</a>
                    <a href="${base}pages/pricing.html" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600">Pricing</a>
                    <a href="${base}pages/faq.html" class="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600">FAQ</a>
                </div>
            </header>
        `;
    }

    if (footerMount) {
        footerMount.innerHTML = `
            <footer class="bg-slate-900 text-slate-400 border-t border-slate-800">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                    <div class="grid md:grid-cols-12 gap-10">
                        <div class="md:col-span-5">
                            <div class="flex items-center gap-2.5 text-white font-bold text-lg">
                                <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center">
                                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                                </div>
                                SphinxForge
                            </div>
                            <p class="mt-3 text-sm leading-relaxed max-w-sm">Premium documentation themes crafted for Python libraries, developer portals, and modern technical teams. Home of <span class="text-slate-200">mohtat-sphinx-theme</span>, <span class="text-slate-200">hamza-sphinx-theme</span>, and <span class="text-slate-200">kabul-sphinx-theme</span>.</p>
                        </div>

                        <div class="md:col-span-3 space-y-2.5 text-sm">
                            <h4 class="font-semibold text-white mb-3">Marketplace</h4>
                            <a href="${base}pages/themes.html" class="block hover:text-white transition-colors">All Themes</a>
                            <a href="${base}pages/features.html" class="block hover:text-white transition-colors">Features</a>
                            <a href="${base}pages/pricing.html" class="block hover:text-white transition-colors">Licensing &amp; Pricing</a>
                            <a href="${base}pages/faq.html" class="block hover:text-white transition-colors">FAQ</a>
                        </div>

                        <div class="md:col-span-4">
                            <h4 class="font-semibold text-white text-sm mb-2">Release Updates</h4>
                            <p class="text-xs text-slate-400 mb-3">Get notified when new Sphinx themes and major releases drop.</p>
                            <form id="newsletter-form" class="flex gap-2">
                                <input id="newsletter-email" type="email" required placeholder="dev@company.com" class="flex-1 px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                <button type="submit" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors">Subscribe</button>
                            </form>
                            <p id="newsletter-feedback" class="text-xs mt-2 hidden"></p>
                        </div>
                    </div>

                    <div class="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                        <p>&copy; ${SITE_CONFIG.copyrightYear} Sherullah. All rights reserved.</p>
                        <div class="flex items-center gap-5">
                            <a href="${base}pages/terms.html" class="hover:text-white transition-colors">Terms</a>
                            <a href="${base}pages/privacy.html" class="hover:text-white transition-colors">Privacy</a>
                            <a href="${base}pages/themes.html" class="hover:text-white transition-colors">Catalog</a>
                            <a href="${base}pages/license.html" class="hover:text-white transition-colors">Licenses</a>
                            <a href="${base}pages/sponsor.html" class="hover:text-white transition-colors">Sponsor</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }

    const modalsMount = document.getElementById('site-overlays');
    if (modalsMount) {
        modalsMount.innerHTML = `
            <div id="preview-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
                <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[92vh] overflow-y-auto flex flex-col">
                    <div class="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
                        <div>
                            <h3 id="modal-title" class="text-lg font-bold text-slate-900 font-mono">mohtat-sphinx-theme</h3>
                            <p id="modal-subtitle" class="text-xs text-slate-500">Live Documentation Preview</p>
                        </div>
                        <div class="flex items-center gap-2.5">
                            <a id="modal-fullscreen-link" href="#" target="_blank" rel="noopener noreferrer" class="hidden px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors">
                                Full Screen ↗
                            </a>
                            <button id="preview-mode-toggle" onclick="togglePreviewTheme()" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors">
                                <span id="preview-mode-icon">🌙</span>
                                <span id="preview-mode-label">Dark Preview</span>
                            </button>
                            <button onclick="closePreviewModal()" class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors" aria-label="Close modal">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                    </div>

                    <div class="p-6 space-y-6">
                        <div id="modal-live-frame-wrap" class="hidden rounded-xl border border-slate-200 overflow-hidden bg-slate-950">
                            <iframe id="modal-live-frame" src="" title="Live Theme Preview" class="w-full h-[62vh] border-0 bg-white" loading="lazy"></iframe>
                        </div>

                        <div id="modal-docs-canvas" class="rounded-xl border border-slate-200 overflow-hidden transition-colors duration-300 bg-white text-slate-900">
                            <div id="modal-docs-topbar" class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
                                <div class="flex items-center gap-2">
                                    <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                                    <span class="ml-2 font-mono text-[11px] opacity-70">https://sherullah.com/en/latest/</span>
                                </div>
                                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-500">v0.1.2 Preview</span>
                            </div>
                            <div class="grid md:grid-cols-12 min-h-[220px]">
                                <div id="modal-docs-sidebar" class="md:col-span-3 p-4 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50 space-y-2 text-xs">
                                    <div class="font-bold uppercase tracking-wider text-[10px] opacity-60 mb-2">Documentation</div>
                                    <div class="px-2.5 py-1.5 rounded bg-indigo-600 text-white font-medium">Overview</div>
                                    <div class="px-2.5 py-1.5 rounded opacity-75">Quickstart</div>
                                    <div class="px-2.5 py-1.5 rounded opacity-75">API Reference</div>
                                    <div class="px-2.5 py-1.5 rounded opacity-75">Theme Options</div>
                                </div>
                                <div class="md:col-span-9 p-5 space-y-3 text-sm">
                                    <h4 class="text-lg font-bold">Welcome to <span id="modal-preview-name" class="font-mono text-indigo-500">mohtat-sphinx-theme</span></h4>
                                    <p id="modal-preview-desc" class="text-xs sm:text-sm opacity-80 leading-relaxed"></p>
                                    <div class="flex items-center justify-between p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs">
                                        <span id="modal-pip-cmd">pip install mohtat_sphinx_theme-0.1.2-py3-none-any.whl</span>
                                        <button onclick="copyModalCommand()" class="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-[11px] text-white transition-colors">Copy</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="grid md:grid-cols-12 gap-6 items-center">
                            <div class="md:col-span-7">
                                <h5 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Included Features</h5>
                                <ul id="modal-features" class="grid sm:grid-cols-2 gap-2 text-xs text-slate-700"></ul>
                            </div>
                            <div class="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                                <label class="block text-xs font-semibold text-slate-700">License Scope</label>
                                <select id="modal-license-select" onchange="updateModalPrice()" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                    <option value="unlimited" selected>Unlimited Projects (No Resale)</option>
                                </select>
                                <div class="flex items-center justify-between pt-2">
                                    <span id="modal-price" class="text-2xl font-extrabold text-slate-900">$35.99</span>
                                    <button id="modal-add-btn" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors">
                                        Buy on Polar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="cart-drawer" class="fixed inset-0 z-50 hidden">
                <div id="cart-backdrop" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
                <div class="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col">
                    <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-slate-900">Your Cart</h3>
                        <button id="cart-close-btn" class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100" aria-label="Close cart">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                    <div id="cart-items" class="flex-1 overflow-y-auto p-6 space-y-4"></div>
<div id="cart-footer" class="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
    <div id="cart-discount-banner" class="hidden p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-2"></div>
    <div class="flex items-center justify-between text-xs text-slate-500">
        <span>Subtotal</span>
        <span id="cart-subtotal">$0</span>
    </div>
    <div id="cart-discount-row" class="hidden items-center justify-between text-xs text-emerald-700 font-semibold">
        <span id="cart-discount-label">Bundle Discount</span>
        <span id="cart-discount-amount">-$0.00</span>
    </div>
    <div class="flex items-center justify-between text-sm pt-1 border-t border-slate-200">
        <span class="text-slate-700 font-semibold">Total</span>
        <span id="cart-total" class="text-xl font-extrabold text-slate-900">$0</span>
    </div>
    <button id="checkout-btn" onclick="handleCheckout()" class="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-colors disabled:opacity-50">
        Proceed to Polar Checkout
    </button>
    <p class="text-[11px] text-center text-slate-500">One-time per-version purchase via Polar. All sales final once delivered.</p>
</div>
                </div>
            </div>

            <div id="toast-container"></div>
        `;
    }

    bindChromeEvents();
    updateCartUI();
}

function bindChromeEvents() {
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartBackdrop = document.getElementById('cart-backdrop');
    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
            document.getElementById('menu-icon-open').classList.toggle('hidden');
            document.getElementById('menu-icon-close').classList.toggle('hidden');
        });
    }

    const navSearchBtn = document.getElementById('nav-search-btn');
    if (navSearchBtn) {
        navSearchBtn.addEventListener('click', navigateToThemeSearch);
    }

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            navigateToThemeSearch();
        }
    });

    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const feedback = document.getElementById('newsletter-feedback');
            feedback.classList.remove('hidden', 'text-emerald-400', 'text-rose-400');

            if (emailInput.value.includes('@')) {
                feedback.textContent = 'Subscribed! We will notify you about new Sphinx theme releases.';
                feedback.classList.add('text-emerald-400');
                emailInput.value = '';
            } else {
                feedback.textContent = 'Please enter a valid email address.';
                feedback.classList.add('text-rose-400');
            }
        });
    }
}

function navigateToThemeSearch() {
    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => searchInput.focus(), 350);
    } else {
        window.location.href = `${getBasePath()}pages/themes.html`;
    }
}

function renderThemeCards(containerId, themeList) {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    grid.innerHTML = themeList.map(theme => {
        const isAvailable = theme.available !== false;
        const installText = theme.installCmd || (theme.wheelFile ? `pip install ${theme.wheelFile}` : `pip install ${theme.name}`);
        const actionLabel = !isAvailable ? 'Disabled' : (theme.polarUrl ? 'Buy on Polar' : 'Add to Cart');

        const hasPrice = typeof theme.price === 'number' && !Number.isNaN(theme.price);
        const priceBadge = !isAvailable
            ? `<span class="text-xs font-semibold text-slate-400">Unavailable</span>`
            : hasPrice
                ? `<span class="font-extrabold text-lg text-slate-900">${formatPrice(theme.price)}</span>`
                : `<span class="text-xs font-semibold text-slate-500">Polar Checkout</span>`;

        const cardClasses = isAvailable
            ? 'bg-white border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200'
            : 'bg-slate-100/90 border-slate-200/70 shadow-none opacity-40 grayscale contrast-75 select-none cursor-not-allowed';

        const contentClasses = isAvailable ? '' : 'pointer-events-none';

        return `
        <article aria-disabled="${!isAvailable}" class="group rounded-2xl border overflow-hidden transition-all flex flex-col ${cardClasses}">
            <div class="relative h-44 bg-gradient-to-br ${theme.previewBg} p-4 border-b border-slate-200/80 overflow-hidden ${contentClasses} ${isAvailable ? 'cursor-pointer' : ''}" ${isAvailable ? `onclick="openPreviewModal('${theme.id}')"` : ''}>
                <span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isAvailable ? theme.badgeColor : 'bg-slate-600 text-white'} shadow-sm">${isAvailable ? theme.badge : 'Disabled'}</span>
                <div class="h-full rounded-lg border ${theme.previewDark ? 'border-slate-700 bg-slate-900/90 text-slate-200' : 'border-slate-200 bg-white/95 text-slate-800'} shadow-md flex flex-col overflow-hidden ${isAvailable ? 'transform group-hover:-translate-y-1 transition-transform duration-300' : ''}">
                    <div class="px-2.5 py-1.5 border-b ${theme.previewDark ? 'border-slate-700 bg-slate-800' : 'border-slate-100 bg-slate-50'} flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                        <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span class="ml-1 text-[9px] font-mono opacity-60 truncate">${theme.name}</span>
                    </div>
                    <div class="flex-1 grid grid-cols-12 p-2.5 gap-2">
                        <div class="col-span-3 space-y-1.5">
                            <div class="h-1.5 rounded-full w-full" style="background:${theme.accent}"></div>
                            <div class="h-1.5 rounded-full w-3/4 ${theme.previewDark ? 'bg-slate-700' : 'bg-slate-200'}"></div>
                            <div class="h-1.5 rounded-full w-5/6 ${theme.previewDark ? 'bg-slate-700' : 'bg-slate-200'}"></div>
                            <div class="h-1.5 rounded-full w-2/3 ${theme.previewDark ? 'bg-slate-700' : 'bg-slate-200'}"></div>
                        </div>
                        <div class="col-span-9 space-y-2">
                            <div class="h-2.5 rounded w-1/2 ${theme.previewDark ? 'bg-slate-200' : 'bg-slate-800'}"></div>
                            <div class="h-1.5 rounded w-full ${theme.previewDark ? 'bg-slate-700' : 'bg-slate-200'}"></div>
                            <div class="h-1.5 rounded w-5/6 ${theme.previewDark ? 'bg-slate-700' : 'bg-slate-200'}"></div>
                            <div class="h-10 rounded-md ${theme.previewDark ? 'bg-slate-950 border border-slate-700' : 'bg-slate-900'} p-1.5 flex items-center">
                                <span class="font-mono text-[8px] text-emerald-400 truncate">$ ${installText}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="p-5 flex-1 flex flex-col ${contentClasses}">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <h3 class="font-mono font-bold text-sm sm:text-base text-slate-900 ${isAvailable ? 'group-hover:text-indigo-600 transition-colors' : ''}">${theme.name}</h3>
                        <p class="text-xs text-slate-500 font-medium">${theme.tagline}</p>
                    </div>
                    ${priceBadge}
                </div>
                <p class="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">${theme.description}</p>

                <div class="mt-4 flex items-center justify-between text-xs">
                    <span class="flex items-center gap-1 font-semibold text-amber-500">
                        ★ ${theme.rating.toFixed(1)} <span class="text-slate-400 font-normal">(${theme.reviews})</span>
                    </span>
                    <div class="flex gap-1.5">
                        ${theme.categories.slice(0, 2).map(cat => `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium capitalize">${cat.replace('-', ' ')}</span>`).join('')}
                    </div>
                </div>

                <div class="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                    <button
                        ${isAvailable ? `onclick="openPreviewModal('${theme.id}')"` : 'disabled tabindex="-1" aria-disabled="true"'}
                        class="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold transition-colors ${isAvailable ? 'hover:bg-slate-50' : 'opacity-50 cursor-not-allowed'}"
                    >
                        Live Preview
                    </button>
                    <button
                        ${isAvailable ? `onclick="buyOrAddTheme('${theme.id}', 'unlimited')"` : 'disabled tabindex="-1" aria-disabled="true"'}
                        class="px-3 py-2.5 rounded-xl text-white text-xs font-semibold shadow-sm transition-colors ${isAvailable ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-400 cursor-not-allowed'}"
                    >
                        ${actionLabel}
                    </button>
                </div>
            </div>
        </article>
        `;
    }).join('');
}

function openPreviewModal(themeId) {
    activePreviewTheme = THEMES.find(t => t.id === themeId);
    if (!activePreviewTheme || activePreviewTheme.available === false) return;

    isPreviewDark = activePreviewTheme.previewDark;
    document.getElementById('modal-title').textContent = activePreviewTheme.name;
    document.getElementById('modal-subtitle').textContent = activePreviewTheme.demoUrl
        ? `${activePreviewTheme.tagline} — Live Documentation Preview`
        : `${activePreviewTheme.tagline} — Interactive Documentation Preview`;

    const frameWrap = document.getElementById('modal-live-frame-wrap');
    const frameEl = document.getElementById('modal-live-frame');
    const docsCanvas = document.getElementById('modal-docs-canvas');
    const modeToggle = document.getElementById('preview-mode-toggle');
    const fullscreenLink = document.getElementById('modal-fullscreen-link');

    if (activePreviewTheme.demoUrl) {
        frameEl.src = activePreviewTheme.demoUrl;
        frameWrap.classList.remove('hidden');
        docsCanvas.classList.add('hidden');
        modeToggle.classList.add('hidden');
        fullscreenLink.href = activePreviewTheme.demoUrl;
        fullscreenLink.classList.remove('hidden');
    } else {
        frameEl.src = '';
        frameWrap.classList.add('hidden');
        docsCanvas.classList.remove('hidden');
        modeToggle.classList.remove('hidden');
        fullscreenLink.classList.add('hidden');
    }

    document.getElementById('modal-preview-name').textContent = activePreviewTheme.name;
    document.getElementById('modal-preview-desc').textContent = activePreviewTheme.description;
    document.getElementById('modal-pip-cmd').textContent =
        activePreviewTheme.installCmd ||
        (activePreviewTheme.wheelFile
            ? `pip install ${activePreviewTheme.wheelFile}`
            : `pip install ${activePreviewTheme.name}`);

    document.getElementById('modal-license-select').value = 'unlimited';

    const addBtn = document.getElementById('modal-add-btn');
    addBtn.textContent = activePreviewTheme.polarUrl ? 'Buy on Polar' : 'Add to Cart';

    document.getElementById('modal-features').innerHTML = activePreviewTheme.features.map(f => `
        <li class="flex items-center gap-2">
            <svg class="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
            <span>${f}</span>
        </li>
    `).join('');

    addBtn.onclick = () => {
        const license = document.getElementById('modal-license-select').value || 'unlimited';
        buyOrAddTheme(activePreviewTheme.id, license);
        closePreviewModal();
    };

    applyPreviewMode();
    updateModalPrice();

    const modal = document.getElementById('preview-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    const frameEl = document.getElementById('modal-live-frame');
    if (frameEl) frameEl.src = '';
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function togglePreviewTheme() {
    isPreviewDark = !isPreviewDark;
    applyPreviewMode();
}

function applyPreviewMode() {
    const canvas = document.getElementById('modal-docs-canvas');
    const topbar = document.getElementById('modal-docs-topbar');
    const sidebar = document.getElementById('modal-docs-sidebar');
    const icon = document.getElementById('preview-mode-icon');
    const label = document.getElementById('preview-mode-label');
    if (!canvas || !topbar || !sidebar || !icon || !label) return;

    if (isPreviewDark) {
        canvas.className = 'rounded-xl border border-slate-700 overflow-hidden transition-colors duration-300 bg-slate-900 text-slate-100';
        topbar.className = 'px-4 py-2.5 bg-slate-800 border-b border-slate-700 flex items-center justify-between text-xs';
        sidebar.className = 'md:col-span-3 p-4 border-b md:border-b-0 md:border-r border-slate-700 bg-slate-950/60 space-y-2 text-xs';
        icon.textContent = '☀️';
        label.textContent = 'Light Preview';
    } else {
        canvas.className = 'rounded-xl border border-slate-200 overflow-hidden transition-colors duration-300 bg-white text-slate-900';
        topbar.className = 'px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs';
        sidebar.className = 'md:col-span-3 p-4 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50 space-y-2 text-xs';
        icon.textContent = '🌙';
        label.textContent = 'Dark Preview';
    }
}

function updateModalPrice() {
    if (!activePreviewTheme) return;
    const license = document.getElementById('modal-license-select').value || 'unlimited';
    const price = calculateItemPrice(activePreviewTheme.price, license);
    document.getElementById('modal-price').textContent = formatPrice(price);
}

function copyModalCommand() {
    const cmd = document.getElementById('modal-pip-cmd').textContent;
    copyText(cmd, 'Install command copied!');
}

function buyOrAddTheme(themeId, licenseKey = 'unlimited') {
    const theme = THEMES.find(t => t.id === themeId);
    if (!theme || theme.available === false) return;

    if (theme.polarUrl) {
        window.open(theme.polarUrl, '_blank', 'noopener,noreferrer');
        showToast(`Opening Polar checkout for ${theme.name}`);
        return;
    }

    addToCart(themeId, licenseKey);
}

function addToCart(themeId, licenseKey = 'unlimited') {
    const theme = THEMES.find(t => t.id === themeId);
    if (!theme) return;

    const existing = cart.find(item => item.id === themeId);
    if (existing) {
        existing.license = 'unlimited';
        showToast(`${theme.name} is already in your cart (${LICENSE_LABEL})`);
    } else {
        cart.push({ id: theme.id, name: theme.name, basePrice: theme.price, license: 'unlimited' });
        showToast(`Added ${theme.name} to your cart`);
    }
    saveCartToStorage();
    updateCartUI();
    openCart();
}

function removeFromCart(themeId) {
    cart = cart.filter(item => item.id !== themeId);
    saveCartToStorage();
    updateCartUI();
}

function getCartBundleSummary() {
    const ids = [...new Set(cart.map(item => item.id))].sort();
    const count = ids.length;
    const subtotal = Number(
        cart.reduce((sum, item) => sum + (Number(item.basePrice) || 0), 0).toFixed(2)
    );

    const codes = typeof DISCOUNT_CODES === 'object' && DISCOUNT_CODES ? DISCOUNT_CODES : {};
    const discountMeta = count >= 3
        ? (codes[3] || { code: 'KHM153S', percent: 15, label: '15% off' })
        : count === 2
            ? (codes[2] || { code: 'KHM102S', percent: 10, label: '10% off' })
            : null;

    const discountPercent = discountMeta ? discountMeta.percent : 0;
    const discountAmount = Number((subtotal * (discountPercent / 100)).toFixed(2));
    const total = Number((subtotal - discountAmount).toFixed(2));
    const key = ids.join('+');
    const links = typeof BUNDLE_LINKS === 'object' && BUNDLE_LINKS ? BUNDLE_LINKS : {};
    const polarUrl = links[key] || '';

    return { ids, count, subtotal, discountMeta, discountPercent, discountAmount, total, key, polarUrl };
}

function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const container = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (!badge || !container || !subtotalEl || !checkoutBtn) return;

    badge.textContent = cart.length;
    badge.classList.add('scale-125');
    setTimeout(() => badge.classList.remove('scale-125'), 180);

    if (cart.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12 text-slate-400">
                    <svg class="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                    <p class="text-sm font-medium text-slate-600">Your cart is empty</p>
                    <p class="text-xs mt-1">Explore mohtat-sphinx-theme, hamza-sphinx-theme &amp; kabul-sphinx-theme.</p>
                </div>
            `;
            subtotalEl.textContent = '$0';
            const discountRow = document.getElementById('cart-discount-row');
            const totalEl = document.getElementById('cart-total');
            const bannerEl = document.getElementById('cart-discount-banner');
            discountRow?.classList.add('hidden');
            discountRow?.classList.remove('flex');
            bannerEl?.classList.add('hidden');
            if (totalEl) totalEl.textContent = '$0';
            checkoutBtn.disabled = true;
            return;
        }

    checkoutBtn.disabled = false;
    let subtotal = 0;

    container.innerHTML = cart.map(item => {
        const itemPrice = calculateItemPrice(item.basePrice, item.license || 'unlimited');
        const numericPrice = typeof itemPrice === 'number' ? itemPrice : 0;
        subtotal = Number((subtotal + numericPrice).toFixed(2));
        return `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <div class="font-mono font-bold text-sm text-slate-900">${item.name}</div>
                        <div class="text-xs text-slate-500">Polar Wheel Download (.whl) · One-time per version</div>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-slate-400 hover:text-rose-500 transition-colors" aria-label="Remove item">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
                <div class="flex items-center justify-between gap-3">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium">${LICENSE_LABEL}</span>
                    <span class="font-extrabold text-slate-900 text-sm">${formatPrice(itemPrice)}</span>
                </div>
            </div>
        `;
    }).join('');

    subtotalEl.textContent = formatPrice(subtotal);
    const summary = getCartBundleSummary();
        const discountRow = document.getElementById('cart-discount-row');
        const discountLabel = document.getElementById('cart-discount-label');
        const discountAmountEl = document.getElementById('cart-discount-amount');
        const totalEl = document.getElementById('cart-total');
        const bannerEl = document.getElementById('cart-discount-banner');

        subtotalEl.textContent = formatPrice(summary.subtotal);

        if (summary.discountMeta) {
            discountRow?.classList.remove('hidden');
            discountRow?.classList.add('flex');
            if (discountLabel) discountLabel.textContent = `Bundle Discount (${summary.discountPercent}% off)`;
            if (discountAmountEl) discountAmountEl.textContent = `-${formatPrice(summary.discountAmount)}`;
            if (totalEl) totalEl.textContent = formatPrice(summary.total);
            if (bannerEl) {
                bannerEl.classList.remove('hidden');
                bannerEl.innerHTML = `
                    <span>Use code <strong class="font-mono">${summary.discountMeta.code}</strong> at Polar checkout</span>
                    <button type="button" onclick="copyText('${summary.discountMeta.code}', 'Promo code copied!')" class="px-2 py-0.5 rounded bg-emerald-600 text-white font-semibold">Copy</button>
                `;
            }
        } else {
            discountRow?.classList.add('hidden');
            discountRow?.classList.remove('flex');
            if (totalEl) totalEl.textContent = formatPrice(summary.subtotal);
            if (bannerEl) {
                bannerEl.classList.remove('hidden');
                bannerEl.innerHTML = `<span>Add 1 more theme to unlock <strong>10% off</strong> (code <strong class="font-mono">KHM102S</strong>).</span>`;
            }
        }

}

function handleCheckout() {
    const summary = getCartBundleSummary();

    if (summary.polarUrl) {
        if (summary.discountMeta) {
            copyText(summary.discountMeta.code, `Copied ${summary.discountMeta.code} — paste at Polar checkout`);
        }
        window.open(summary.polarUrl, '_blank', 'noopener,noreferrer');
        showToast(`Opening Polar checkout (${summary.key})`);
        return;
    }

    const container = document.getElementById('cart-items');
    const total = document.getElementById('cart-subtotal').textContent;
    container.innerHTML = `
        <div class="text-center py-10 px-4 space-y-4">
            <div class="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
            </div>
            <h4 class="text-xl font-bold text-slate-900">Order Confirmed!</h4>
            <p class="text-sm text-slate-600">Thank you for your purchase of <strong>${total}</strong>. Your Polar receipt and <code>.whl</code> package download are ready.</p>
            <button onclick="resetAfterCheckout()" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">Continue Browsing</button>
        </div>
    `;
    document.getElementById('checkout-btn').disabled = true;
    cart = [];
    saveCartToStorage();
    document.getElementById('cart-badge').textContent = '0';
    document.getElementById('cart-subtotal').textContent = '$0';
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = '$0';
    const discountRow = document.getElementById('cart-discount-row');
    const bannerEl = document.getElementById('cart-discount-banner');
    discountRow?.classList.add('hidden');
    discountRow?.classList.remove('flex');
    bannerEl?.classList.add('hidden');
}

function resetAfterCheckout() {
    closeCart();
    updateCartUI();
}

function openCart() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.remove('hidden');
}

function closeCart() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.add('hidden');
}

function copyText(text, successMsg) {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    try {
        document.execCommand('copy');
        showToast(successMsg);
    } catch (err) {
        showToast('Could not copy command.');
    }
    document.body.removeChild(temp);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-slate-700 flex items-center gap-2 transition-all duration-300';
    toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span>${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
    }, 2600);
}
