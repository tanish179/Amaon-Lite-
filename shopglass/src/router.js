/* ============================================================
   SHOPGLASS — SPA Router
   Hash-based routing with lazy loading support
   ============================================================ */

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.beforeEachHooks = [];
    this.afterEachHooks = [];
    this.container = null;
  }

  setContainer(el) {
    this.container = typeof el === 'string' ? document.querySelector(el) : el;
    return this;
  }

  addRoute(path, handler, meta = {}) {
    this.routes[path] = { handler, meta };
    return this;
  }

  beforeEach(hook) {
    this.beforeEachHooks.push(hook);
    return this;
  }

  afterEach(hook) {
    this.afterEachHooks.push(hook);
    return this;
  }

  getHash() {
    return window.location.hash.slice(1) || '/';
  }

  parseRoute(hash) {
    const [path, queryString] = hash.split('?');
    const params = {};
    const query = {};

    if (queryString) {
      new URLSearchParams(queryString).forEach((v, k) => query[k] = v);
    }

    // Match dynamic segments like /product/:id
    for (const routePath of Object.keys(this.routes)) {
      const routeParts = routePath.split('/');
      const hashParts = path.split('/');

      if (routeParts.length !== hashParts.length) continue;

      let match = true;
      for (let i = 0; i < routeParts.length; i++) {
        if (routeParts[i].startsWith(':')) {
          params[routeParts[i].slice(1)] = decodeURIComponent(hashParts[i]);
        } else if (routeParts[i] !== hashParts[i]) {
          match = false;
          break;
        }
      }

      if (match) {
        return { path: routePath, params, query, meta: this.routes[routePath].meta };
      }
    }

    return null;
  }

  async navigate(path) {
    window.location.hash = path;
  }

  async handleRoute() {
    const hash = this.getHash();
    const route = this.parseRoute(hash);

    if (!route) {
      // 404 fallback
      if (this.routes['/404']) {
        this.routes['/404'].handler(this.container, {}, {});
      } else {
        this.container.innerHTML = `
          <div class="flex flex-col items-center justify-center" style="min-height: 60vh;">
            <h1 class="display-sm text-gradient">404</h1>
            <p class="body-lg mt-4" style="color: var(--text-secondary);">Page not found</p>
            <a href="#/" class="glass-btn glass-btn-primary mt-6">Go Home</a>
          </div>
        `;
      }
      return;
    }

    // Run beforeEach hooks
    for (const hook of this.beforeEachHooks) {
      const result = await hook(route, this.currentRoute);
      if (result === false) return;
      if (typeof result === 'string') {
        this.navigate(result);
        return;
      }
    }

    const prevRoute = this.currentRoute;
    this.currentRoute = route;

    // Page transition
    if (this.container) {
      this.container.style.opacity = '0';
      this.container.style.transform = 'translateY(8px)';
      
      await new Promise(r => setTimeout(r, 150));
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'instant' });
      
      await this.routes[route.path].handler(this.container, route.params, route.query);
      
      requestAnimationFrame(() => {
        this.container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        this.container.style.opacity = '1';
        this.container.style.transform = 'translateY(0)';
      });
    }

    // Run afterEach hooks
    for (const hook of this.afterEachHooks) {
      hook(route, prevRoute);
    }
  }

  start() {
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
    return this;
  }
}

export const router = new Router();
export default router;
