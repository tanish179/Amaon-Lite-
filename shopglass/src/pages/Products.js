/* ============================================================
   SHOPGLASS — Products Listing Page
   ============================================================ */
import { Store, formatPrice } from '../store.js';
import { renderProductCard, initProductCards } from '../components/ProductCard.js';

export async function renderProductsPage(container, params, query) {
  const category = query.category || '';
  const search = query.search || '';
  const sort = query.sort || '';
  const tag = query.tag || '';
  const cat = Store.getCategory(category);
  const products = Store.getProducts({ category, search, sort, tag });

  const pageTitle = search ? `Results for "${search}"` 
    : cat ? cat.name 
    : tag ? `${tag.charAt(0).toUpperCase() + tag.slice(1)} Products`
    : 'All Products';

  container.innerHTML = `
    <section class="products-page">
      <div class="container">
        <!-- Page Header -->
        <div class="products-header">
          <div>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span class="breadcrumb-sep">›</span>
              <span class="breadcrumb-current">${pageTitle}</span>
            </nav>
            <h1 class="headline-lg mt-2">${pageTitle}</h1>
            <p class="body-sm mt-1" style="color: var(--text-tertiary);">${products.length} products found</p>
          </div>
        </div>

        <div class="products-layout">
          <!-- Filter Sidebar -->
          <aside class="filter-sidebar glass-panel" id="filter-sidebar">
            <h3 class="title-sm mb-4">Filters</h3>
            
            <!-- Categories -->
            <div class="filter-group">
              <h4 class="label-lg mb-2">Category</h4>
              <div class="filter-options">
                <label class="filter-option">
                  <input type="radio" name="category" value="" ${!category ? 'checked' : ''} class="filter-radio" />
                  <span>All Categories</span>
                </label>
                ${Store.getCategories().map(c => `
                  <label class="filter-option">
                    <input type="radio" name="category" value="${c.slug}" ${category === c.slug ? 'checked' : ''} class="filter-radio" />
                    <span>${c.icon} ${c.name}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <div class="glass-divider"></div>

            <!-- Price Range -->
            <div class="filter-group">
              <h4 class="label-lg mb-2">Price Range</h4>
              <div class="price-range-inputs">
                <input type="number" class="glass-input" id="filter-min-price" placeholder="Min" style="padding: 0.5rem; font-size: 0.8125rem;" />
                <span style="color: var(--text-tertiary);">to</span>
                <input type="number" class="glass-input" id="filter-max-price" placeholder="Max" style="padding: 0.5rem; font-size: 0.8125rem;" />
              </div>
            </div>

            <div class="glass-divider"></div>

            <!-- Rating -->
            <div class="filter-group">
              <h4 class="label-lg mb-2">Minimum Rating</h4>
              <div class="filter-options">
                ${[4, 3, 2, 1].map(r => `
                  <label class="filter-option">
                    <input type="radio" name="rating" value="${r}" class="filter-radio" />
                    <span>${'★'.repeat(r)}${'☆'.repeat(5-r)} & up</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </aside>

          <!-- Product Grid -->
          <div class="products-main">
            <!-- Sort Bar -->
            <div class="sort-bar glass-panel p-4">
              <div class="flex items-center gap-4">
                <span class="label-md" style="color: var(--text-secondary);">Sort by:</span>
                <select class="glass-select" id="sort-select" style="width: auto; min-width: 180px; padding: 0.5rem 2rem 0.5rem 0.75rem;">
                  <option value="" ${!sort ? 'selected' : ''}>Relevance</option>
                  <option value="price-asc" ${sort === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                  <option value="price-desc" ${sort === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                  <option value="rating" ${sort === 'rating' ? 'selected' : ''}>Top Rated</option>
                  <option value="newest" ${sort === 'newest' ? 'selected' : ''}>Newest First</option>
                  <option value="popular" ${sort === 'popular' ? 'selected' : ''}>Most Popular</option>
                </select>
              </div>
              <button class="glass-btn glass-btn-ghost glass-btn-sm filter-toggle-btn" id="filter-toggle">
                ☰ Filters
              </button>
            </div>

            ${products.length > 0 ? `
              <div class="grid grid-3 product-grid mt-6">
                ${products.map(p => renderProductCard(p)).join('')}
              </div>
            ` : `
              <div class="empty-state glass-panel p-8 mt-6" style="text-align: center;">
                <span style="font-size: 3rem;">🔍</span>
                <h3 class="headline-sm mt-4">No products found</h3>
                <p class="body-md mt-2" style="color: var(--text-secondary);">Try adjusting your filters or search terms</p>
                <a href="#/products" class="glass-btn glass-btn-primary mt-6">View All Products</a>
              </div>
            `}
          </div>
        </div>
      </div>
    </section>
  `;

  // Initialize interaction
  initProductCards();

  // Sort handler
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (e.target.value) params.set('sort', e.target.value);
    else params.delete('sort');
    window.location.hash = `/products?${params.toString()}`;
  });

  // Category filter
  document.querySelectorAll('.filter-radio[name="category"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
      if (e.target.value) params.set('category', e.target.value);
      else params.delete('category');
      params.delete('search');
      window.location.hash = `/products?${params.toString()}`;
    });
  });

  // Filter toggle on mobile
  document.getElementById('filter-toggle')?.addEventListener('click', () => {
    document.getElementById('filter-sidebar')?.classList.toggle('sidebar-open');
  });
}
