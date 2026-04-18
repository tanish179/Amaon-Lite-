/* ============================================================
   SHOPGLASS — Cart Page
   ============================================================ */
import { Store, formatPrice } from '../store.js';

export async function renderCartPage(container) {
  const cartItems = Store.getCart();
  const cartTotal = Store.getCartTotal();
  const cartSavings = Store.getCartSavings();

  if (cartItems.length === 0) {
    container.innerHTML = `
      <section class="cart-page">
        <div class="container" style="min-height: 60vh;">
          <h1 class="headline-lg mb-8">Shopping Cart</h1>
          <div class="empty-state glass-panel p-8" style="text-align: center; max-width: 500px; margin: 0 auto;">
            <span style="font-size: 4rem;">🛒</span>
            <h3 class="headline-sm mt-4">Your cart is empty</h3>
            <p class="body-md mt-2" style="color: var(--text-secondary);">Looks like you haven't added anything to your cart yet.</p>
            <a href="#/products" class="glass-btn glass-btn-primary glass-btn-lg mt-6">Start Shopping</a>
          </div>
        </div>
      </section>
    `;
    return;
  }

  container.innerHTML = `
    <section class="cart-page">
      <div class="container">
        <h1 class="headline-lg mb-8">Shopping Cart <span class="body-sm" style="color: var(--text-tertiary);">(${Store.getCartCount()} items)</span></h1>

        <div class="cart-layout">
          <!-- Cart Items -->
          <div class="cart-items">
            ${cartItems.map(item => {
              const product = Store.getProduct(item.productId);
              if (!product) return '';
              const itemTotal = product.price * item.quantity;
              const itemSavings = (product.originalPrice - product.price) * item.quantity;

              return `
                <div class="cart-item glass-panel" data-cart-item="${product.id}">
                  <a href="#/product/${product.id}" class="cart-item-image">
                    <img src="${product.images[0]}" alt="${product.title}" />
                  </a>
                  <div class="cart-item-info">
                    <div class="cart-item-header">
                      <div>
                        <span class="product-card-brand">${product.brand}</span>
                        <h3 class="title-md">
                          <a href="#/product/${product.id}" style="color: inherit; text-decoration: none;">${product.title}</a>
                        </h3>
                      </div>
                      <button class="cart-remove-btn" data-remove-from-cart="${product.id}" title="Remove item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>

                    <div class="cart-item-meta mt-2">
                      <span class="body-sm" style="color: var(--text-secondary);">Sold by ${product.seller}</span>
                    </div>

                    <div class="cart-item-bottom mt-4">
                      <div class="quantity-selector glass-panel">
                        <button class="qty-btn" data-qty-minus="${product.id}">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" data-qty-plus="${product.id}">+</button>
                      </div>
                      <div class="cart-item-price">
                        <span class="title-lg">${formatPrice(itemTotal)}</span>
                        ${itemSavings > 0 ? `<span class="price-savings">Saved ${formatPrice(itemSavings)}</span>` : ''}
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Order Summary -->
          <div class="cart-summary">
            <div class="glass-panel p-6 cart-summary-card">
              <h3 class="title-lg mb-4">Order Summary</h3>

              <div class="summary-row">
                <span class="body-md" style="color: var(--text-secondary);">Subtotal (${Store.getCartCount()} items)</span>
                <span class="title-sm">${formatPrice(cartTotal)}</span>
              </div>

              ${cartSavings > 0 ? `
                <div class="summary-row">
                  <span class="body-md" style="color: var(--color-success);">Discount</span>
                  <span class="title-sm" style="color: var(--color-success);">-${formatPrice(cartSavings)}</span>
                </div>
              ` : ''}

              <div class="summary-row">
                <span class="body-md" style="color: var(--text-secondary);">Delivery</span>
                <span class="title-sm" style="color: var(--color-success);">${cartTotal >= 499 ? 'FREE' : formatPrice(49)}</span>
              </div>

              <div class="glass-divider"></div>

              <div class="summary-row summary-total">
                <span class="title-lg">Total</span>
                <span class="headline-md text-gradient">${formatPrice(cartTotal + (cartTotal < 499 ? 49 : 0))}</span>
              </div>

              ${cartSavings > 0 ? `
                <div class="savings-banner glass-badge glass-badge-success mt-4" style="width: 100%; justify-content: center; padding: var(--space-3);">
                  🎉 You're saving ${formatPrice(cartSavings)} on this order!
                </div>
              ` : ''}

              <button class="glass-btn glass-btn-primary glass-btn-lg embossed mt-6" style="width: 100%;" id="checkout-btn">
                Proceed to Checkout
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>

              <a href="#/products" class="glass-btn glass-btn-ghost mt-2" style="width: 100%; text-align: center;">
                Continue Shopping
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // ── Cart Interactions ──
  // Remove items
  document.querySelectorAll('[data-remove-from-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.removeFromCart);
      Store.removeFromCart(id);
      renderCartPage(container);
    });
  });

  // Quantity adjustments
  document.querySelectorAll('[data-qty-minus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.qtyMinus);
      const item = Store.getCart().find(i => i.productId === id);
      if (item && item.quantity > 1) {
        Store.updateCartQuantity(id, item.quantity - 1);
        renderCartPage(container);
      }
    });
  });

  document.querySelectorAll('[data-qty-plus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.qtyPlus);
      const item = Store.getCart().find(i => i.productId === id);
      const product = Store.getProduct(id);
      if (item && product && item.quantity < Math.min(product.stock, 10)) {
        Store.updateCartQuantity(id, item.quantity + 1);
        renderCartPage(container);
      }
    });
  });

  // Checkout
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    window.location.hash = '#/checkout';
  });
}
