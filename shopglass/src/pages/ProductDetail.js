/* ============================================================
   SHOPGLASS — Product Detail Page
   ============================================================ */
import { Store, formatPrice } from '../store.js';
import { renderStars, renderStockIndicator, renderProductCard, initProductCards } from '../components/ProductCard.js';

export async function renderProductDetailPage(container, params) {
  const product = Store.getProduct(params.id);

  if (!product) {
    container.innerHTML = `
      <div class="container" style="min-height: 60vh; display: flex; align-items: center; justify-content: center;">
        <div class="glass-panel p-8" style="text-align: center;">
          <span style="font-size: 3rem;">😕</span>
          <h2 class="headline-md mt-4">Product not found</h2>
          <a href="#/products" class="glass-btn glass-btn-primary mt-6">Browse Products</a>
        </div>
      </div>
    `;
    return;
  }

  const related = Store.getRelated(product.id);
  const isWishlisted = Store.isInWishlist(product.id);
  const savings = product.originalPrice - product.price;

  container.innerHTML = `
    <section class="product-detail">
      <div class="container">
        <!-- Breadcrumb -->
        <nav class="breadcrumb mb-6" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span class="breadcrumb-sep">›</span>
          <a href="#/products?category=${product.category}">${Store.getCategory(product.category)?.name || product.category}</a>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-current">${product.title}</span>
        </nav>

        <div class="product-detail-layout">
          <!-- Image Gallery -->
          <div class="product-gallery">
            <div class="product-main-image glass-panel" id="main-image-container">
              <img src="${product.images[0]}" alt="${product.title}" id="main-product-image" />
              ${product.discount > 0 ? `<span class="glass-badge glass-badge-sale" style="position:absolute; top: var(--space-4); left: var(--space-4);">${product.discount}% OFF</span>` : ''}
            </div>
          </div>

          <!-- Product Info -->
          <div class="product-info">
            <span class="product-brand-label">${product.brand}</span>
            <h1 class="headline-lg mt-2">${product.title}</h1>

            <!-- Rating -->
            <div class="product-rating mt-4">
              <div class="star-rating">${renderStars(product.rating)}</div>
              <span class="rating-value title-sm">${product.rating}</span>
              <span class="rating-count body-sm">(${product.reviewCount.toLocaleString()} ratings)</span>
            </div>

            <div class="glass-divider"></div>

            <!-- Price Block -->
            <div class="product-price-block">
              <div class="flex items-baseline gap-3">
                <span class="price-display">${formatPrice(product.price)}</span>
                ${product.discount > 0 ? `
                  <span class="price-original">${formatPrice(product.originalPrice)}</span>
                ` : ''}
              </div>
              ${savings > 0 ? `
                <div class="price-savings mt-2">
                  You save ${formatPrice(savings)} (${product.discount}%)
                </div>
              ` : ''}
              <p class="caption mt-1">Inclusive of all taxes</p>
            </div>

            <div class="glass-divider"></div>

            <!-- Stock -->
            <div class="mb-4">
              ${renderStockIndicator(product.stock)}
            </div>

            <!-- Quantity + Actions -->
            <div class="product-actions">
              <div class="quantity-selector glass-panel">
                <button class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                <span class="qty-value" id="qty-value">1</span>
                <button class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
              </div>

              <button class="glass-btn glass-btn-primary glass-btn-lg embossed flex-1" id="add-to-cart-btn" ${product.stock === 0 ? 'disabled' : ''}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>

              <button class="glass-btn ${isWishlisted ? 'glass-btn-danger' : 'glass-btn-secondary'} glass-btn-lg" id="wishlist-btn">
                ${isWishlisted ? '❤️ Wishlisted' : '🤍 Wishlist'}
              </button>
            </div>

            ${product.stock > 0 ? `
              <button class="glass-btn glass-btn-secondary glass-btn-lg mt-4" id="buy-now-btn" style="width: 100%; background: linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary)); color: white; border: none;">
                ⚡ Buy Now
              </button>
            ` : ''}

            <div class="glass-divider"></div>

            <!-- Seller Info -->
            <div class="seller-info glass-panel p-4">
              <div class="flex items-center gap-3">
                <div class="seller-avatar">🏪</div>
                <div>
                  <p class="label-lg">Sold by</p>
                  <p class="title-sm" style="color: var(--accent-primary);">${product.seller}</p>
                </div>
              </div>
            </div>

            <!-- Delivery Info -->
            <div class="delivery-info mt-4 glass-panel p-4">
              <div class="flex items-center gap-3">
                <span style="font-size: 1.5rem;">🚚</span>
                <div>
                  <p class="label-lg">Free Delivery</p>
                  <p class="caption">Estimated delivery: 3-5 business days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabs: Description, Specs, Reviews -->
        <div class="product-tabs mt-12">
          <div class="tab-nav glass-panel">
            <button class="tab-btn active" data-tab="description">Description</button>
            <button class="tab-btn" data-tab="specs">Specifications</button>
            <button class="tab-btn" data-tab="reviews">Reviews (${product.reviewCount.toLocaleString()})</button>
          </div>

          <div class="tab-content glass-panel p-6 mt-4" id="tab-content">
            <div class="tab-pane active" id="tab-description">
              <p class="body-lg" style="color: var(--text-secondary); line-height: 1.8;">${product.description}</p>
            </div>
            <div class="tab-pane" id="tab-specs" style="display:none;">
              <table class="specs-table">
                ${Object.entries(product.specs).map(([key, val]) => `
                  <tr>
                    <td class="label-lg" style="color: var(--text-tertiary); padding: var(--space-3) var(--space-4);">${key}</td>
                    <td class="body-md" style="padding: var(--space-3) var(--space-4);">${val}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
            <div class="tab-pane" id="tab-reviews" style="display:none;">
              <p class="body-md" style="color: var(--text-secondary);">Customer reviews will be available soon with Supabase integration.</p>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        ${related.length > 0 ? `
          <div class="related-products mt-16">
            <h2 class="headline-md mb-6">Related Products</h2>
            <div class="grid grid-4 product-grid">
              ${related.map(p => renderProductCard(p, { compact: true })).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>
  `;

  // ── Interactions ──
  let quantity = 1;

  document.getElementById('qty-minus')?.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById('qty-value').textContent = quantity;
    }
  });

  document.getElementById('qty-plus')?.addEventListener('click', () => {
    if (quantity < Math.min(product.stock, 10)) {
      quantity++;
      document.getElementById('qty-value').textContent = quantity;
    }
  });

  document.getElementById('add-to-cart-btn')?.addEventListener('click', () => {
    Store.addToCart(product.id, quantity);
    const btn = document.getElementById('add-to-cart-btn');
    btn.innerHTML = '✓ Added to Cart!';
    btn.style.background = 'var(--color-success)';
    setTimeout(() => {
      btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Add to Cart`;
      btn.style.background = '';
    }, 2000);
  });

  document.getElementById('buy-now-btn')?.addEventListener('click', () => {
    Store.addToCart(product.id, quantity);
    window.location.hash = '#/cart';
  });

  document.getElementById('wishlist-btn')?.addEventListener('click', () => {
    Store.toggleWishlist(product.id);
    const btn = document.getElementById('wishlist-btn');
    const isNow = Store.isInWishlist(product.id);
    btn.className = `glass-btn ${isNow ? 'glass-btn-danger' : 'glass-btn-secondary'} glass-btn-lg`;
    btn.innerHTML = isNow ? '❤️ Wishlisted' : '🤍 Wishlist';
  });

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => { p.style.display = 'none'; p.classList.remove('active'); });
      btn.classList.add('active');
      const pane = document.getElementById(`tab-${btn.dataset.tab}`);
      if (pane) {
        pane.style.display = 'block';
        pane.classList.add('active');
      }
    });
  });

  initProductCards();
}
