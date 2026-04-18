/* ============================================================
   SHOPGLASS — Main Application Entry Point
   ============================================================ */
import './styles/index.css';
import './styles/components.css';
import './styles/pages/home.css';
import './styles/pages/products.css';

import { router } from './router.js';
import { renderNavbar, initNavbar } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';
import { renderHomePage } from './pages/Home.js';
import { renderProductsPage } from './pages/Products.js';
import { renderProductDetailPage } from './pages/ProductDetail.js';
import { renderCartPage } from './pages/Cart.js';

// ── Build App Shell ──
function buildAppShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    ${renderNavbar()}
    <main class="page-content" id="page-content"></main>
    ${renderFooter()}
  `;
  initNavbar();
}

// ── Initialize Router ──
function initApp() {
  buildAppShell();

  router
    .setContainer('#page-content')
    .addRoute('/', async (container) => {
      await renderHomePage(container);
    })
    .addRoute('/products', async (container, params, query) => {
      await renderProductsPage(container, params, query);
    })
    .addRoute('/product/:id', async (container, params) => {
      await renderProductDetailPage(container, params);
    })
    .addRoute('/cart', async (container) => {
      await renderCartPage(container);
    })
    .addRoute('/wishlist', async (container) => {
      const { Store, formatPrice } = await import('./store.js');
      const { renderProductCard, initProductCards } = await import('./components/ProductCard.js');
      const wishlistIds = Store.getWishlist();
      const products = wishlistIds.map(id => Store.getProduct(id)).filter(Boolean);

      container.innerHTML = `
        <section style="padding: var(--space-8) 0 var(--space-16);">
          <div class="container">
            <h1 class="headline-lg mb-8">My Wishlist <span class="body-sm" style="color: var(--text-tertiary);">(${products.length} items)</span></h1>
            ${products.length > 0 ? `
              <div class="grid grid-4 product-grid">
                ${products.map(p => renderProductCard(p)).join('')}
              </div>
            ` : `
              <div class="empty-state glass-panel p-8" style="text-align: center; max-width: 500px; margin: 0 auto;">
                <span style="font-size: 4rem;">💝</span>
                <h3 class="headline-sm mt-4">Your wishlist is empty</h3>
                <p class="body-md mt-2" style="color: var(--text-secondary);">Save items you love for later!</p>
                <a href="#/products" class="glass-btn glass-btn-primary glass-btn-lg mt-6">Explore Products</a>
              </div>
            `}
          </div>
        </section>
      `;
      initProductCards();
    })
    .addRoute('/checkout', async (container) => {
      const { Store, formatPrice } = await import('./store.js');
      const total = Store.getCartTotal();

      container.innerHTML = `
        <section style="padding: var(--space-8) 0 var(--space-16);">
          <div class="container container-md">
            <h1 class="headline-lg mb-8">Checkout</h1>
            <div class="glass-panel p-8" style="border-radius: var(--radius-2xl);">
              <div style="text-align: center;">
                <span style="font-size: 3rem;">🔒</span>
                <h3 class="headline-sm mt-4">Secure Checkout</h3>
                <p class="body-md mt-2" style="color: var(--text-secondary);">
                  Payment integration with Razorpay coming soon.<br/>
                  Your order total: <strong class="text-gradient">${formatPrice(total)}</strong>
                </p>

                <div class="glass-panel p-6 mt-8" style="border-radius: var(--radius-xl); text-align: left;">
                  <h4 class="title-md mb-4">Delivery Address</h4>
                  <div class="flex flex-col gap-4">
                    <input class="glass-input" placeholder="Full Name" />
                    <input class="glass-input" placeholder="Phone Number" />
                    <input class="glass-input" placeholder="Address Line 1" />
                    <input class="glass-input" placeholder="Address Line 2" />
                    <div class="flex gap-4">
                      <input class="glass-input" placeholder="City" />
                      <input class="glass-input" placeholder="State" />
                      <input class="glass-input" placeholder="Pincode" style="max-width: 120px;" />
                    </div>
                  </div>
                </div>

                <button class="glass-btn glass-btn-primary glass-btn-lg embossed mt-8" style="width: 100%; max-width: 400px; background: linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary)); border: none;">
                  ⚡ Pay ${formatPrice(total)}
                </button>
                <p class="caption mt-4">Powered by Razorpay • 100% Secure</p>
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .addRoute('/account', async (container) => {
      container.innerHTML = `
        <section style="padding: var(--space-8) 0 var(--space-16);">
          <div class="container container-sm">
            <h1 class="headline-lg mb-8">My Account</h1>
            <div class="glass-panel p-8" style="border-radius: var(--radius-2xl);">
              <div style="text-align: center;">
                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary)); border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; margin: 0 auto; font-size: 2rem;">
                  👤
                </div>
                <h3 class="headline-sm mt-4">Welcome to ShopGlass</h3>
                <p class="body-md mt-2" style="color: var(--text-secondary);">Sign in to access your orders, wishlist, and profile.</p>

                <div class="flex flex-col gap-4 mt-8" style="max-width: 360px; margin: 0 auto;">
                  <input class="glass-input" type="email" placeholder="Email address" />
                  <input class="glass-input" type="password" placeholder="Password" />
                  <button class="glass-btn glass-btn-primary glass-btn-lg embossed" style="width: 100%;">
                    Sign In
                  </button>
                  <div class="glass-divider"></div>
                  <button class="glass-btn glass-btn-secondary glass-btn-lg" style="width: 100%;">
                    🔵 Continue with Google
                  </button>
                  <p class="caption mt-2">
                    Don't have an account? <a href="#/register" style="color: var(--accent-primary);">Create one</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .start();
}

// ── Boot ──
let initialized = false;
function boot() {
  if (initialized) return;
  initialized = true;
  initApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
