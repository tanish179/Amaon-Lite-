/* ============================================================
   SHOPGLASS — Data Store (Mock Product Data)
   In production this connects to Supabase
   ============================================================ */

export const categories = [
  { id: 1, name: 'Electronics', slug: 'electronics', icon: '📱', count: 1240 },
  { id: 2, name: 'Fashion', slug: 'fashion', icon: '👗', count: 3580 },
  { id: 3, name: 'Home & Kitchen', slug: 'home-kitchen', icon: '🏠', count: 2150 },
  { id: 4, name: 'Books', slug: 'books', icon: '📚', count: 890 },
  { id: 5, name: 'Sports & Outdoors', slug: 'sports', icon: '⚽', count: 760 },
  { id: 6, name: 'Beauty & Health', slug: 'beauty', icon: '💄', count: 1430 },
  { id: 7, name: 'Toys & Games', slug: 'toys', icon: '🎮', count: 520 },
  { id: 8, name: 'Automotive', slug: 'automotive', icon: '🚗', count: 340 },
];

export const products = [
  {
    id: 1,
    title: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life, comfortable fit, and multipoint connection.',
    price: 24990,
    originalPrice: 34990,
    discount: 29,
    category: 'electronics',
    brand: 'Sony',
    rating: 4.7,
    reviewCount: 2847,
    stock: 45,
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800'],
    seller: 'Sony India Official',
    tags: ['bestseller', 'featured'],
    specs: { 'Driver Size': '30mm', 'Battery': '30 hours', 'Connectivity': 'Bluetooth 5.2', 'Weight': '250g' }
  },
  {
    id: 2,
    title: 'Apple MacBook Air M3 15-inch',
    description: 'Supercharged by M3 chip. Strikingly thin design, 18-hour battery, and a brilliant 15.3-inch Liquid Retina display.',
    price: 134900,
    originalPrice: 149900,
    discount: 10,
    category: 'electronics',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 1203,
    stock: 12,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'],
    seller: 'Apple Authorised Reseller',
    tags: ['featured', 'premium'],
    specs: { 'Chip': 'Apple M3', 'RAM': '8GB', 'Storage': '256GB SSD', 'Display': '15.3" Liquid Retina' }
  },
  {
    id: 3,
    title: 'Dyson V15 Detect Cordless Vacuum',
    description: 'Reveals invisible dust with a laser. Powerful suction, intelligent reporting, and up to 60 minutes of run time.',
    price: 52900,
    originalPrice: 62900,
    discount: 16,
    category: 'home-kitchen',
    brand: 'Dyson',
    rating: 4.6,
    reviewCount: 876,
    stock: 28,
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800'],
    seller: 'Dyson India',
    tags: ['trending'],
    specs: { 'Suction': '230 AW', 'Battery': '60 mins', 'Weight': '2.74 kg', 'Filtration': 'HEPA' }
  },
  {
    id: 4,
    title: 'Nike Air Jordan 1 Retro High OG',
    description: 'The iconic sneaker that started it all. Premium leather, Air-Sole unit cushioning, and timeless Chicago colorway.',
    price: 16995,
    originalPrice: 16995,
    discount: 0,
    category: 'fashion',
    brand: 'Nike',
    rating: 4.8,
    reviewCount: 5432,
    stock: 8,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
    seller: 'Nike Official Store',
    tags: ['bestseller'],
    specs: { 'Material': 'Full-grain leather', 'Sole': 'Rubber', 'Closure': 'Lace-up', 'Style': 'High-top' }
  },
  {
    id: 5,
    title: 'Samsung Galaxy S24 Ultra 5G',
    description: '200MP camera, titanium frame, embedded S Pen, and Galaxy AI built-in. The ultimate smartphone experience.',
    price: 129999,
    originalPrice: 144999,
    discount: 10,
    category: 'electronics',
    brand: 'Samsung',
    rating: 4.5,
    reviewCount: 3210,
    stock: 35,
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800'],
    seller: 'Samsung India',
    tags: ['featured', 'new'],
    specs: { 'Processor': 'Snapdragon 8 Gen 3', 'RAM': '12GB', 'Camera': '200MP', 'Display': '6.8" QHD+' }
  },
  {
    id: 6,
    title: 'Levi\'s 501 Original Fit Jeans',
    description: 'The original blue jean since 1873. Straight leg, button fly, and the authentic 5-pocket styling.',
    price: 3499,
    originalPrice: 5499,
    discount: 36,
    category: 'fashion',
    brand: "Levi's",
    rating: 4.4,
    reviewCount: 8920,
    stock: 120,
    images: ['https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=800'],
    seller: "Levi's Official",
    tags: ['bestseller'],
    specs: { 'Fit': 'Original (Straight)', 'Rise': 'Regular', 'Material': '100% Cotton', 'Closure': 'Button fly' }
  },
  {
    id: 7,
    title: 'Le Creuset Signature Round Dutch Oven',
    description: 'Enameled cast iron with superior heat retention. Perfect for slow-cooking, braising, and baking. 5.5 Qt capacity.',
    price: 35000,
    originalPrice: 42000,
    discount: 17,
    category: 'home-kitchen',
    brand: 'Le Creuset',
    rating: 4.9,
    reviewCount: 1567,
    stock: 15,
    images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?w=800'],
    seller: 'Le Creuset India',
    tags: ['premium'],
    specs: { 'Material': 'Cast Iron', 'Capacity': '5.5 Qt', 'Oven Safe': 'Up to 500°F', 'Weight': '5.2 kg' }
  },
  {
    id: 8,
    title: 'Atomic Habits by James Clear',
    description: 'The #1 New York Times bestseller. Tiny changes, remarkable results. An easy & proven way to build good habits & break bad ones.',
    price: 399,
    originalPrice: 799,
    discount: 50,
    category: 'books',
    brand: 'Penguin',
    rating: 4.8,
    reviewCount: 15430,
    stock: 500,
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'],
    seller: 'Penguin Books India',
    tags: ['bestseller', 'trending'],
    specs: { 'Author': 'James Clear', 'Pages': '320', 'Language': 'English', 'Format': 'Paperback' }
  },
  {
    id: 9,
    title: 'GoPro HERO12 Black Action Camera',
    description: 'Ultra-wide 177° FOV, HyperSmooth 6.0 stabilization, 5.3K60 video, and waterproof to 33ft.',
    price: 34500,
    originalPrice: 44500,
    discount: 22,
    category: 'electronics',
    brand: 'GoPro',
    rating: 4.6,
    reviewCount: 982,
    stock: 22,
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'],
    seller: 'GoPro India',
    tags: ['trending'],
    specs: { 'Video': '5.3K60', 'Photo': '27MP', 'Waterproof': '33ft', 'Stabilization': 'HyperSmooth 6.0' }
  },
  {
    id: 10,
    title: 'Adidas Ultraboost Light Running Shoes',
    description: 'Our lightest Ultraboost ever. LIGHT BOOST midsole, Continental rubber outsole, and Primeknit+ upper.',
    price: 12999,
    originalPrice: 16999,
    discount: 24,
    category: 'sports',
    brand: 'Adidas',
    rating: 4.5,
    reviewCount: 2310,
    stock: 60,
    images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'],
    seller: 'Adidas Official',
    tags: ['new'],
    specs: { 'Type': 'Running', 'Sole': 'Continental Rubber', 'Upper': 'Primeknit+', 'Drop': '10mm' }
  },
  {
    id: 11,
    title: 'Dyson Airwrap Multi-Styler Complete',
    description: 'Curl, wave, smooth, and dry with no extreme heat. Coanda airflow technology for effortless styling.',
    price: 45900,
    originalPrice: 53900,
    discount: 15,
    category: 'beauty',
    brand: 'Dyson',
    rating: 4.7,
    reviewCount: 1890,
    stock: 18,
    images: ['https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800'],
    seller: 'Dyson India',
    tags: ['featured', 'premium'],
    specs: { 'Attachments': '6', 'Heat Levels': '3', 'Airflow': 'Coanda', 'Motor': 'V9' }
  },
  {
    id: 12,
    title: 'PlayStation 5 DualSense Controller',
    description: 'Haptic feedback and adaptive triggers bring games to life. Built-in mic, USB-C, and iconic design.',
    price: 5990,
    originalPrice: 6990,
    discount: 14,
    category: 'toys',
    brand: 'Sony',
    rating: 4.8,
    reviewCount: 4567,
    stock: 80,
    images: ['https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800'],
    seller: 'Sony PlayStation Store',
    tags: ['bestseller'],
    specs: { 'Connectivity': 'Bluetooth 5.1', 'Battery': '12 hours', 'Charging': 'USB-C', 'Weight': '280g' }
  },
];

// ── Cart State ──
let cart = JSON.parse(localStorage.getItem('shopglass_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('shopglass_wishlist') || '[]');

function saveCart() {
  localStorage.setItem('shopglass_cart', JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('cart-updated', { detail: { cart } }));
}

function saveWishlist() {
  localStorage.setItem('shopglass_wishlist', JSON.stringify(wishlist));
  window.dispatchEvent(new CustomEvent('wishlist-updated', { detail: { wishlist } }));
}

export const Store = {
  // ── Products ──
  getProducts(filters = {}) {
    let filtered = [...products];
    if (filters.category) filtered = filtered.filter(p => p.category === filters.category);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }
    if (filters.minPrice) filtered = filtered.filter(p => p.price >= filters.minPrice);
    if (filters.maxPrice) filtered = filtered.filter(p => p.price <= filters.maxPrice);
    if (filters.minRating) filtered = filtered.filter(p => p.rating >= filters.minRating);
    if (filters.tag) filtered = filtered.filter(p => p.tags.includes(filters.tag));

    // Sort
    switch (filters.sort) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'newest': filtered.sort((a, b) => b.id - a.id); break;
      case 'popular': filtered.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return filtered;
  },

  getProduct(id) {
    return products.find(p => p.id === Number(id));
  },

  getFeatured() {
    return products.filter(p => p.tags.includes('featured'));
  },

  getTrending() {
    return products.filter(p => p.tags.includes('trending'));
  },

  getBestsellers() {
    return products.filter(p => p.tags.includes('bestseller'));
  },

  getRelated(productId, limit = 4) {
    const product = this.getProduct(productId);
    if (!product) return [];
    return products
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, limit);
  },

  // ── Cart ──
  getCart() { return cart; },

  getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  getCartTotal() {
    return cart.reduce((sum, item) => {
      const product = this.getProduct(item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  },

  getCartSavings() {
    return cart.reduce((sum, item) => {
      const product = this.getProduct(item.productId);
      if (!product) return sum;
      return sum + ((product.originalPrice - product.price) * item.quantity);
    }, 0);
  },

  addToCart(productId, quantity = 1) {
    const existing = cart.find(i => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ productId, quantity });
    }
    saveCart();
    showToast('Added to cart!', 'success');
  },

  updateCartQuantity(productId, quantity) {
    const item = cart.find(i => i.productId === productId);
    if (item) {
      if (quantity <= 0) {
        cart = cart.filter(i => i.productId !== productId);
      } else {
        item.quantity = quantity;
      }
      saveCart();
    }
  },

  removeFromCart(productId) {
    cart = cart.filter(i => i.productId !== productId);
    saveCart();
    showToast('Removed from cart', 'info');
  },

  clearCart() {
    cart = [];
    saveCart();
  },

  // ── Wishlist ──
  getWishlist() { return wishlist; },

  isInWishlist(productId) {
    return wishlist.includes(productId);
  },

  toggleWishlist(productId) {
    if (wishlist.includes(productId)) {
      wishlist = wishlist.filter(id => id !== productId);
      showToast('Removed from wishlist', 'info');
    } else {
      wishlist.push(productId);
      showToast('Added to wishlist!', 'success');
    }
    saveWishlist();
  },

  // ── Categories ──
  getCategories() { return categories; },
  getCategory(slug) { return categories.find(c => c.slug === slug); },
};

// ── Toast System ──
export function showToast(message, type = 'info', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="flex items-center gap-3">
      <span>${type === 'success' ? '✓' : type === 'error' ? '✕' : type === 'warning' ? '⚠' : 'ℹ'}</span>
      <span>${message}</span>
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Format Currency ──
export function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

export default Store;
