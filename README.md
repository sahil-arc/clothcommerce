# Cloth Commerce

A premium fashion e-commerce experience built with React, Vite, and Tailwind CSS. The project has been refactored from a starter-style interface into a polished, editorial storefront that aligns with the repository’s design documentation and layout architecture.

## Project Overview

Cloth Commerce is a modern frontend e-commerce platform focused on premium presentation, clear product discovery, and a calm luxury shopping experience. The current implementation emphasizes:

- A light, premium visual system with soft neutrals and refined contrast
- Editorial-style home page sections and curated product storytelling
- Responsive layouts for browsing, cart, checkout, account, and support flows
- Consistent shared components for buttons, inputs, headers, footers, and page shells
- Routing for core store, account, and informational experiences

## Tech Stack

- React 18+
- Vite
- Tailwind CSS
- React Router DOM
- JavaScript and TypeScript support
- ESLint-ready project setup

## Folder Structure

- src/components/common - Shared primitives such as Button, Input, PageHeader, and SectionTitle
- src/components/home - Home page sections including Hero, Features, FashionCollections, TrendSection, and Newsletter
- src/components/layout - Header, Navbar, Footer, and mobile navigation shell
- src/components/product - Product cards, product grid, search, filters, sort, and related UI
- src/components/cart - Cart and checkout supporting components
- src/pages - Route-level pages for store, auth, dashboard, and support experiences
- src/routes - Application route configuration
- src/layout - Layout wrappers for public, auth, and dashboard views

## Current Features

- Premium home page with hero, featured collections, trending content, best sellers, testimonials, and newsletter
- Product browsing and product card UI
- Cart and checkout presentation
- Authentication entry screens for login and registration
- Additional commerce, content, and account routes including wishlist, orders, support, blog, brands, and more
- Responsive navigation and refined card-based layouts
- Shared design system styling applied across the app

## Completed Pages

- Home
- Products
- Product details
- Cart
- Checkout
- Wishlist
- About
- Contact
- Login
- Register
- Forgot password
- Reset password
- OTP verification
- Email verification
- Orders
- Profile
- Addresses
- Saved cards
- Notifications
- Reviews
- Recently viewed
- Compare products
- Offers
- Blog
- Blog details
- Lookbook
- Brands
- Brand details
- Support
- Shipping
- Payment
- Order success
- Order failed
- Track order
- FAQ
- Privacy policy
- Terms
- Refund policy
- Maintenance
- Coming soon
- 404 / error state

## Completed Components

- Button
- Input
- PageHeader
- SectionTitle
- Header
- Navbar
- Footer
- Hero
- Features
- FashionCollections
- TrendSection
- BestSeller
- Banner
- Newsletter
- Testimonials
- BrandLogos
- AIMarketing
- ProductCard
- ProductGrid
- SearchBar
- FilterSidebar
- CartSummary

## Routing Status

The application includes routing for:

- Public storefront pages
- Product discovery and detail flows
- Cart and checkout experiences
- Authentication and account recovery flows
- Account dashboard and utility pages
- Informational and support content pages

## Design System Integration

The implementation now follows a documented premium fashion language with:

- Light neutral surfaces and elegant contrast
- Soft shadows and rounded card treatments
- Refined spacing and editorial page rhythm
- Consistent typography and component behavior
- Premium hover interactions and elevated visual hierarchy

## Responsive Support

The UI has been adjusted for a wide range of breakpoints including mobile, tablet, laptop, and desktop layouts. Major layouts use flexible spacing and stacked behavior on smaller screens to avoid overflow and preserve balance.

## Animation & Interaction Status

- Subtle hover transitions and card elevation
- Smooth button and link feedback
- Soft section and component motion
- Premium, low-noise interaction styling

## Accessibility Status

- Clear semantic structure for major sections
- Focus states on interactive controls
- Readable contrast and content hierarchy
- Accessible layout behavior for forms and navigation

## Performance Optimizations

- Lightweight shared components
- Responsive image-friendly layout patterns
- Reduced visual clutter and unnecessary chrome
- Simple, maintainable styling system based on Tailwind utilities

## Project Architecture

The app uses a modular route-driven architecture:

1. Public layout renders shared shell components
2. Route-level pages supply the specific content experience
3. Shared components handle repeated UI patterns
4. Tailwind styles centralize the design language and spacing system

## Remaining Roadmap

The storefront is now visually aligned with the documentation, but the project can still be expanded with:

- Real product data and backend integration
- Checkout flow logic and persistence
- Dynamic search, filters, and category data
- Animation refinements and richer motion states
- CMS or content-driven blog and brand content
- Testing and production readiness polish

## Next Development Phase

The next phase should focus on:

- Connecting the UI to real commerce data
- Implementing checkout and account workflows
- Expanding product detail and inventory behavior
- Adding automated tests and production hardening

## Installation

```bash
npm install
```

## Development Commands

```bash
npm run dev
```

```bash
npm run build
```
