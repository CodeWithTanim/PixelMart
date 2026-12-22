# PixelMart - Digital Product Marketplace (Client)

<div align="center">

[![Live Application](https://img.shields.io/badge/Live%20Demo-pixel--mart--client.vercel.app-536236?style=for-the-badge&logo=vercel&logoColor=white)](https://pixel-mart-client.vercel.app/)
[![API Backend](https://img.shields.io/badge/API%20Server-pixel--mart--server.vercel.app-1C1D18?style=for-the-badge&logo=express&logoColor=white)](https://pixel-mart-server.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1-blue?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**A full-stack, editorial-grade digital product marketplace connecting independent creators with global buyers.**

[Explore Live Demo](https://pixel-mart-client.vercel.app/) • [API Server Repository](https://github.com/CodeWithTanim/PixelMart-Server) • [Report Issue](https://github.com/CodeWithTanim/PixelMart/issues)

</div>

---

## 🌟 Executive Summary

**PixelMart** is a curated digital commerce platform built for independent designers, engineers, and educators to sell UI kits, Notion templates, code starters, 3D assets, icons, and eBooks. It pairs an **Editorial Minimal Design System** with **WCAG 2.2 AA** accessibility, instant Stripe-verified digital fulfillment, and an AI-powered product finder.

Built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, the client delivers a fast, responsive storefront and dedicated role-based dashboards for **Buyers**, **Sellers**, and **Platform Administrators**.

---

## 🚀 Live Deployments

| Component | Target URL | Status | Description |
| :--- | :--- | :---: | :--- |
| **Frontend Web App** | [https://pixel-mart-client.vercel.app/](https://pixel-mart-client.vercel.app/) | ![Operational](https://img.shields.io/badge/Status-Operational-brightgreen?style=flat-square) | Production Next.js 15 client deployed on Vercel Edge |
| **Backend REST API** | [https://pixel-mart-server.vercel.app/](https://pixel-mart-server.vercel.app/) | ![Operational](https://img.shields.io/badge/Status-Operational-brightgreen?style=flat-square) | Express 5 & MongoDB REST API deployed on Vercel Serverless |

---

## ⚡ Key Engineering Highlights

- **Multi-Role Role-Based Architecture (RBAC)**: Distinct permissions, navigational layouts, and protected workflows for Buyers, Sellers, and Platform Admins.
- **Stripe Checkout & Instant Fulfillment**: Secure Stripe Checkout integration with real-time coupon validation, order verification, and instant digital asset downloads.
- **AI-Powered Product Finder**: Floating animated PixelMart Agent and inline hero search bar for natural-language product discovery.
- **Editorial Minimal Design System**: Custom warm-linen (`#F7F5EE`) and olive (`#536236`) palette with circular View-Transition theme switching between Light and Dark modes.
- **Seller Studio & ImgBB Uploads**: Full product lifecycle management with drag-and-drop ImgBB image uploads, instant publish/unpublish toggles, and seller-specific coupon creation.
- **Platform Admin Control Center**: Live moderation of hero carousel slides, site-wide footer/contact settings, seller applications, coupons, orders, payments, reviews, and contact inbox messages.
- **Technical SEO & Structured Data**: Dynamic `robots.txt`, XML `sitemap.xml`, Open Graph / Twitter metadata, and JSON-LD `Organization` & `Product` schemas.
- **Accessible & Responsive UX**: WCAG 2.2 AA contrast compliance, mobile-first drawer navigation, and smooth Framer Motion micro-interactions.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Next.js 15 App Router)"]
        UI["React 19 Server & Client Components"]
        AuthClient["NextAuth v5 + JWT Session Client"]
        APIClient["Typed Axios API Client"]
    end

    subgraph Security ["Security & Auth Layer"]
        NextAuth["NextAuth Engine & Route Guards"]
        JWTGuard["Bearer JWT Authorization"]
    end

    subgraph Backend ["Backend API (Express 5)"]
        RoleGuard["JWT & Role Authorization Middleware"]
        CatalogEngine["Products, Categories & AI Search"]
        StripeHandler["Stripe Checkout & Fulfillment"]
    end

    subgraph Storage ["Data & Services"]
        MongoDB[("MongoDB Database")]
        StripeAPI["Stripe Payment Gateway"]
        ImgBB["ImgBB Media Hosting"]
    end

    UI --> AuthClient
    AuthClient --> NextAuth
    UI --> APIClient
    APIClient -- "Bearer <JWT>" --> RoleGuard
    RoleGuard --> CatalogEngine
    CatalogEngine --> MongoDB
    StripeHandler --> StripeAPI
    StripeHandler --> MongoDB
    UI --> ImgBB
```

---

## 👥 Multi-Role User Workflows

### 1. 🛍️ Buyer Portal
- **Catalog & AI Discovery**: Browse by curated categories (*UI Kits*, *Notion Templates*, *Code Starters*, *Icons*, *3D Assets*, *eBooks*), filter by price/rating, compare products, and use the AI Finder.
- **Wishlist & Cart**: Save favorite digital assets, apply global or seller-specific coupon codes, and check out via Stripe.
- **Instant Downloads & Invoices**: Download purchased digital assets immediately after payment verification and view itemized order history.
- **Verified Reviews**: Submit 1–5 star ratings and written reviews on purchased products.

### 2. 🎨 Seller Studio
- **Product Management**: Create, edit, and publish/unpublish digital products with ImgBB image uploads and digital file attachments.
- **Sales & Earnings**: Track total revenue, order counts, and per-product sales performance.
- **Seller Coupons**: Create and manage custom discount coupons for store products.
- **Storefront Profile**: Customize creator display name, store bio, avatar, and public creator page.

### 3. 🛡️ Platform Administration
- **User & Seller Governance**: Manage user accounts, roles, and review incoming seller applications with approve/reject actions.
- **Content & Catalog Moderation**: Moderate products, manage categories, and upload/edit/reorder/delete Hero Carousel slides.
- **Site Settings & Inbox**: Update global footer/contact information and triage contact form submissions (mark as read or replied).
- **Coupons & Financial Ledger**: Create, toggle, edit, or delete platform-wide coupons and monitor all orders and Stripe payments.

---

## 🔑 Demo Accounts for Evaluation

You can test all three roles immediately on the [Live Application](https://pixel-mart-client.vercel.app/login):

| Role | Email | Capabilities to Test |
| :--- | :--- | :--- |
| **Platform Admin** | `admin@pixelmart.dev` | Hero slides, site settings, seller apps, coupons, user & order management |
| **Demo Seller** | `seller@pixelmart.dev` | Product publishing, ImgBB upload, sales analytics, seller coupons |
| **Buyer** | `buyer@pixelmart.dev` | AI search, cart & Stripe checkout, instant downloads, verified reviews |

---

## 📂 Project Directory Structure

```text
PixelMart/
├── src/
│   ├── app/
│   │   ├── (auth)/                   # Login & registration pages
│   │   ├── (public)/                 # Home, products, creators, about, contact, privacy, terms
│   │   ├── api/                      # NextAuth & internal API routes
│   │   ├── cart/                     # Shopping cart & Stripe checkout summary
│   │   ├── checkout/                 # Stripe success & cancel handlers
│   │   ├── dashboard/                # Role-protected Buyer, Seller & Admin dashboards
│   │   ├── robots.ts                 # Dynamic robots.txt generator
│   │   ├── sitemap.ts                # Dynamic XML sitemap generator
│   │   ├── globals.css               # Tailwind v4 & Editorial Minimal design tokens
│   │   └── layout.tsx                # Root layout, theme provider & JSON-LD metadata
│   ├── components/                   # Reusable UI, AI Finder, Hero Carousel & Modals
│   ├── context/                      # Auth, Cart, Wishlist & Compare providers
│   ├── hooks/                        # Custom React hooks
│   ├── lib/                          # Axios client, SEO helpers & utilities
│   └── types/                        # TypeScript interfaces
├── public/                           # Brand logos, hero visuals & static assets
└── package.json                      # Dependencies & scripts
```

---

## 🛠️ Tech Stack & Dependencies

| Category | Technologies |
| :--- | :--- |
| **Core Framework** | [Next.js 15.5 (App Router)](https://nextjs.org/), [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode) |
| **Styling & Motion** | [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide Icons](https://lucide.dev/) |
| **Authentication** | [NextAuth v5](https://authjs.dev/) & JWT |
| **HTTP & Feedback** | [Axios](https://axios-http.com/), `react-hot-toast` |
| **Payments & Media** | [Stripe](https://stripe.com/) Checkout, [ImgBB](https://imgbb.com/) |

---

## 💎 Code Quality & Production Build

The client codebase is strictly typed and validated against production standards:

```bash
# Run TypeScript static typecheck
npx tsc --noEmit

# Run ESLint validation
npm run lint

# Build production bundle
npm run build
```

---

## 💻 Local Development Setup

### 1. Prerequisites
- Node.js 20+ (LTS recommended)
- Running PixelMart API Server ([PixelMart-Server Repository](https://github.com/CodeWithTanim/PixelMart-Server))

### 2. Clone & Install
```bash
git clone https://github.com/CodeWithTanim/PixelMart.git
cd PixelMart
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

### 4. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Security Best Practices Implemented

1. **No Client-Exposed Secrets**: Server-side secrets (`NEXTAUTH_SECRET`, backend database URIs, Stripe secret keys) are never prefixed with `NEXT_PUBLIC_` and never bundled into client JavaScript.
2. **Role-Based Route Guards**: Dashboard routes enforce strict Buyer, Seller, and Admin role checks before rendering protected views.
3. **Server-Verified Checkout**: All coupon discounts and final payment amounts are validated server-side against Stripe Checkout sessions before granting digital download access.
4. **WCAG 2.2 AA Accessibility**: Semantic HTML, keyboard-accessible controls, and verified contrast ratios across both Light and Dark themes.

---

## 👤 Author & Full-Stack Profile

**MD. SAMIUR RAHMAN TANIM**
*Full Stack Developer | Modern Web Architect*

- 🌐 **Live Client**: [https://pixel-mart-client.vercel.app/](https://pixel-mart-client.vercel.app/)
- ⚙️ **Live Backend**: [https://pixel-mart-server.vercel.app/](https://pixel-mart-server.vercel.app/)
- 🐙 **GitHub**: [@CodeWithTanim](https://github.com/CodeWithTanim)
- 💼 **LinkedIn**: [Samiur Rahman Tanim](https://www.linkedin.com/in/codewithtanim)
- 📧 **Contact**: [codewithtanim+support@gmail.com](mailto:codewithtanim+support@gmail.com)

---

<div align="center">
  <sub>Built with passion for clean code, editorial design, and modern web standards. © PixelMart Platform.</sub>
</div>
