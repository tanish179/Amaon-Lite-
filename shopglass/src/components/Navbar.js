/* ============================================================
   SHOPGLASS — Navbar Component
   ============================================================ */
import { Store } from '../store.js';

export function renderNavbar() {
  const cartCount = Store.getCartCount();
  
  return `
    <nav class="navbar leather-texture" id="main-navbar">
      <div class="navbar-inner container">
        <!-- Logo -->
        <a href="#/" class="navbar-logo" id="nav-logo">
          <span class="logo-icon">◆</span>
          <span class="logo-text">Shop<span class="text-gradient">Glass</span></span>
        </a>

        <!-- Search Bar -->
        <div class="navbar-search" id="nav-search">
          <div class="search-wrapper glass-panel">
            <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              class="search-input" 
              id="search-input"
              placeholder="Search for products, brands, and more..." 
              autocomplete="off"
            />
            <button class="search-btn glass-btn glass-btn-primary glass-btn-sm" id="search-btn">
              Search
            </button>
          </div>
          <div class="search-suggestions hidden" id="search-suggestions"></div>
        </div>

        <!-- Nav Actions -->
        <div class="navbar-actions">
          <a href="#/wishlist" class="nav-action-btn" id="nav-wishlist" title="Wishlist">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span class="nav-action-label hide-mobile">Wishlist</span>
          </a>

          <a href="#/cart" class="nav-action-btn nav-cart-btn" id="nav-cart" title="Cart">
            <div class="cart-icon-wrapper">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              ${cartCount > 0 ? `<span class="cart-badge" id="cart-badge">${cartCount}</span>` : ''}
            </div>
            <span class="nav-action-label hide-mobile">Cart</span>
          </a>

          <a href="#/account" class="nav-action-btn" id="nav-account" title="Account">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span class="nav-action-label hide-mobile">Account</span>
          </a>
        </div>

        <!-- Mobile Menu Toggle -->
        <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>

      <!-- Category Bar -->
      <div class="category-bar">
        <div class="container">
          <div class="category-bar-inner">
            <a href="#/products" class="category-link">All Products</a>
            <a href="#/products?category=electronics" class="category-link">Electronics</a>
            <a href="#/products?category=fashion" class="category-link">Fashion</a>
            <a href="#/products?category=home-kitchen" class="category-link">Home & Kitchen</a>
            <a href="#/products?category=books" class="category-link">Books</a>
            <a href="#/products?category=sports" class="category-link">Sports</a>
            <a href="#/products?category=beauty" class="category-link">Beauty</a>
            <a href="#/products?category=toys" class="category-link">Toys & Games</a>
          </div>
        </div>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const navbar = document.getElementById('main-navbar');
  const mobileToggle = document.getElementById('mobile-menu-toggle');

  // Search functionality
  if (searchInput && searchBtn) {
    const doSearch = () => {
      const q = searchInput.value.trim();
      if (q) window.location.hash = `#/products?search=${encodeURIComponent(q)}`;
    };
    searchBtn.addEventListener('click', doSearch);
    searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

    // Live suggestions
    let debounce;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        const q = searchInput.value.trim().toLowerCase();
        const suggestions = document.getElementById('search-suggestions');
        if (!q || q.length < 2) {
          suggestions.classList.add('hidden');
          return;
        }
        const matches = Store.getProducts({ search: q }).slice(0, 5);
        if (matches.length === 0) {
          suggestions.classList.add('hidden');
          return;
        }
        suggestions.innerHTML = matches.map(p => `
          <a href="#/product/${p.id}" class="suggestion-item">
            <span class="suggestion-title">${p.title}</span>
            <span class="suggestion-price">₹${p.price.toLocaleString('en-IN')}</span>
          </a>
        `).join('');
        suggestions.classList.remove('hidden');
      }, 250);
    });

    // Hide suggestions on click outside
    document.addEventListener('click', e => {
      if (!e.target.closest('.navbar-search')) {
        document.getElementById('search-suggestions')?.classList.add('hidden');
      }
    });
  }

  // Sticky navbar
  if (navbar) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 80) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
      lastScroll = currentScroll;
    });
  }

  // Mobile toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      document.querySelector('.navbar-actions')?.classList.toggle('mobile-open');
      mobileToggle.classList.toggle('active');
    });
  }

  // Update cart badge on cart change
  window.addEventListener('cart-updated', () => {
    const badge = document.getElementById('cart-badge');
    const count = Store.getCartCount();
    if (badge) {
      badge.textContent = count;
      if (count === 0) badge.style.display = 'none';
      else badge.style.display = 'flex';
    } else if (count > 0) {
      const wrapper = document.querySelector('.cart-icon-wrapper');
      if (wrapper) {
        const newBadge = document.createElement('span');
        newBadge.className = 'cart-badge';
        newBadge.id = 'cart-badge';
        newBadge.textContent = count;
        wrapper.appendChild(newBadge);
      }
    }
  });
}
