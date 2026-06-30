# Layout Architecture

This document defines the complete UI layout architecture for the premium modern e-commerce platform. It is the official layout system reference for designers, product teams, and frontend engineers.

The layout language blends:
- Apple minimalism
- Nike product focus
- Shopify commerce clarity
- Vercel clean structure
- Linear precision
- Framer motion-aware design
- Awwwards storytelling

Layouts should be scalable, reusable, responsive, accessible, and performance-first.

---

## 1. Layout Philosophy

### Why layouts matter
Layouts matter because they form the foundation for how content is discovered, understood, and acted upon. They define the structure that channels attention, supports readability, and creates trust.

### Visual hierarchy
A strong visual hierarchy helps users distinguish primary actions, important content, and secondary details. It relies on spacing, scale, alignment, typography, and layout rhythm.

### Content flow
Content flow is the path users take through a page. A premium layout guides users from hero to conversion, from discovery to checkout, without friction.

### User journey
Layouts should support the full customer journey: browsing, discovery, product exploration, checkout, account management, and support.

### Consistency rules
Use repeated layout patterns, standardized spacing, and shared grid logic. Consistency reduces cognitive overhead and creates a coherent brand experience.

### Whitespace philosophy
Whitespace is a design asset. Use generous breathing room to emphasize product detail, elevate premium content, and create calm visual fields.

### Component composition
Layouts are composed of reusable sections, blocks, and shells. Each component should be self-contained, flexible, and adapt to multiple contexts.

---

## 2. Global Layout Architecture

### Announcement Bar
- Purpose: surface time-sensitive messaging or promotions.
- Position: top-most fixed area above the header.
- Spacing: compact with comfortable line-height.
- Responsive behavior: collapses to a single row or dismisses on mobile.
- Animation behavior: subtle slide or fade entrance.

### Top Header
- Purpose: utility links, shipping notices, authentication status.
- Position: directly below announcement bar or at page top.
- Spacing: small vertical padding with clear separation.
- Responsive behavior: hides secondary items behind a menu on mobile.
- Animation behavior: simple fade and opacity transitions.

### Main Navigation
- Purpose: primary access to categories, search, account, and cart.
- Position: immediately below the top header.
- Spacing: ample horizontal breathing room.
- Responsive behavior: collapses into mobile navigation with drawer or overlay.
- Animation behavior: smooth reveal and hover transitions.

### Breadcrumb Area
- Purpose: show user location and hierarchy.
- Position: above the page header in content areas.
- Spacing: minimal but clear separation.
- Responsive behavior: collapses to a single line with ellipsis for long paths.
- Animation behavior: fade on load.

### Page Header
- Purpose: anchor page context with title and actions.
- Position: top of page content.
- Spacing: generous vertical padding and clear heading hierarchy.
- Responsive behavior: stacks title and actions on smaller screens.
- Animation behavior: entrance from below with soft opacity.

### Main Content
- Purpose: host the page’s primary experience.
- Position: central area of the page layout.
- Spacing: responsive gutters, comfortable container width.
- Responsive behavior: full-width on mobile, centered content on desktop.
- Animation behavior: content sections reveal progressively.

### Sidebar (where applicable)
- Purpose: secondary navigation, filters, or support content.
- Position: to the left or right of main content.
- Spacing: sticky top offset with vertical breathing room.
- Responsive behavior: collapses to a drawer or bottom sheet on mobile.
- Animation behavior: slide and opacity on open.

### CTA Sections
- Purpose: reinforce key actions or promotions.
- Position: between content sections or at page bottom.
- Spacing: generous padding and prominent separation.
- Responsive behavior: full-width on mobile, constrained on desktop.
- Animation behavior: slide up or fade in on scroll.

### Newsletter
- Purpose: collect subscriptions and remind users of updates.
- Position: before footer or within content flows.
- Spacing: prominent section spacing with a clear callout.
- Responsive behavior: stacks inputs and text on mobile.
- Animation behavior: soft reveal with a slight scale.

### Footer
- Purpose: provide global navigation, legal links, and support.
- Position: bottom of the page.
- Spacing: balanced sections, distinct columns.
- Responsive behavior: collapses columns to stacked groups.
- Animation behavior: fade up on page end.

### Back To Top
- Purpose: return users to the top of long pages.
- Position: bottom-right floating control.
- Spacing: unobtrusive padding.
- Responsive behavior: hides on very small viewports if needed.
- Animation behavior: slide the button in and out.

### Floating Support Button
- Purpose: offer fast access to chat, help, or quick actions.
- Position: lower corner, above Back To Top.
- Spacing: safe margin from edges.
- Responsive behavior: remain visible without obscuring content.
- Animation behavior: subtle entry with hover accent.

### Cookie Banner
- Purpose: compliance notification and consent action.
- Position: bottom of viewport.
- Spacing: compact with high readability.
- Responsive behavior: full-width on mobile.
- Animation behavior: slide and opacity on show/hide.

### Progress Indicator
- Purpose: provide reading or checkout progress feedback.
- Position: top of content or sticky within a panel.
- Spacing: thin line or compact display.
- Responsive behavior: simple on smaller screens.
- Animation behavior: smooth width changes.

### Loading Overlay
- Purpose: indicate content is loading or saving.
- Position: full-screen or section cover.
- Spacing: centered status messaging.
- Responsive behavior: scalable and accessible across devices.
- Animation behavior: subtle shimmer or spinner motion.

---

## 3. Main Layout

### Structure
- AnnouncementBar
- Header
- Navbar
- Search Overlay
- Breadcrumb
- Page Content (Outlet)
- Newsletter
- Footer
- Floating Buttons
- Scroll Progress
- Back To Top

### Responsibilities
- **AnnouncementBar:** manage transient messaging and promotional visibility.
- **Header:** house site utilities, branding, and account actions.
- **Navbar:** provide primary category discovery and key navigation.
- **Search Overlay:** surface search in a focused, full-screen experience.
- **Breadcrumb:** expose page hierarchy and navigation context.
- **Page Content:** render the current route’s content within a consistent container.
- **Newsletter:** offer an opt-in moment without disrupting flow.
- **Footer:** close the page with navigation, legal, and brand trust.
- **Floating Buttons:** keep help and shortcuts accessible.
- **Scroll Progress:** reinforce journey progress on long pages.
- **Back To Top:** ensure fast recovery from deep scroll.

---

## 4. Authentication Layout

### Login
- Use a centered or split-screen layout.
- Place the form in the primary visual zone.
- Keep secondary content minimal.

### Register
- Follow login layout structure with supportive brand storytelling.
- Prioritize fields, security reminders, and privacy details.

### Forgot Password
- Use a single-column form experience with clear steps.
- Keep distractions to a minimum.

### OTP
- Use a compact focused panel with clear instructions.
- Include progress messaging and resend controls.

### Reset Password
- Present a clean form with validation state and confirmation.
- Keep the layout calm and trustworthy.

### Split Screen Layout
- Use premium imagery or product storytelling on one side.
- Keep the form area crisp, with strong contrast.

### Centered Layout
- Keep focus on the authentication form.
- Use generous whitespace around the panel.

### Illustration Placement
- Place illustrations in the split side or as a light background accent.
- Avoid overpowering the form area.

### Background Rules
- Use subtle gradients, texture, or blurred content.
- Keep backgrounds muted and supportive.

---

## 5. Product Layout

### Product Gallery
- Position as the dominant left or top visual area.
- Support with thumbnails, zoom, and alternate views.

### Product Details
- Place title, price, options, and actions clearly.
- Use spacing to separate product copy, attributes, and purchase actions.

### Sticky Purchase Panel
- Keep purchase controls visible on desktop.
- Use a sticky container on large screens and a fixed CTA on mobile.

### Specifications
- Present technical details and attributes in a structured section.
- Use tabs or accordions for dense content.

### Reviews
- Place reviews below the product details.
- Use summary cards and progressive reveal.

### Related Products
- Recommend complementary items below the main content.
- Keep the section visually distinct.

### Recently Viewed
- Surface personalized history with a compact card layout.
- Use a horizontal carousel or grid.

### FAQ
- Place FAQ near reviews or purchase support areas.
- Use collapsible sections for readability.

### CTA Banner
- Use a narrow promotional strip or CTA block near the bottom.
- Keep the layout tight and action-focused.

---

## 6. Collection Layout

### Hero Banner
- Use a prominent hero area with category messaging.
- Keep the hero clear and supportive of exploration.

### Filter Sidebar
- Position filters to the left on desktop, drawer on mobile.
- Use grouping, headings, and sticky behavior.

### Sorting Bar
- Place above the product grid with clear controls.
- Keep layout compact and responsive.

### Product Grid
- Use a consistent grid with product cards.
- Support image ratio and flexible row behavior.

### Pagination
- Place at the bottom of product results.
- Keep controls easy to scan and operate.

### Infinite Scroll
- Use only when it enhances browsing flow.
- Provide clear loading feedback and optional pagination fallback.

### Recommendation Section
- Include curated suggestions below the grid.
- Use a separate visual zone.

---

## 7. Checkout Layout

### Checkout Stepper
- Place at the top or side to show progress.
- Keep steps clear and linear.

### Address
- Use sections for billing and shipping.
- Keep form layout simple with clear headings.

### Shipping
- Display shipping options in cards or list form.
- Keep the layout stable and easy to compare.

### Payment
- Group payment methods and recap information.
- Use secure visual treatment.

### Order Summary
- Keep summary visible with pricing breakdown.
- Use a sticky sidebar on desktop.

### Sticky Sidebar
- Keep totals and CTAs visible as users scroll.
- Use a compact, persistent layout.

### Trust Badges
- Place trust signals near the CTA and summary.
- Keep them subtle and credible.

---

## 8. Profile Dashboard Layout

### Sidebar
- Use a vertical navigation panel for account areas.
- Keep labels concise and icons clear.

### Content Area
- Render sections in a spacious main area.
- Use cards and grouped sections.

### Profile Card
- Place user identity and quick actions at the top.
- Use strong visual hierarchy.

### Orders
- Present recent orders in a list or card layout.
- Use status labels and action buttons.

### Wishlist
- Use grid or list format for saved items.
- Keep the layout consistent with product pages.

### Addresses
- Present addresses in cards with edit actions.
- Use clear spacing and grouping.

### Notifications
- Use stacked message panels.
- Keep the layout easy to scan.

---

## 9. Contact Layout

### Hero
- Use a clean hero with context and next steps.
- Keep hero messaging concise.

### Information Cards
- Use cards for contact channels and support details.
- Keep each card distinct.

### Map
- Place map content in a clear, proportional area.
- Use a responsive embed or collapsible view.

### Form
- Keep the contact form accessible and straightforward.
- Use clear field groups and submit actions.

### FAQ
- Provide answers for common inquiries.
- Keep the layout easy to scan.

### Support Cards
- Use cards for support topics or resources.
- Keep the layout modular.

---

## 10. About Layout

### Hero
- Use a storytelling hero with brand positioning.
- Keep the introduction bold and simple.

### Story
- Arrange narrative sections with alternating visuals.
- Use spacious layouts for readability.

### Mission
- Present mission statements with strong typographic hierarchy.
- Keep the layout intentional.

### Vision
- Use visual anchors for future direction.
- Keep the section aspirational.

### Values
- Present values in a grid or cards.
- Use consistent iconography and spacing.

### Statistics
- Use counter panels or metric cards.
- Keep the layout clean and authoritative.

### Timeline
- Use a vertical or horizontal timeline.
- Keep the progression clear.

### Awards
- Present awards or recognition in a compact strip.
- Keep visual weight balanced.

### Team
- Use a card grid for people.
- Keep portraits and text aligned.

### Career CTA
- Place a career call-to-action at page end.
- Keep it bold and directional.

---

## 11. Footer Layout

### Footer Columns
- Organize content into logical columns.
- Use headings and consistent spacing.

### Brand Area
- Include logo, tagline, and trust messaging.
- Keep it prominent but balanced.

### Quick Links
- Group navigation links by category.
- Keep links concise.

### Categories
- Surface top shopping categories.
- Use a compressed list format.

### Support
- List help and contact resources.
- Keep access easy.

### Newsletter
- Include a compact signup form.
- Keep the field and CTA responsive.

### Social Links
- Place social icons clearly.
- Keep icons spaced and accessible.

### Copyright
- Add a small legal note.
- Keep it unobtrusive.

### Legal Links
- Include privacy, terms, and policies.
- Keep the text readable.

### Payment Icons
- Display accepted payment badges.
- Keep them subtle and aligned.

---

## 12. Header Layout

### Announcement Bar
- Surface promotions or shipping messages.
- Keep type small and the layout flexible.

### Top Utility Bar
- Include account, currency, and language controls.
- Keep utility actions accessible.

### Logo
- Place the logo in the leftmost primary zone.
- Keep the logo margin generous.

### Navigation
- Use clear categories with a balanced layout.
- Keep the nav row readable across breakpoints.

### Search
- Provide a prominent search entry point.
- Use overlay or inline search depending on layout.

### Wishlist
- Place a wishlist icon in the utility area.
- Keep the count indicator legible.

### Cart
- Surface cart access with a clear badge.
- Keep the cart action easy to find.

### Account
- Provide account access and status.
- Keep the layout simple.

### Language
- Place language switcher discreetly.
- Keep it accessible and usable.

### Currency
- Place currency selector in the utility zone.
- Keep it stable on smaller screens.

### Responsive Navigation
- Collapse navigation into a hamburger or tabbed menu on mobile.
- Use a drawer or overlay for mobile nav.

### Mega Menu
- Use a wide panel with category groups and featured content.
- Keep the layout consistent and easy to scan.

### Sticky Behavior
- Enable sticky header behavior at scroll.
- Keep the compact sticky layout effective and non-invasive.

---

## 13. Sidebar Layouts

### Filter Sidebar
- Use on collection pages.
- Keep groups clearly separated.
- Collapsed to drawer on mobile.

### Dashboard Sidebar
- Use for account and profile areas.
- Keep navigation vertical and stable.

### Mobile Sidebar
- Use a slide-in panel for mobile navigation.
- Keep touch targets large.

### Cart Drawer
- Use a right-side drawer for cart previews.
- Keep the drawer content clear and quick.

### Search Drawer
- Use a full-screen or partial overlay.
- Keep search results accessible.

---

## 14. Responsive Layout Rules

### Desktop (1600px+)
- Container width: 1440px max.
- Margins: generous outer spacing.
- Padding: large horizontal padding.
- Columns: 12-column grid with wide gutters.
- Section spacing: ample vertical rhythm.

### Large Desktop
- Container width: 1280px.
- Margins: strong separation.
- Padding: comfortable horizontal padding.
- Columns: 12-column grid.
- Section spacing: balanced.

### Laptop
- Container width: 1100px.
- Margins: moderate.
- Padding: standard horizontal.
- Columns: 12-column grid with narrower gutters.
- Section spacing: consistent.

### Tablet
- Container width: 720px–900px.
- Margins: compact.
- Padding: moderate.
- Columns: 8-column grid.
- Section spacing: efficient and readable.

### Large Mobile
- Container width: 100% with side padding.
- Margins: narrow.
- Padding: responsive horizontal padding.
- Columns: 4-column grid.
- Section spacing: sufficient for touch.

### Small Mobile
- Container width: 100%.
- Margins: minimal outer spacing.
- Padding: smaller but comfortable.
- Columns: 4-column simplified layout.
- Section spacing: stack-first and clear.

---

## 15. Grid System

### 12-column desktop grid
- Use for large layout structures and content alignment.
- Maintain consistent gutters and nested grids.

### 8-column tablet grid
- Use for mid-size layouts and section composition.
- Keep flexibility for two- and three-column blocks.

### 4-column mobile grid
- Use for compact mobile stacks.
- Support full-width and half-width card layouts.

### Container max widths
- Desktop: 1440px.
- Large desktop: 1280px.
- Laptop: 1100px.
- Tablet: 900px.
- Mobile: fluid with side padding.

### Gutters
- Desktop: 32px.
- Tablet: 24px.
- Mobile: 16px.

### Margins
- Use consistent outer margins to frame content.
- Adjust to viewport size for comfortable reading.

### Alignment
- Align key elements to grid columns.
- Use center alignment for hero and immersive sections.

---

## 16. Section Templates

### Hero
- Full-width hero with headline, visual, and CTA.
- Use a clear content hierarchy and large spacing.

### Feature Section
- Use icon-led feature cards in a row or grid.
- Keep copy concise and visually aligned.

### Category Section
- Present category cards with imagery and labels.
- Use consistent card sizing and spacing.

### Product Grid
- Use a balanced product card layout.
- Support filtering, sorting, and reliable spacing.

### Banner
- Use a full-width or constrained promotional strip.
- Keep the message direct and action-oriented.

### Split Section
- Use paired copy and imagery or product visuals.
- Keep the content side distinct and balanced.

### Testimonials
- Use cards or quote blocks with author details.
- Keep spacing generous.

### Newsletter
- Use a concise sign-up panel with simple fields.
- Keep the section visually separate.

### FAQ
- Use clean accordion groups.
- Keep the layout easy to scan.

### Blog
- Use card or list format for recent stories.
- Keep the layout editorial and spaced.

### CTA
- Use a strong call-to-action section with a clear visual hierarchy.
- Keep the CTA prominent and well-spaced.

---

## 17. Navigation Flow

### Home
- Gateway to categories, promotions, and featured products.

### Products
- Entry point to category browsing and product discovery.

### Category
- Filtered product listings with hero context.

### Product Details
- Product imagery, options, reviews, and purchase actions.

### Cart
- Product review, quantity adjustments, and checkout entry.

### Checkout
- Guided purchase flow with progress and summary.

### Wishlist
- Saved product collection with action controls.

### About
- Brand story, values, and company narrative.

### Contact
- Support access, form submission, and location details.

### Login
- Entry to account access and security.

### Profile
- Personal account management and order history.

### Orders
- Order list, details, and tracking.

### 404
- Recovery path with helpful navigation.

---

## 18. Empty Layout States

### Empty Cart
- Use a reassuring message, illustration, and return path.
- Keep layout centered and calm.

### Empty Wishlist
- Use a gentle prompt to continue shopping.
- Keep content balanced.

### No Products
- Use helpful messaging and alternate category suggestions.
- Keep the layout supportive.

### Search Empty
- Provide refinements and suggestions.
- Keep the layout clear and functional.

### 404
- Offer navigation back to home or discovery.
- Keep the layout brand-forward.

### Error
- Present a simple recovery option.
- Keep messaging clear and calm.

### Maintenance
- Use a focused announcement layout.
- Keep the page minimal and informative.

---

## 19. Scroll Behavior

### Sticky Header
- Keep the header accessible while preserving content.
- Use compact sticky layout with subtle background.

### Sticky Sidebar
- Enable sidebar content to stay visible on desktop.
- Keep sticky behavior within the content area.

### Scroll Snap
- Use sparingly for immersive sections or galleries.
- Keep the experience smooth and intentional.

### Smooth Scroll
- Use for anchor navigation and story sections.
- Keep motion fluid and fast.

### Parallax Zones
- Add depth through layered movement.
- Keep parallax controlled and not overpowering.

### Reveal Zones
- Trigger section reveals as content enters view.
- Use soft motion and minimal delay.

### Pinned Sections
- Pin critical storytelling sections in place.
- Use only when the narrative benefits.

---

## 20. Layout Animation Rules

### Navbar reveal
- Animate the navbar into view with fade and slide.
- Keep motion smooth and non-distracting.

### Section spacing animation
- Use spacing adjustments to soften layout shifts.
- Avoid sudden jumps.

### Page transitions
- Animate route changes with layered fade and movement.
- Keep transitions premium and coherent.

### Footer reveal
- Fade the footer upward as the user reaches the end.
- Keep the reveal calm.

### Sidebar slide
- Use smooth slide for sidebar entry.
- Keep the motion stable.

### Drawer animation
- Use edge-based slide with supporting backdrop.
- Keep interaction crisp.

### Modal animation
- Use soft scale and fade.
- Keep the modal entrance grounded.

### Search overlay animation
- Animate overlay opacity and search panel reveal.
- Keep focus immediate.

---

## 21. Accessibility

### Skip Links
- Provide skip links for keyboard users.
- Ensure they are visible on focus.

### Keyboard Navigation
- Ensure all layout controls are keyboard operable.
- Maintain a logical tab order.

### Focus Management
- Keep focus within modal and drawer overlays.
- Move focus to key content on route change.

### ARIA Landmarks
- Use `header`, `nav`, `main`, `aside`, `footer`.
- Keep regions semantically meaningful.

### Semantic Regions
- Organize page structure with clear semantic sections.
- Avoid purely decorative markup.

---

## 22. Performance

### Lazy Layout Loading
- Load non-critical layout sections only when needed.
- Use code splitting for major route layouts.

### Code Splitting
- Split layouts by route and feature.
- Keep initial page shell light.

### Route-Based Layouts
- Use dedicated layouts per route family.
- Avoid overloading a single monolithic layout.

### Image Lazy Loading
- Defer non-critical imagery.
- Use placeholders to preserve layout.

### Intersection Observer
- Trigger layout reveals on viewport entry.
- Use it for animations and lazy loading.

---

## 23. File Organization

### layout/
- `MainLayout`
- `AuthLayout`
- `CheckoutLayout`
- `DashboardLayout`
- `ProductLayout`
- `CollectionLayout`
- `ErrorLayout`

### Recommended usage
- **MainLayout:** homepage, about, contact, general marketing, and product list pages.
- **AuthLayout:** login, register, forgot password, OTP, reset password.
- **CheckoutLayout:** checkout flow and order confirmation.
- **DashboardLayout:** profile, orders, wishlist, addresses, notifications.
- **ProductLayout:** product detail pages.
- **CollectionLayout:** category and search result pages.
- **ErrorLayout:** 404, maintenance, and error states.

Keep layout files organized by responsibility and route family. Each layout should compose shared sections and route-specific containers.

---

## 24. Best Practices

### Do
- Use consistent spacing and grid rules.
- Keep layout structures reusable.
- Prioritize readability and clear content flow.
- Build layouts that support responsive adaptation.
- Use layout patterns that reinforce trust and premium quality.

### Don't
- Create one-off layouts without reuse.
- Overcrowd pages with too many competing sections.
- Use fixed widths that break on smaller screens.
- Hide content behind complex visual arrangements.
- Ignore accessibility or performance in layout decisions.

### Spacing Rules
- Use a system of modular spacing tokens.
- Keep outer margins and inner padding consistent.
- Use larger gaps for premium sectional separation.

### Responsive Rules
- Start with mobile-first layout.
- Expand into tablet and desktop using columns.
- Use stack-first patterns on narrow screens.

### Accessibility Rules
- Use semantic layout markup.
- Keep focus states visible.
- Support keyboard and screen reader navigation.

### Animation Rules
- Use layout animation sparingly.
- Keep transitions smooth and predictable.
- Use motion to support content flow.

### Performance Rules
- Avoid heavy layout recalculations.
- Keep the page shell lightweight.
- Optimize images and defer non-essential sections.

### Consistency Rules
- Reuse spacing, grid, and component layout patterns.
- Align content to shared container widths.
- Keep layout terminology and section names consistent.

---

This layout architecture is the official structure for the premium e-commerce platform. It ensures the experience is elegant, usable, scalable, and aligned with world-class product design standards.