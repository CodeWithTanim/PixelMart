# PixelMart – Multi-Vendor Digital Product Marketplace

**PixelMart** is a production-grade, multi-vendor digital product marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Better Auth (MongoDB Adapter)**, and **Stripe**. Independent creators can publish and monetize website templates, UI kits, source code packages, graphics, e-books, and presentation templates, while buyers can discover, compare, purchase, and securely download digital assets.

- **Live Application**: https://pixel-mart-teal-seven.vercel.app
- **Backend API**: https://pixel-mart-server-seven.vercel.app
- **Server Repository**: https://github.com/CodeWithTanim/PixelMart-Server

---

## Architecture & Design System

### Editorial Minimal Visual Identity
- **Light & Dark Mode**: Warm Ivory (`#F4F0E8`), Charcoal (`#25251F`), Deep Olive (`#515A38`), and Stone (`#D8D0C2`) with a circular **View Transitions API** theme toggle.
- **Accessibility (WCAG 2.2 AA)**: Semantic HTML landmarks, keyboard focus indicators, `44x44px` minimum interactive targets, `prefers-reduced-motion` support, and high-contrast typography.
- **Responsive Design**: Mobile-first layouts tested across mobile (`320px+`), tablet (`768px+`), and desktop (`1280px+`).

---

## Key Features

### Public Marketplace & Discovery
- **Full-Viewport Hero Slider**: 16 dynamic digital product slides managed by Admin, with auto-play, manual navigation, and an overlaid search bar.
- **AI-Powered Product Discovery**: Natural-language search powered by Google Gemini AI, available both on the homepage and via the floating **PixelMart Agent** button.
- **Explore Products (`/explore`)**: Server-side search, category/price/rating/file-type filters, sorting (Price Low–High, High–Low, Recently Added, Best Selling), and pagination (`15` items per page).
- **Quick View, Compare & Recently Viewed**: Instant product preview modal on cards, side-by-side comparison for up to 3 products (`/compare`), and persistent recently viewed tracking.
- **Product Details & Public Creator Profiles**: Full descriptions, preview image galleries, verified buyer reviews, wishlist saving, and public creator storefronts (`/creators/[id]`) with **Verified** seller badges.
- **3-Row Customer Reviews Marquee**: Continuous alternating-direction review showcase with hover pause.
- **Editorial Pages**: Redesigned **About**, **Contact Us** (persisted to MongoDB), **Privacy Policy**, and **Terms & Conditions**.

### Authentication & Role-Based Access Control (RBAC)
- **Better Auth + MongoDB Adapter**: Secure email/password registration & login plus **Google OAuth**, with 7-day session persistence and reload-safe route protection.
- **Three Stakeholder Roles**: `Buyer`, `Seller`, and `Admin` with strict server-side and client-side route guards.

### Role-Specific Dashboards
- **Buyer Dashboard (`/dashboard/buyer`)**:
  - Real-time overview analytics, **My Purchases** (with order search and downloadable `.txt` invoices), **Downloads** (file-type-aware downloads), **Wishlist**, **My Reviews** (create, edit, and delete), and **Profile**.
- **Seller Dashboard (`/dashboard/seller`)**:
  - Overview with monthly earnings charts, **Add Product** (ImgBB image upload + digital file validation), **My Products** (full edit modal, Publish/Unpublish toggle, archive, and Admin rejection reasons), **Sales** (10% commission / 90% net earnings + CSV export), **Earnings**, **Special Discount Coupons**, **Reviews** (filter by product and rating), and **Profile**.
- **Admin Dashboard (`/dashboard/admin`)**:
  - Overview (7 KPIs + Monthly Sales & Revenue, Category Distribution, and User Registration charts), **User Management** (role change, block/unblock, Seller verification), **Seller Applications**, **Product Management** (approve, reject with reason, publish/unpublish, archive, delete), **Category Management**, **Order Management**, **Payment Management**, **Review Moderation**, **Contact Messages** (Mark Read / Replied), **Hero Slides**, and **Site Settings** (dynamic Footer & Contact info).

### Payments & SEO
- **Stripe Checkout**: Secure Stripe Test Mode integration with server-side session creation, payment verification (`/payment/success`), and cancellation/failure handling.
- **SEO**: Dynamic `/robots.txt`, `/sitemap.xml`, and OpenGraph/Twitter metadata.

---

## Tech Stack & NPM Packages

- **Core**: `next`, `react`, `react-dom`, `typescript`
- **Styling & Icons**: `tailwindcss`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Motion, Charts & Feedback**: `framer-motion`, `recharts`, `sonner`
- **Authentication & Database**: `better-auth`, `mongodb`

---

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=your_mongodb_uri
MONGODB_DATABASE_NAME=PixelMart
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
IMGBB_API_KEY=your_imgbb_api_key
```

### 3. Run Development Server
```bash
npm run dev
```
