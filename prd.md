
SHOPGLASS
Amazon-Grade E-Commerce Platform
Product Requirements Document  v1.0
Field	Details
Project Name	ShopGlass — E-Commerce Web Platform
Version	1.0.0
Date	April 2026
Author	LogicLinks Digital Agency
Tech Stack	Stitch (Frontend)  |  Supabase (Backend)
Design Language	Glassmorphism + Skeuomorphic Hybrid
Status	Draft — Awaiting Approval
 
  1. Executive Summary
ShopGlass is a full-featured, production-grade e-commerce web application modelled after Amazon's core shopping experience. Built with Stitch as the primary frontend framework and Supabase as the backend-as-a-service layer, the platform delivers a visually stunning glassmorphism UI layered over a secure, scalable PostgreSQL database with real-time capabilities.
The product targets Indian SMBs and regional sellers in Tier-2 cities (initial rollout in Kolhapur and Pune) while offering a globally competitive UX. The platform will be developed in four iterative phases over twelve weeks.

  2. Goals & Objectives
2.1 Business Goals
•	Deliver a multi-vendor shopping platform that rivals Amazon's core UX
•	Enable LogicLinks to productise and white-label the platform for clients
•	Drive revenue via transaction fees, listing upgrades, and SaaS licensing
•	Establish a working demo for client pitches targeting local e-commerce businesses
2.2 User Goals
•	Buyers: discover, compare, and purchase products with minimal friction
•	Sellers: list and manage products, track orders, and view earnings
•	Admins: manage users, products, orders, and analytics from a single dashboard

  3. Scope
3.1 In Scope
•	User authentication (email/password + Google OAuth via Supabase Auth)
•	Product catalogue with categories, filters, and search (full-text via Supabase)
•	Product detail pages with image gallery, reviews, and related products
•	Shopping cart and wishlist with real-time sync
•	Checkout flow with address management and UPI/card payment integration
•	Order management, tracking, and history for buyers and sellers
•	Seller dashboard: product CRUD, inventory, earnings
•	Admin dashboard: users, products, orders, analytics
•	Glassmorphism design system built in Stitch with skeuomorphic accents
•	Responsive design: desktop, tablet, mobile
•	Supabase Row Level Security (RLS) policies for all tables
•	Edge Functions for payment webhooks and notification triggers
3.2 Out of Scope (v1)
•	Native mobile app (iOS/Android) — planned for v2
•	Logistics integration (third-party courier APIs)
•	AI-powered recommendations — planned for v2
•	Multi-currency / international shipping

  4. User Personas
Persona	Description	Primary Goals
Buyer / Shopper	Individual consumer, 18-45, mobile-first	Browse, compare, purchase, track orders
Seller / Vendor	SMB owner, local retailer, individual seller	List products, manage inventory, track revenue
Platform Admin	Internal LogicLinks team member	Manage platform, resolve disputes, view analytics
Guest User	Unregistered visitor	Browse catalogue, view products, register/login

  5. Technical Architecture
5.1 Frontend — Stitch
•	Framework: Stitch (component-first reactive UI framework)
◦	Chosen for clean reactive data binding, minimal boilerplate, fast build times
•	Styling: Custom Glassmorphism Design System (CSS custom properties)
◦	backdrop-filter, rgba layers, layered box-shadow, skeuomorphic textures
•	State Management: Stitch built-in stores + Supabase Realtime subscriptions
•	Routing: Stitch Router with protected routes and lazy loading
•	Build: Vite — sub-second HMR, ESM-first production bundles
•	Deployment: Netlify (CDN + serverless functions)
5.2 Backend — Supabase
•	Database: PostgreSQL 15 via Supabase (managed, auto-scaled)
•	Authentication: Supabase Auth — email, Google OAuth, magic links
•	Storage: Supabase Storage — product images, avatars (CDN-served)
•	Security: Row Level Security (RLS) on every table
•	Realtime: Supabase Realtime for cart sync, order status, notifications
•	Edge Functions: Deno-based for payment webhooks, email triggers
•	Full-text Search: pg_trgm + tsvector for product search
5.3 Integrations
•	Payment: Razorpay (UPI, cards, netbanking) or Cashfree
•	Email: Resend or SendGrid via Supabase Edge Function
•	Analytics: PostHog (self-hosted or cloud)

  6. Project Folder Structure
The project follows a feature-first modular architecture:
shopglass/ ├── src/ │   ├── app/                    # App entry, router, global providers │   │   ├── App.stitch │   │   ├── router.js │   │   └── providers.js │   ├── features/               # Feature modules (collocated) │   │   ├── auth/ │   │   │   ├── Login.stitch │   │   │   ├── Register.stitch │   │   │   └── auth.store.js │   │   ├── products/ │   │   │   ├── ProductList.stitch │   │   │   ├── ProductCard.stitch │   │   │   ├── ProductDetail.stitch │   │   │   └── products.store.js │   │   ├── cart/ │   │   │   ├── Cart.stitch │   │   │   ├── CartItem.stitch │   │   │   └── cart.store.js │   │   ├── checkout/ │   │   │   ├── Checkout.stitch │   │   │   ├── AddressForm.stitch │   │   │   └── PaymentStep.stitch │   │   ├── orders/ │   │   │   ├── OrderList.stitch │   │   │   ├── OrderDetail.stitch │   │   │   └── orders.store.js │   │   ├── seller/ │   │   │   ├── SellerDashboard.stitch │   │   │   ├── ProductManager.stitch │   │   │   └── seller.store.js │   │   └── admin/ │   │       ├── AdminDashboard.stitch │   │       ├── UserManager.stitch │   │       └── Analytics.stitch │   ├── shared/                 # Reusable across features │   │   ├── components/ │   │   │   ├── GlassCard.stitch │   │   │   ├── GlassButton.stitch │   │   │   ├── GlassInput.stitch │   │   │   ├── Navbar.stitch │   │   │   ├── Footer.stitch │   │   │   ├── StarRating.stitch │   │   │   ├── Badge.stitch │   │   │   └── Modal.stitch │   │   ├── layouts/ │   │   │   ├── MainLayout.stitch │   │   │   ├── DashboardLayout.stitch │   │   │   └── AuthLayout.stitch │   │   └── hooks/ │   │       ├── useAuth.js │   │       ├── useCart.js │   │       └── useRealtime.js │   ├── lib/ │   │   ├── supabase.js         # Supabase client init │   │   ├── razorpay.js         # Payment client │   │   └── constants.js │   ├── styles/ │   │   ├── glass.css           # Glassmorphism design tokens │   │   ├── skeuomorphic.css    # Texture & emboss utilities │   │   ├── typography.css │   │   └── index.css │   └── assets/ │       ├── textures/           # Leather, paper, metal textures │       └── icons/ ├── supabase/ │   ├── migrations/             # SQL migration files │   │   ├── 001_users.sql │   │   ├── 002_products.sql │   │   ├── 003_orders.sql │   │   ├── 004_reviews.sql │   │   └── 005_rls_policies.sql │   ├── functions/              # Edge Functions (Deno) │   │   ├── payment-webhook/ │   │   ├── send-email/ │   │   └── order-notify/ │   └── seed.sql ├── public/ ├── .env.local ├── vite.config.js ├── package.json └── README.md

  7. Database Schema
Table	Key Columns	RLS Policy
profiles	id (FK auth.users), full_name, avatar_url, role (buyer/seller/admin)	Users read own; admin reads all
products	id, seller_id, title, description, price, category, stock, images[]	Public read; sellers write own
categories	id, name, slug, parent_id, icon_url	Public read; admin write
cart_items	id, user_id, product_id, quantity	Users read/write own
wishlists	id, user_id, product_id	Users read/write own
orders	id, buyer_id, total, status, address_id, payment_id	Buyers read own; sellers read related
order_items	id, order_id, product_id, quantity, price_snapshot	Inherited from orders
addresses	id, user_id, label, line1, city, state, pincode	Users read/write own
reviews	id, user_id, product_id, rating, body, images[]	Public read; auth users write own
payments	id, order_id, provider, amount, status, metadata	Users read own; admin reads all

  8. Feature Requirements
8.1 Authentication
•	Email/password registration with email verification
•	Google OAuth one-click sign-in
•	Persistent sessions via Supabase JWT + refresh tokens
•	Role-based access: buyer, seller, admin
•	Protected routes: cart, checkout, dashboard require auth
8.2 Product Catalogue
•	Homepage: hero banner, featured products, category grid, trending
•	Category pages with breadcrumb navigation
•	Filter sidebar: price range, ratings, brand, availability
•	Sort: relevance, price low/high, newest, bestseller
•	Pagination + infinite scroll toggle
•	Full-text search with debounced input and suggestions
8.3 Product Detail Page
•	Image gallery with zoom and lightbox
•	Price with original/discounted display + savings badge
•	Stock indicator (In Stock / Only 3 left / Out of Stock)
•	Add to Cart / Buy Now CTAs
•	Seller info card
•	Tabbed sections: Description, Specifications, Reviews
•	Related products carousel
8.4 Cart & Checkout
•	Persistent cart synced to Supabase (works across devices)
•	Quantity adjustment, remove item, save for later
•	Order summary with tax calculation
•	Multi-step checkout: Address → Payment → Confirm
•	Address book with add/edit/delete
•	Razorpay payment modal (UPI, cards, netbanking, wallets)
•	Order confirmation page with order ID and estimated delivery
8.5 Seller Dashboard
•	Product CRUD: add, edit, delete, archive
•	Image upload to Supabase Storage with drag-and-drop
•	Inventory management with low-stock alerts
•	Order management: view, update status (Processing/Shipped/Delivered)
•	Earnings overview: total revenue, this month, pending payout
8.6 Admin Dashboard
•	User management: view, ban, change roles
•	Product moderation: approve, reject, flag
•	Order overview across all sellers
•	Platform analytics: GMV, orders, users, top categories

  9. UI/UX Design System
9.1 Visual Language
The ShopGlass design system fuses two aesthetics:
•	Glassmorphism: frosted glass panels, rgba backgrounds, backdrop-filter blur, layered transparency, glowing borders
•	Skeuomorphism accents: leather-texture headers, embossed/debossed buttons, stitched card borders, paper-texture product cards, metallic badges
9.2 Design Tokens
Token	Value	Usage
--glass-bg	rgba(255,255,255,0.08)	Card backgrounds
--glass-border	rgba(255,255,255,0.18)	Card borders
--glass-blur	backdrop-filter: blur(20px)	Panel blur
--accent-primary	#4361EE	CTAs, links, active states
--accent-glow	rgba(67,97,238,0.4)	Glow shadows
--surface-dark	#0D1117	Page background
--leather-texture	url('/textures/leather.svg')	Nav/Header bg
--emboss-light	#ffffff22	Button highlight edge
--emboss-dark	#00000044	Button shadow edge
9.3 Component Library
•	GlassCard: base container with blur, border, subtle glow
•	GlassButton: primary, secondary, ghost variants with emboss effect
•	GlassInput: frosted input fields with focus glow
•	ProductCard: skeuomorphic paper texture, stitched corners, hover lift
•	Navbar: leather-textured top bar with glass search bar
•	StarRating: metallic star icons with emboss
•	Badge: pill badges for discounts, stock, shipping
•	Modal: glass panel with backdrop blur overlay

  10. Development Roadmap
Phase	Duration	Deliverables
Phase 1: Foundation	Week 1-2	Supabase project setup, schema + RLS, Stitch project scaffold, design system tokens, auth flow
Phase 2: Core Shopping	Week 3-5	Homepage, product catalogue, product detail, search/filter, cart, wishlist
Phase 3: Checkout & Orders	Week 6-8	Checkout flow, Razorpay integration, order management, seller dashboard
Phase 4: Admin & Polish	Week 9-11	Admin dashboard, analytics, performance optimisation, QA, deployment to Netlify
Phase 5: Handoff	Week 12	Docs, client training, Hostinger domain config, final UAT

  11. Non-Functional Requirements
Category	Requirement
Performance	Lighthouse score >85; First Contentful Paint <1.5s on 4G
Security	RLS on all tables; no client-side secrets; HTTPS enforced
Scalability	Supabase handles up to 10K concurrent users on free/pro tier
Accessibility	WCAG 2.1 AA — keyboard nav, screen reader support, 4.5:1 contrast
SEO	SSR/SSG for product pages via Netlify Edge; OG meta tags
Mobile	Fully responsive; touch-optimised cart and checkout
Uptime	99.9% via Netlify CDN + Supabase managed infrastructure
Data Privacy	GDPR-aligned; user data deletion on request

  12. Risks & Mitigations
Risk	Likelihood	Impact	Mitigation
Stitch community/docs gaps	Medium	Medium	Maintain fallback to SvelteKit syntax; document custom components thoroughly
Supabase RLS misconfiguration	Medium	High	Peer review every policy; use RLS test suite in CI
Payment integration delays	Low	High	Stub payment flow in Phase 2; activate Razorpay in Phase 3
Glassmorphism browser support	Low	Low	Provide rgba fallback for browsers without backdrop-filter
Scope creep	High	Medium	Strict phase-gating; new features logged in backlog for v2

  13. Success Metrics
•	Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
•	Checkout conversion rate: > 60% of initiated checkouts completed
•	Cart abandonment rate: < 40%
•	Seller onboarding: first product listed in < 5 minutes
•	Admin: zero critical security incidents at launch
•	Client demo approval: 3 paying clients signed from pitch within 60 days of MVP

  14. Approval & Sign-off
Role	Name	Signature	Date
Product Lead	Tanish (LogicLinks)		April 2026
Tech Lead	LogicLinks Co-founder		April 2026
Client / Sponsor	TBD		

— END OF DOCUMENT —
