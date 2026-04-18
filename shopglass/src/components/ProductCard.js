/* ============================================================
   SHOPGLASS — ProductCard Component
   ============================================================ */
import { Store, formatPrice } from '../store.js';

export function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<span class="star filled">★</span>';
    } else if (i - 0.5 <= rating) {
      stars += '<span class="star half">★</span>';
    } else {
      stars += '<span class="star">★</span>';
    }
  }
  return stars;
}

export function renderStockIndicator(stock) {
  if (stock === 0) {
    return `<div class="stock-indicator stock-out"><span class="stock-dot"></span>Out of Stock</div>`;
  } else if (stock <= 5) {
    return `<div class="stock-indicator stock-low"><span class="stock-dot"></span>Only ${stock} left!</div>`;
  } else {
    return `<div class="stock-indicator stock-in"><span class="stock-dot"></span>In Stock</div>`;
  }
}

export function renderProductCard(product, options = {}) {
  const { compact = false } = options;
  const isWishlisted = Store.isInWishlist(product.id);

  return `
    <div class="product-card paper-texture stitched-corners" data-product-id="${product.id}">
      <div class="product-card-image">
        <img src="${product.images[0]}" alt="${product.title}" loading="lazy" />
        
        <div class="product-card-badges">
          ${product.discount > 0 ? `<span class="glass-badge glass-badge-sale">${product.discount}% OFF</span>` : ''}
          ${product.tags.includes('new') ? `<span class="glass-badge glass-badge-info">NEW</span>` : ''}
          ${product.tags.includes('bestseller') ? `<span class="glass-badge glass-badge-primary">BESTSELLER</span>` : ''}
        </div>

        <button 
          class="product-card-wishlist ${isWishlisted ? 'active' : ''}" 
          data-wishlist-toggle="${product.id}"
          aria-label="Toggle wishlist"
        >
          ${isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>

      <div class="product-card-body">
        <div class="product-card-brand">${product.brand}</div>
        <h3 class="product-card-title">
          <a href="#/product/${product.id}" style="color: inherit; text-decoration: none;">${product.title}</a>
        </h3>

        <div class="product-card-rating">
          <div class="star-rating">${renderStars(product.rating)}</div>
          <span class="rating-count">(${product.reviewCount.toLocaleString()})</span>
        </div>

        <div class="product-card-price">
          <span class="current">${formatPrice(product.price)}</span>
          ${product.discount > 0 ? `
            <span class="original">${formatPrice(product.originalPrice)}</span>
            <span class="discount">${product.discount}% off</span>
          ` : ''}
        </div>

        ${!compact ? `
          <div class="product-card-actions">
            <button class="glass-btn glass-btn-primary" data-add-to-cart="${product.id}" ${product.stock === 0 ? 'disabled' : ''}>
              ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function initProductCards() {
  // Wishlist toggles
  document.querySelectorAll('[data-wishlist-toggle]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = Number(btn.dataset.wishlistToggle);
      Store.toggleWishlist(id);
      const isNow = Store.isInWishlist(id);
      btn.classList.toggle('active', isNow);
      btn.innerHTML = isNow ? '❤️' : '🤍';
    });
  });

  // Add to cart buttons
  document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = Number(btn.dataset.addToCart);
      Store.addToCart(id);
      
      // Button feedback animation
      const original = btn.innerHTML;
      btn.innerHTML = '✓ Added!';
      btn.style.background = 'var(--color-success)';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
      }, 1500);
    });
  });

  // Card click navigation
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      const id = card.dataset.productId;
      window.location.hash = `#/product/${id}`;
    });
  });
}
