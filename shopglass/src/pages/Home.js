/* ============================================================
   SHOPGLASS — Home Page
   ============================================================ */
import { Store, formatPrice } from '../store.js';
import { renderProductCard, initProductCards } from '../components/ProductCard.js';

export async function renderHomePage(container) {
  const featured = Store.getFeatured();
  const trending = Store.getTrending();
  const bestsellers = Store.getBestsellers();
  const categories = Store.getCategories();

  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero" id="hero-section">
      <div class="hero-bg">
        <div class="hero-orb hero-orb-1"></div>
        <div class="hero-orb hero-orb-2"></div>
        <div class="hero-orb hero-orb-3"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <span class="glass-badge glass-badge-primary mb-4" style="display:inline-flex;">✨ Premium Shopping Experience</span>
            <h1 class="display-lg">
              Shop Through <br/>
              <span class="text-gradient">Glass</span>
            </h1>
            <p class="body-lg mt-4" style="color: var(--text-secondary); max-width: 520px;">
              Discover a curated marketplace with stunning glassmorphism design. Premium products, seamless checkout, and an experience that sets new standards.
            </p>
            <div class="hero-actions mt-8">
              <a href="#/products" class="glass-btn glass-btn-primary glass-btn-lg embossed">
                Explore Products
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#/products?tag=trending" class="glass-btn glass-btn-secondary glass-btn-lg">
                🔥 Trending Now
              </a>
            </div>
            <div class="hero-stats mt-8">
              <div class="hero-stat">
                <span class="hero-stat-value headline-md text-gradient">12K+</span>
                <span class="hero-stat-label">Products</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-value headline-md text-gradient">5K+</span>
                <span class="hero-stat-label">Sellers</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-value headline-md text-gradient">50K+</span>
                <span class="hero-stat-label">Happy Buyers</span>
              </div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-card-stack">
              ${featured.slice(0, 3).map((p, i) => `
                <div class="hero-float-card glass-card" style="--float-delay: ${i * 0.3}s; --float-offset: ${i * 30}px;">
                  <img src="${p.images[0]}" alt="${p.title}" />
                  <div class="hero-float-info">
                    <span class="label-sm">${p.brand}</span>
                    <span class="title-sm">${formatPrice(p.price)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Grid -->
    <section class="section" id="categories-section">
      <div class="container">
        <div class="section-header">
          <h2 class="headline-lg">Shop by Category</h2>
          <a href="#/products" class="glass-btn glass-btn-ghost">View All →</a>
        </div>
        <div class="category-grid">
          ${categories.map(cat => `
            <a href="#/products?category=${cat.slug}" class="category-card glass-card">
              <span class="category-icon">${cat.icon}</span>
              <span class="category-name">${cat.name}</span>
              <span class="category-count">${cat.count.toLocaleString()} items</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" id="featured-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="headline-lg">Featured Products</h2>
            <p class="body-sm mt-2" style="color: var(--text-secondary);">Handpicked premium selections for you</p>
          </div>
          <a href="#/products?tag=featured" class="glass-btn glass-btn-ghost">See All →</a>
        </div>
        <div class="grid grid-4 product-grid">
          ${featured.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="section" id="promo-section">
      <div class="container">
        <div class="promo-banner glass-panel">
          <div class="promo-content">
            <span class="glass-badge glass-badge-sale">LIMITED TIME</span>
            <h2 class="display-sm mt-4">Up to 50% Off</h2>
            <p class="body-lg mt-2" style="color: var(--text-secondary);">
              Massive deals on electronics, fashion, and more. Don't miss out!
            </p>
            <a href="#/products?sort=popular" class="glass-btn glass-btn-primary glass-btn-lg mt-6 embossed">
              Shop Deals
            </a>
          </div>
          <div class="promo-visual">
            <div class="promo-glow"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending Now -->
    <section class="section" id="trending-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="headline-lg">🔥 Trending Now</h2>
            <p class="body-sm mt-2" style="color: var(--text-secondary);">What everyone's buying right now</p>
          </div>
          <a href="#/products?tag=trending" class="glass-btn glass-btn-ghost">See All →</a>
        </div>
        <div class="grid grid-4 product-grid">
          ${trending.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Bestsellers -->
    <section class="section" id="bestsellers-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="headline-lg">⭐ Bestsellers</h2>
            <p class="body-sm mt-2" style="color: var(--text-secondary);">Top-rated products loved by thousands</p>
          </div>
          <a href="#/products?tag=bestseller" class="glass-btn glass-btn-ghost">See All →</a>
        </div>
        <div class="grid grid-4 product-grid">
          ${bestsellers.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Trust Bar -->
    <section class="section" id="trust-section">
      <div class="container">
        <div class="trust-grid">
          <div class="trust-item glass-panel p-6">
            <span class="trust-icon">🚚</span>
            <h4 class="title-sm mt-2">Free Delivery</h4>
            <p class="caption mt-1">On orders above ₹499</p>
          </div>
          <div class="trust-item glass-panel p-6">
            <span class="trust-icon">🔄</span>
            <h4 class="title-sm mt-2">Easy Returns</h4>
            <p class="caption mt-1">7-day return policy</p>
          </div>
          <div class="trust-item glass-panel p-6">
            <span class="trust-icon">🔒</span>
            <h4 class="title-sm mt-2">Secure Payment</h4>
            <p class="caption mt-1">100% secure checkout</p>
          </div>
          <div class="trust-item glass-panel p-6">
            <span class="trust-icon">💬</span>
            <h4 class="title-sm mt-2">24/7 Support</h4>
            <p class="caption mt-1">Always here to help</p>
          </div>
        </div>
      </div>
    </section>
  `;

  // Initialize interactive components
  initProductCards();
}
