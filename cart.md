# Cart Page Blueprint

This document defines the premium Cart page experience for a modern luxury e-commerce platform. It is written as the official specification for architecture, UX, conversion, trust, motion, responsive behavior, accessibility, and product strategy.

## 1. Cart Philosophy

Purpose of the Cart page
- The Cart page is the final moment of purchase consideration before the customer commits to checkout. It must reconcile excitement with clarity, reduce friction, and transform intent into action.

User psychology
- Customers arrive here with purchase intent, comparison mindset, and risk aversion. The page should honor their desire for confidence, control, and fast progress.
- The Cart is an emotional checkpoint: reassure, simplify, and minimize doubt with an elegant layout and thoughtful messaging.

Purchase confidence
- Show clear product details, totals, delivery promises, and trust signals immediately.
- Use savings and guarantees to reinforce value without distracting from the primary checkout action.

Trust building
- Surface secure checkout messaging, payment acceptance, return policies, and support access close to the CTA.
- Keep brand tone premium and honest: no hidden fees, no surprises, no confusion.

Checkout readiness
- Ensure the cart is reviewable, editable, and complete. Every element should answer the question, "Am I ready to pay?"
- Provide a frictionless path to checkout while preserving the ability to continue shopping.

Cart abandonment prevention
- Use urgency cues only when genuine: low stock warnings, limited-time offers, free shipping thresholds, and progress feedback.
- Offer smart alternatives: save for later, move to wishlist, or recover checkout with a prominent yet gentle secondary path.

Conversion optimization
- Make the primary checkout CTA dominant, persistent, and context-aware.
- Add relevant recommendations and cross-sell placements that feel helpful rather than disruptive.
- Keep cognitive load low with an uncluttered product grid, clear quantity controls, and fast trust-building sections.

## 2. User Journey

### Product Added
- The journey begins when a customer adds a product from browse, product detail, or quick-shop flow.
- The site immediately provides a contextual mini cart or drawer animation, confirming the add and showing the updated item count and subtotal.
- The mini cart suggests the best next step: view cart, continue shopping, or checkout.

### Mini Cart
- A lightweight overlay accessible from every page that offers a fast preview of cart contents.
- It should show the latest product, total amount, and a clear path to the Cart page.
- Use subtle motion to draw attention without interrupting browsing.

### Cart Drawer
- For quick edits, a drawer provides a compact experience for cart review on desktop and tablet.
- The drawer should allow quantity updates, removal, coupon entry, and checkout initiation.
- It is not a replacement for the Cart page; it is a fast-action layer for short sessions.

### Cart Page
- The Cart page is the full review destination where customers finalize their order.
- It presents products, totals, shipping estimate, coupons, recommendations, and checkout readiness in a single, scannable layout.

### Update Quantity
- Quantity management is immediate, intuitive, and safe.
- Provide plus/minus controls, a manual input option, and real-time subtotal updates.
- Ensure changes are reflected in the summary immediately, with optimistic feedback and loading states when a server call is needed.

### Remove Item
- Removing an item should feel deliberate and reversible.
- Offer a contextual undo toast, and keep the page height stable during removal.
- The remove action should also preserve product data for quick re-add in case of accidental removal.

### Save for Later
- Offer a save-for-later action for items customers want to keep without checking out today.
- Saved items remain accessible in a designated section or user account list.
- This reduces abandonment by providing a low-commitment option.

### Apply Coupon
- Coupons should be easy to enter and validate.
- Provide success feedback, error messages, and clear discount summaries with applied values.
- Allow removing or replacing the coupon without disrupting the cart.

### Shipping Estimate
- Let customers estimate shipping and delivery without leaving the page.
- Use country, state, and postal inputs to return accurate costs and delivery windows.
- Clearly explain how shipping and tax are calculated.

### Review Order
- Reassure customers with a structured order review section.
- Highlight product details, totals, savings, shipping, and delivery.
- Keep the review concise yet complete.

### Proceed to Checkout
- The primary action should be obvious, prominent, and available from both the main content area and the sticky summary.
- Use action copy that feels premium and appropriate for the brand, e.g. "Secure Checkout", "Complete Order", or "Proceed to Payment."

### Continue Shopping
- Provide a subtle but accessible path back to shopping.
- Reinforce the cart as part of the shopping journey instead of a dead end.
- Use this path to reduce churn and encourage additional purchases.

## 3. Complete Page Structure

Exact section order and rationale:

1. Announcement Bar
- Brief brand messaging for shipping, limited-time offers, or premium perks.
- Sets expectations and reinforces urgency or service quality.

2. Header
- Brand identity, search, account, and cart access.
- Maintains persistent navigation for users who want to continue browsing.

3. Navbar
- Secondary navigation to collections, best sellers, support, and account.
- Ensures the cart stays connected to the storefront ecosystem.

4. Breadcrumb
- Provides context and a clear path back to catalog or category.
- Supports orientation and reduces anxiety about losing place.

5. Page Header
- Page title, item count, and a brief reassurance statement.
- Establishes the purpose of the page and what the customer can do next.

6. Cart Items List
- The heart of the page: each product card with details and controls.
- Users review, edit, and confirm every item here.

7. Product Cards
- Individual items are presented as premium, card-based modules.
- Each card communicates brand, variant, pricing, and action affordances.

8. Quantity Controls
- Embedded within each product card for fast adjustments.
- Must feel tactile and precise.

9. Price Summary
- A summary column or section that provides the cost breakdown.
- Anchors the page with subtotal, discounts, shipping, and total.

10. Coupon Section
- A visible, accessible input for discount codes or gift cards.
- Encourages savings and feels easy to use.

11. Shipping Estimator
- Enables customers to confirm shipping charges without leaving.
- Reduces surprise fees and supports checkout confidence.

12. Gift Options
- Allow gift wrap, gift message, or special packaging if applicable.
- Adds premium service value for gift buyers.

13. Order Notes
- A lightweight field for special instructions or delivery notes.
- Increases personalization and reduces fulfillment friction.

14. Recommended Products
- Thoughtfully placed cross-sell and upsell recommendations.
- Should feel like helpful suggestions, not distractions.

15. Frequently Bought Together
- Offer bundles that make sense based on the current cart.
- Increases average order value when presented as relevant complements.

16. Recently Viewed
- Remind customers of items they considered before adding the cart.
- Supports quick return to earlier interest products.

17. Trust Badges
- Reinforce secure checkout, warranty, return policy, and support.
- Positioned near the CTA to lower friction.

18. Secure Checkout Banner
- A persistent reminder of safe payment and premium service.
- Supports the final decision to proceed.

19. FAQ Preview
- Answer the most common cart and checkout questions.
- Reduces hesitation and preempts objections.

20. Newsletter
- Optional subscription invitation for brand engagement.
- Should be unobtrusive and secondary to purchase flow.

21. Footer
- Standard site links, policies, contact, and support.
- Completes the page structure with familiar navigation.

## 4. Cart Item Blueprint

Product Image
- Large, high-quality thumbnail with quick preview.
- Use a hover-zoom or swipe gallery for multi-image products on desktop/tablet.

Product Name
- Prominent product title with brand copy and variant name.
- Should be searchable and link back to the product page.

Brand
- Display the brand subtly for trust and recognition.
- Useful for multi-brand marketplaces.

Category
- Secondary metadata for context, especially in cross-category carts.
- Helps users recall why they selected the item.

Variant
- Show selected variant details such as color, material, or finish.
- Make it easy to edit variant when available.

Color
- Use a small swatch or label to communicate the chosen color.
- Ensure high contrast and accessible labeling.

Size
- Display chosen size with easy edit access.
- Include size change options if the product supports it.

Price
- Show the current price clearly.
- If multiple unit prices are possible, highlight the active one.

Discount
- Display savings from sale price, promotions, or bundle deals.
- Use visually distinct labels like "Saved" or "Discounted".

Quantity
- Include a compact quantity control plus input field.
- Provide immediate feedback for quantity changes.

Subtotal
- Show the line total for the item.
- Update instantly as quantity changes or coupons are applied.

Stock Status
- Display availability: in stock, low stock, or backordered.
- Use color-coded messaging that remains calm and premium.

Delivery Estimate
- Provide an estimated delivery date range or shipping window.
- Reinforces readiness and helps set expectations.

Remove
- A clear button or text action for item removal.
- Requires a conservative visual style to avoid accidental taps.

Move to Wishlist
- Offer an alternative action for customers not ready to delete.
- Supports retention through personalized lists.

Save for Later
- A dedicated control that preserves the item for a future purchase.
- Presents a lower-commitment path than removal.

## 5. Quantity Management

Increase
- Use a plus button that is large enough for pointer and touch input.
- Animate the increment action with a subtle pulse or count animation.

Decrease
- Use a minus button with safe spacing and a confirmable transition to remove state when reaching one.
- Keep the control predictable and easy to target.

Manual Input
- Allow a manual numeric input field for customers who prefer fast entry.
- Validate entries immediately and normalize values to the allowed range.

Maximum Quantity
- Enforce a maximum quantity based on inventory and purchase limits.
- Provide inline messaging when the maximum is reached.

Minimum Quantity
- The minimum should be 1 for most items, with a move-to-wishlist or remove option if the customer wants to drop it.
- Prevent invalid zero or negative values.

Out of Stock
- When an item is unavailable, show a clear out-of-stock state with recovery options.
- Offer notifications for restock or save-for-later options.

Loading State
- Use skeleton controls or subtle spinners when quantity updates are communicating with the server.
- Keep the rest of the card visible and stable.

## 6. Coupon System

Coupon Input
- Place the coupon entry field in the summary area and also in the inline cart controls when space allows.
- Label it clearly: "Gift card or promo code." 

Apply Button
- Use a strong apply action with immediate validation.
- Disable the apply button while validation is pending.

Success State
- Confirm applied discounts with a success message and badge.
- Show the discount amount in the order summary.

Error State
- Provide clear, human-friendly error text for invalid or expired codes.
- Avoid harsh language; explain the issue and next step.

Remove Coupon
- Allow customers to remove or replace a coupon easily.
- Reflect the change in totals instantly.

Discount Summary
- Show the coupon value separately and transparently.
- Include line items for promotions, product discounts, and coupon savings.

Gift Card Support
- Accept gift cards with the same interface as promo codes.
- Show the remaining gift card balance and amount applied.

## 7. Order Summary

Subtotal
- Display the product subtotal first.
- Keep the typography clean and easy to scan.

Discount
- List product savings and promotional markdowns.
- Make the savings explicit.

Coupon Discount
- Show the coupon amount on its own row.
- Use green or neutral brand color semantics.

Shipping Cost
- Display shipping charges after discounts.
- If shipping is free, use a celebratory label like "Free shipping unlocked."

Tax
- Show tax estimates based on shipping address.
- Clarify when tax is calculated at checkout.

Estimated Total
- Show the final total prominently.
- Use bold typography and preserve whitespace around it.

Savings
- Call out total savings as a secondary highlight.
- Reinforce value with copy such as "You saved $XX today."

Proceed to Checkout CTA
- The primary CTA should be the visual anchor of the summary.
- Use action copy that feels premium and secure.

Sticky Summary on Desktop
- Keep the summary visible in a fixed column or overlay on larger screens.
- This keeps the checkout action available while scrolling through cart items.

Bottom Summary on Mobile
- Use a compact sticky bar with total and checkout CTA.
- Keep the bar lightweight and allow a quick tap to checkout.

## 8. Shipping Estimator

Country
- Provide a country selector with auto-detection when possible.
- Use the user’s locale or IP-based suggestion to reduce friction.

State
- Show a conditional state/province field when required.
- Use smart defaults and clear labels.

Postal Code
- Accept postal codes with input masking and validation.
- Provide inline help for formatting if needed.

Shipping Methods
- Show available shipping options with cost and estimated delivery.
- Prioritize best value and fastest delivery.

Estimated Delivery
- Display the expected delivery window for each method.
- Make the dates easy to read.

Shipping Cost
- Show the cost clearly aligned with the method.
- Highlight free shipping thresholds or savings incentives.

## 9. Trust & Confidence

Secure Checkout
- Reinforce security at every decision point.
- Use a badge or message like "Secure checkout with 256-bit encryption." 

Money Back Guarantee
- Present a simple guarantee for satisfaction or returns.
- Keep the language straightforward, e.g. "30-day returns, no questions asked."

Easy Returns
- Explain the return policy in a short line near the checkout CTA.
- Use an icon and concise copy.

Free Shipping
- Highlight free shipping triggers and thresholds.
- Make it aspirational: "Spend $X more for free shipping." 

SSL Badge
- Display an SSL/seal icon near payment and checkout actions.
- Reinforce security without overwhelming the design.

Payment Methods
- Show accepted payment logos for familiarity.
- Include Apple Pay, Google Pay, cards, and brand wallets as applicable.

Customer Support
- Provide a link or chat prompt for questions.
- Offer support contact near the cart summary for last-minute reassurance.

## 10. Product Recommendations

Frequently Bought Together
- Recommend modular complements that naturally pair with cart items.
- Use a bundle presentation that emphasizes savings and convenience.

You May Also Like
- Suggest relevant products based on cart content and browsing behavior.
- Keep the recommendations polished and minimal.

Recently Viewed
- Surface items the customer interacted with earlier.
- Helps recover interest and supports quick addition.

Trending Products
- Include curated trending items for social proof.
- Use this sparingly and only when it feels relevant to the cart.

Best Sellers
- Show top-selling alternatives or add-ons.
- Keep the list short and brand-appropriate.

New Arrivals
- Highlight new products when they complement the order.
- Use it as a subtle premium signal, not a distraction.

Cross-Sell
- Recommend upgrades, accessories, or styling pieces.
- Make sure each suggestion aligns with the current cart context.

Upsell
- Offer premium versions or value bundles in a tasteful way.
- Avoid aggressive tactics; let the product speak for itself.

## 11. Empty Cart State

Illustration
- Use a premium illustration or calm visual that feels on-brand.
- The illustration should convey openness and possibility, not loss.

Message
- Provide a friendly headline such as "Your cart is ready when you are." 
- Use supportive copy to invite continued discovery.

Continue Shopping CTA
- Offer a strong CTA back to collections or best sellers.
- Keep it prominent, with a clear path to browse.

Featured Categories
- Suggest top categories or curated affordances.
- Use this to help customers re-engage with the brand.

Trending Products
- Display inspiring product cards from high-performing collections.
- Encourage browsing with quality curation.

## 12. Error States

Network Error
- Show a clear state when network connectivity fails.
- Provide retry instruction and keep cart content visible when possible.

Inventory Changed
- Notify customers if an item's availability changed after add.
- Offer options to restore, adjust quantity, or remove.

Price Changed
- Alert users when a price update occurs.
- Show the new price and allow them to accept or remove the item.

Coupon Invalid
- Give specific feedback for invalid, expired, or ineligible codes.
- Offer next steps such as trying a different code or removing the entry.

Shipping Error
- Handle shipping estimate failures gracefully.
- Provide a retry button and a message explaining what went wrong.

## 13. Motion Blueprint

Cart Drawer Slide
- Use a smooth slide-in with modal overlay for the cart drawer.
- Animate the drawer from the right on desktop and from the bottom on mobile.

Product Add Animation
- Animate the mini cart badge and drawer preview when items are added.
- Use a subtle fly-to-cart or pulse effect.

Remove Animation
- Fade and collapse the removed item row with graceful timing.
- Avoid jarring layout jumps by animating height and opacity together.

Quantity Update
- Animate the badge or subtotal with a brief scale or color transition.
- Keep the motion fast and responsive.

Coupon Apply Animation
- Animate the coupon success state with a small slide or reveal.
- Use a positive green fade to confirm application.

Summary Update
- Animate totals and savings with a crossfade or number count.
- Avoid distracting movement by keeping changes subtle.

Sticky Summary
- Use a gentle slide-in when the summary becomes sticky on scroll.
- Keep the motion tied to scrolling velocity.

Recommendation Reveal
- Reveal recommended products using staggered fade-up or card scale.
- Use minimal movement to keep the focus on the content.

Scroll Animation
- Use soft reveal transitions for sections entering the viewport.
- Prefer opacity and y-offset movement with easing.

Page Transition
- Use a subtle fade or slide transition when navigating to the Cart page.
- Maintain a premium, seamless experience.

## 14. Premium Visual Effects

Glass Cards
- Use translucent card surfaces with subtle blur and layered depth.
- Keep glass effects soft and refined.

Gradient Backgrounds
- Use muted gradients behind sections to elevate visual hierarchy.
- Avoid harsh color shifts; prefer tonal gradients.

Soft Shadows
- Apply low-contrast shadows for depth, especially under cards and callouts.
- Keep shadows blurred and minimal.

Animated Counters
- Use animated quantity and summary counters for tactile feedback.
- Keep the animation short and elegant.

Floating CTA
- Use a floating checkout CTA on desktop or mobile when the summary is out of view.
- Keep it anchored and unobtrusive.

Micro Interactions
- Add hover and focus effects to buttons, cards, and inputs.
- Use subtle scaling, glow, and color transitions.

Hover Lift
- Lift product cards on hover with a slight translate and shadow change.
- Preserve clarity and avoid excessive movement.

Glow Effects
- Use soft accent glows behind premium badges or CTA areas.
- Keep glows atmospheric, not overpowering.

## 15. Responsive Blueprint

Desktop
- Two-column layout with cart items on the left and summary on the right.
- Sticky summary remains visible while scrolling through items.
- Large spacing and generous card layouts.

Large Laptop
- Maintain the two-column structure with slightly reduced spacing.
- Ensure the summary stays accessible without crowding.

Laptop
- Preserve columns but make the sidebar narrower.
- Use inline bundle recommendations below the cart when space is tighter.

Tablet
- Switch to a single-column layout with the summary following the cart items.
- Use a collapsible summary or floating CTA if the page becomes long.

Mobile
- Use a full-width stack with compact cards and a bottom sticky checkout bar.
- The summary appears as a collapsible section or drawer beneath items.

Small Mobile
- Prioritize tap targets, reduce text density, and keep interactions single-handedly accessible.
- Use a bottom fixed CTA, shorter labels, and compact form fields.

Explain:

Layout
- Desktop uses a split review/summary layout; mobile uses stacked flow.
- Maintain consistency of information ordering across breakpoints.

Sticky Summary
- Desktop summary is persistent in the viewport.
- Mobile summary becomes a bottom bar or collapsible panel.

Bottom CTA
- On mobile, keep the primary checkout action fixed at the bottom for easy access.
- The CTA should never obscure important content.

Drawer Behavior
- On tablet and mobile, the cart drawer should slide in from the bottom or side based on orientation.
- Keep overlay opacity subtle and easy to close.

Spacing
- Use generous padding on desktop and balanced spacing down to mobile.
- Maintain visual breathing room while preserving scannability.

## 16. Accessibility Blueprint

Keyboard Navigation
- Ensure every interactive element is reachable by keyboard.
- Provide logical tab order and skip-to-summary support.

ARIA Labels
- Use descriptive ARIA labels for buttons, quantity controls, and summary items.
- Announce coupon status and error messages to assistive technologies.

Focus Management
- Move focus to important updates after actions (coupon applied, item removed, error shown).
- Avoid focus traps except in drawers or modal overlays.

Screen Readers
- Announce cart counts, subtotal updates, and discount messages clearly.
- Provide semantic headings and region landmarks.

Reduced Motion
- Respect the user’s reduced motion preference in all animations.
- Use prefers-reduced-motion to switch to simpler transitions.

Touch Targets
- Maintain at least 44x44px touch areas for controls and CTAs.
- Provide adequate spacing between interactive elements.

## 17. Performance Blueprint

Lazy Loading
- Lazy load product images, recommended item images, and heavy visuals.
- Use progressive image loading for large thumbnails.

Optimistic Updates
- Apply quantity and coupon changes immediately in the UI while syncing with the server.
- Revert gracefully on error.

Image Optimization
- Serve responsive images with modern formats.
- Use appropriate compression and size variants.

Skeleton Loaders
- Use skeleton placeholders for cart content while loading.
- Keep layout stable and avoid content jumps.

Code Splitting
- Defer non-critical bundles such as recommendation widgets and FAQ previews.
- Load the core cart experience first.

Caching
- Cache cart metadata and shipping options where appropriate.
- Use client-side caching for recommendations and frequently viewed products.

Intersection Observer
- Use intersection observers for lazy loading recommendations and animating sections into view.
- Avoid expensive scroll listeners.

## 18. SEO Blueprint

Meta Strategy
- Use a concise and brand-aligned title: "Cart — [Brand Name]".
- Optimize the meta description for purchase intent and service reassurance.

Breadcrumb Schema
- Implement structured breadcrumb markup for the cart path.
- Help search engines understand page hierarchy.

Structured Data
- Use JSON-LD for breadcrumb and offer/shipping information when applicable.
- Ensure the data reflects the cart preview and totals clearly.

Open Graph
- Use OG tags to represent the brand and cart experience, especially for shared saved-cart or wishlist previews.
- Keep the content consistent with page intent.

Canonical URLs
- Maintain a canonical URL for the cart page.
- Avoid duplicate URL parameters from tracking or campaign tags.

## 19. Analytics Events

Product Removed
- Track item removals with product details and cart state.

Quantity Changed
- Track quantity increments, decrements, and manual updates.

Coupon Applied
- Track coupon code submissions and validation outcomes.

Coupon Removed
- Track coupon removal and any replacement codes.

Shipping Estimated
- Track shipping estimate submissions and method selections.

Wishlist Move
- Track move-to-wishlist actions with product metadata.

Checkout Click
- Track primary checkout CTA clicks and session context.

Continue Shopping Click
- Track clicks on browse or category return actions.

Recommendation Click
- Track engagement with recommended products.

## 20. Conversion Strategy

Primary CTA Placement
- Place the primary checkout CTA in the summary and bottom of the page.
- Make it visually dominant with contrast and generous padding.

Secondary CTA Placement
- Place Continue Shopping and Save for Later as secondary actions.
- Keep them visible but not as prominent as the checkout action.

Trust Signals
- Pair trust badges with the checkout CTA and summary.
- Reinforce value, security, and return confidence.

Urgency Messaging
- Use urgency only when authentic: low stock, limited availability, or expiring offers.
- Avoid cluttering the cart with false scarcity.

Savings Display
- Reveal savings clearly in the summary and product cards.
- Use styled labels for promo savings and coupon discounts.

Free Shipping Threshold
- Show a progress bar or messaging for free shipping attainment.
- Increase order value by communicating how much more is needed.

Recommendation Placement
- Place recommendations after the cart review and before the trust section.
- Ensure they support the order, not distract from it.

Cross-Sell Strategy
- Suggest relevant add-ons that enhance the current purchase.
- Use concise copy and visuals.

Upsell Strategy
- Offer premium alternatives as a subtle upgrade option.
- Keep the experience aspirational and respectful.

## 21. Component Mapping

- `AnnouncementBar`
- `SiteHeader`
- `NavigationBar`
- `BreadcrumbTrail`
- `PageTitleSection`
- `CartItemCard`
- `ProductThumbnail`
- `ProductMeta`
- `VariantSummary`
- `QuantityControl`
- `LinePrice`
- `AvailabilityBadge`
- `DeliveryEstimateTag`
- `CartActionButtons`
- `PriceSummaryCard`
- `CouponEntry`
- `ShippingEstimator`
- `GiftOptionsPanel`
- `OrderNotesField`
- `RecommendationCarousel`
- `FrequentlyBoughtTogetherGrid`
- `RecentlyViewedStrip`
- `TrustBadgeRow`
- `SecureCheckoutBanner`
- `FaqAccordion`
- `NewsletterCallout`
- `EmptyCartHero`
- `ErrorBanner`
- `FooterNavigation`
- `StickyCheckoutBar`
- `MobileActionSheet`
- `SectionReveal`
- `SkeletonCard`
- `AnimatedCounter`

## 22. Information Hierarchy

Primary Focus
- Product review, total cost, and checkout action.
- The page should guide the eye from item details to totals to checkout.

Secondary Focus
- Shipping estimate, coupons, cross-sells, and trust signals.
- These elements support the decision without overwhelming it.

Typography Hierarchy
- Page title: large, bold, premium.
- Section headings: clear and understated.
- Product names: prominent but not louder than totals.
- Labels and metadata: smaller, weight-balanced.

Visual Scanning Pattern
- Left-to-right, top-to-bottom on desktop with a summary anchor on the right.
- On mobile, top-down grouping with strong section headings and consistent spacing.

Whitespace Strategy
- Use white space generously around cards and sections.
- Keep lines short, group related details, and avoid dense blocks.

## 23. Edge Cases

Empty Cart
- Show a curated empty state with shopping prompts and featured categories.
- Keep the tone inviting, not punitive.

Single Product
- Ensure the layout remains elegant with one item and a strong summary.
- Avoid making the page feel sparse.

Multiple Products
- Support a scalable list with consistent card spacing and a sticky summary.
- Keep pagination or virtualization optional for very large carts.

Out of Stock
- Clearly communicate out-of-stock status and recovery options.
- Avoid allowing the customer to proceed with unavailable items.

Low Stock
- Display a gentle low-stock warning to encourage urgency.
- Use real inventory messaging only when accurate.

Price Changed
- Notify customers of price or discount changes after item addition.
- Give them control to accept the new price or remove the item.

Coupon Expired
- Give a clear message and offer an alternative savings message.
- Preserve the cart state while fixing the coupon issue.

Mixed Shipping Methods
- If the cart contains items with different shipping requirements, summarize at the top.
- Provide a consolidated delivery estimate with notes.

## 24. AI Commerce Features

Smart Coupon Suggestions
- Suggest valid coupons based on cart contents and user signals.
- Show them as a helpful prompt, not a forced upsell.

Free Shipping Progress Bar
- Display a progress bar showing how close the cart is to free shipping.
- Use motivating copy like "$X away from free shipping." 

AI Product Recommendations
- Personalize recommendations using browsing history and cart composition.
- Keep the experience tailored and relevant.

Frequently Bought Together
- Use AI to identify the best complementary products.
- Present them as a bundle with clear benefits.

Smart Bundle Offers
- Offer curated bundles that save money and simplify purchase decisions.
- Show how the bundle improves the cart.

Recently Viewed Memory
- Surface products the customer viewed earlier in the session.
- This helps recover abandoned interests.

Personalized Discounts
- Show personalized savings or exclusive offers for returning customers.
- Keep the messaging relevant and respectful.

Predictive Checkout Suggestions
- Suggest the optimal checkout path (guest, saved address, express pay) based on user data.
- Keep the suggestion subtle and optional.

## 25. Best Practices

Do
- Keep the checkout CTA prioritized and visually clear.
- Use trust signals near the payment path.
- Provide immediate feedback for every cart action.
- Keep the layout clean and the information hierarchy obvious.
- Make the cart review feel premium with refined spacing, subtle motion, and polished visuals.

Don't
- Don't hide totals or fees behind collapsible sections.
- Don't overload the page with aggressive promotions.
- Don't require unnecessary clicks to update quantity or remove items.
- Don't use fake urgency.
- Don't disrupt the cart flow with unrelated content.

Accessibility Rules
- Use semantic HTML roles and landmarks.
- Provide keyboard focus states and readable labels.
- Respect reduced motion preferences.
- Ensure contrast and touch target size.

Performance Rules
- Load the cart experience fast with prioritized UI.
- Lazy load secondary content like recommendations.
- Avoid heavy scripts in the critical path.
- Keep images optimized and responsive.

Responsive Rules
- Preserve the same information order across breakpoints.
- Use stacked layouts for small screens and split layouts for large screens.
- Keep controls large enough for mobile touch.
- Use sticky actions intelligently.

Animation Rules
- Use subtle, meaningful motion.
- Avoid long or distracting animations.
- Keep transitions consistent and fast.
- Animate only when it supports clarity.

Conversion Rules
- Reinforce value with savings and guarantees.
- Keep the cart easy to edit and review.
- Use cross-sells that enhance, not interrupt, the purchase.
- Make the checkout path simple and confident.

Security Rules
- Reinforce secure checkout messaging clearly.
- Avoid dark patterns or hidden fees.
- Keep customer support visible.
- Make privacy and return policies accessible.
