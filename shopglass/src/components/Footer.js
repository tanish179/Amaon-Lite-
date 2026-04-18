/* ============================================================
   SHOPGLASS — Footer Component
   ============================================================ */

export function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="navbar-logo" style="display:inline-flex;">
              <span class="logo-icon">◆</span>
              <span class="logo-text">Shop<span class="text-gradient">Glass</span></span>
            </div>
            <p class="footer-desc mt-4">
              India's premium glassmorphic marketplace. Discover, compare, and purchase with an experience that rivals the best. Built for sellers and buyers who demand excellence.
            </p>
          </div>

          <div>
            <h4 class="footer-title">Shop</h4>
            <div class="footer-links">
              <a href="#/products?category=electronics">Electronics</a>
              <a href="#/products?category=fashion">Fashion</a>
              <a href="#/products?category=home-kitchen">Home & Kitchen</a>
              <a href="#/products?category=books">Books</a>
              <a href="#/products?category=beauty">Beauty & Health</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Account</h4>
            <div class="footer-links">
              <a href="#/account">My Account</a>
              <a href="#/orders">My Orders</a>
              <a href="#/wishlist">Wishlist</a>
              <a href="#/cart">Shopping Cart</a>
              <a href="#/seller">Become a Seller</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Company</h4>
            <div class="footer-links">
              <a href="#/about">About ShopGlass</a>
              <a href="#/contact">Contact Us</a>
              <a href="#/privacy">Privacy Policy</a>
              <a href="#/terms">Terms of Service</a>
              <a href="#/help">Help Center</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 ShopGlass by LogicLinks. All rights reserved.</span>
          <div class="footer-social">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">🔗</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
