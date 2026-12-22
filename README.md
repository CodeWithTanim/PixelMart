# PixelMart – Digital Product Marketplace (Client)

**PixelMart** is a full-stack, multi-vendor digital product marketplace where independent creators can publish and sell website templates, UI kits, source code packages, graphics, e-books, and presentation templates, while buyers can discover, purchase via Stripe, and securely download digital assets.

- **Live Site**: https://pixel-mart-teal-seven.vercel.app
- **Server Repository**: https://github.com/CodeWithTanim/PixelMart-Server

---

## Key Features

### Public Marketplace & Discovery
- **Full-Viewport Hero Slider**: 16 curated digital product slides with auto-play and manual controls.
- **AI-Powered Discovery**: Natural-language product recommendations powered by Google Gemini AI, available both on the homepage and via the floating **PixelMart Agent** button.
- **Explore Products**: Server-side search, category/price/rating/file-type filters, sorting, pagination, Quick View modal, and 3-product comparison.
- **3-Row Customer Reviews Marquee**: Continuous alternating-direction review showcase with hover pause.
- **Editorial Minimal Light & Dark Mode**: Warm Ivory (`#F4F0E8`) / Charcoal (`#25251F`) / Deep Olive (`#515A38`) palette with a circular View Transition theme toggle.

### Authentication & Role-Based Access Control (RBAC)
- **Better Auth + MongoDB Adapter**: Email/password registration & login plus Google OAuth.
- **Three Stakeholder Roles**: `Buyer`, `Seller`, and `Admin` with strict route protection and role-based dashboard redirects.

### Role-Specific Dashboards
- **Buyer Dashboard**: Overview analytics, My Purchases + Invoice download, Downloads, Wishlist, My Reviews (create/edit/delete), and Profile.
- **Seller Dashboard**: Overview with monthly earnings charts, Add Product (ImgBB image upload + digital file validation), My Products (full edit modal + publish/unpublish toggle), Sales (CSV export, 10% commission / 90% net), Earnings, Coupons, Reviews, and Profile.
- **Admin Dashboard**: Overview (7 KPIs + Monthly Sales/Revenue, Category Distribution, and User Registration charts), User Management (role change, block/unblock, Seller verification), Seller Applications, Product Management, Category Management, Order Management, Payment Management, Review Moderation, Hero Slides, Contact Messages, and Site Settings.

### SEO & Performance
- Built-in `/robots.txt`, `/sitemap.xml`, and OpenGraph/Twitter metadata.

---

## Tech Stack & NPM Packages

- **Framework**: `next` (App Router), `react`, `react-dom`, `typescript`
- **Styling & UI**: `tailwindcss`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Animations & Charts**: `framer-motion`, `recharts`, `sonner`
- **Authentication**: `better-auth`, `mongodb`

---

## Local Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` with `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, `MONGODB_URI`, `MONGODB_DATABASE_NAME`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `IMGBB_API_KEY`.
3. Run the development server:
   ```bash
   npm run dev
   ```
