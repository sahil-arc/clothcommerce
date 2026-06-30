# State Management Architecture

This document defines the official frontend state management architecture for a production-grade MERN e-commerce platform. It describes the state model, data ownership, and interaction patterns for React, Vite, Tailwind CSS, React Router, Redux Toolkit, RTK Query, React Context, and React Hook Form.

## 1. State Philosophy

Single Source of Truth
- Keep authoritative state centralized where it matters most.
- Use Redux Toolkit as the primary store for cross-cutting data and shared app state.

Server State vs Client State
- Treat server state as data fetched from APIs and cached with RTK Query.
- Treat client state as UI-specific and ephemeral state managed locally or via context.

UI State
- Separate transient UI state (modals, drawers, toast messages) from business state.
- Keep UI state close to the components or in dedicated slices when shared.

Business State
- Model commerce data such as cart contents, user profile, products, and wishlist as business state.
- Keep business state consistent across pages and sessions.

Performance
- Use selectors, memoization, and normalized data to minimize re-renders.
- Avoid loading expensive state into the global store when local state is sufficient.

Scalability
- Organize state into domains and slices for modular growth.
- Design the store to support future features without monolithic complexity.

Maintainability
- Use clear naming conventions, separation of concerns, and reusable hooks.
- Document state contracts and state transitions for each domain.

## 2. State Categories

Global State
- Shared data used across multiple pages and components.
- Includes authentication, cart, wishlist, theme, notifications, and global settings.

Local Component State
- State that belongs strictly to a component or a small component subtree.
- Includes input values, expanded panels, temporary toggles, and UI transitions.

Server State
- Data fetched from APIs such as product lists, categories, orders, and recommendations.
- Managed with RTK Query and cached for consistency.

Persistent State
- User-specific state persisted across sessions.
- Includes cart contents, wishlist, theme preference, and auth tokens.

Derived State
- Computed values based on existing state.
- Examples: cart totals, filtered product counts, selected variant availability.

Transient UI State
- Ephemeral state for current interactions.
- Includes modals, snackbars, loaders, quick views, and inline feedback.

URL State
- State encoded in the route or query params.
- Includes search terms, filters, sort order, pagination, and active tabs.

## 3. Global Store Architecture

Authentication
- Manage current user identity, tokens, roles, and session metadata.

Products
- Store cached product metadata, filters, search results, and recommendation context.

Categories
- Store category navigation state, selected category, and curated collections.

Cart
- Store active cart items, quantities, price details, shipping selections, and applied promotions.

Wishlist
- Store wishlist items, sync state, and user preferences.

Orders
- Store order history metadata, selected order details, and active order workflows.

Notifications
- Store notification center state, unread counts, and channel preferences.

User Profile
- Store profile data, addresses, preferences, and loyalty metadata.

Theme
- Store theme mode, UI scale preferences, and accessibility settings.

Settings
- Store application-level settings that control shared behavior.

## 4. Redux Slice Architecture

Explain responsibilities for every slice.

authSlice
- Responsible for auth state, access tokens, refresh tokens, user session info, permissions, and roles.
- Handles login status, session expiration, and logout flows.

productSlice
- Responsible for product browsing state, active search, filters, sorting, and pagination.
- Holds UI-specific product state such as selected variant metadata, quick view item, and recommendation context.

cartSlice
- Responsible for active cart content, item quantities, applied discounts, shipping estimates, taxes, and totals.
- Handles cart actions, persistence, and optimistic sync with backend APIs.

wishlistSlice
- Responsible for wishlist item state, sync status, and local/guest fallback.
- Manages add/remove actions and sync with authenticated user state.

orderSlice
- Responsible for active checkout session state, order creation flow, and order details retrieval.
- Manages order placement, payment status, and post-purchase information.

userSlice
- Responsible for profile details, address book, rewards, preferences, and notification settings.
- Coordinates updates to the account state and personal data.

notificationSlice
- Responsible for toast messages, alerts, unread counts, and notification channel preferences.
- Manages notification presentation and lifecycle.

themeSlice
- Responsible for theme mode, theme overrides, and accessibility-related presentation settings.
- Persists theme preferences and toggles for dark mode or system mode.

## 5. RTK Query

API Cache
- Use RTK Query to cache fetched server state such as products, categories, wishlist, cart, and orders.
- Keep API results normalized and cached with tag-based invalidation.

Invalidation
- Invalidate cache entries on mutations such as cart updates, wishlist changes, profile edits, and order placement.
- Use granular tags to limit refetch scope.

Refetch Strategy
- Use `refetchOnFocus`, `refetchOnReconnect`, and manual refetch when necessary.
- Avoid overfetching by relying on cache freshness and data staleness policies.

Optimistic Updates
- Use optimistic updates for cart, wishlist, and like/follow interactions.
- Provide rollback behavior on failure to maintain consistency.

Background Refresh
- Refresh critical data in the background for session continuity, such as user profile and cart state.
- Keep the UI responsive while fetches happen asynchronously.

Pagination
- Use cursor or page-based pagination for product lists and order history.
- Keep API calls efficient with reusable query hooks.

Infinite Scroll
- Support infinite scroll for product browsing while preserving query state and performance.
- Use `keepPreviousData` and partial caching to avoid UI flicker.

## 6. Authentication State

Access Token
- Store the current access token securely in memory or a short-lived storage context.

Refresh Token
- Store refresh tokens in HttpOnly cookies or secure storage to prevent XSS.

Current User
- Store user identity, display name, email, avatar, and role metadata.

Permissions
- Store permission flags or scopes for UI-level feature gating.

Roles
- Store role-based capabilities and admin/customer segmentation.

Session
- Store session metadata such as expiration, last activity, and authentication method.

Remember Me
- Support persistent session preferences while respecting security requirements.

## 7. Cart State

Products
- Store active cart item references and variant details.

Quantity
- Track item quantities, min/max rules, and bundle counts.

Totals
- Track subtotal, discounts, tax, shipping, and grand total.

Discount
- Track applied coupon, loyalty discount, and promotion metadata.

Shipping
- Track selected shipping option, address, and cost estimate.

Tax
- Track tax estimates and tax status for checkout.

Coupons
- Track coupon codes, validation state, and error messages.

## 8. Wishlist State

Items
- Store wishlist item ids, variant details, and product context.

Synchronization
- Track sync state between local cache and remote user wishlist.

Guest Mode
- Support wishlist state for guests in local storage or session state.

Logged-in Mode
- Merge guest wishlist data when a user authenticates.

## 9. Product State

Filters
- Store active filter selections, available filter facets, and filter counts.

Sorting
- Store selected sort order and sort metadata.

Search
- Store current search query, recent queries, and search suggestions.

Pagination
- Store current page or cursor and page size.

Categories
- Store active category selection, breadcrumbs, and taxonomy context.

Recommendations
- Store recommendation context and personalization signals for product pages.

## 10. UI State

Sidebar
- Store sidebar open/closed state and active section context.

Modal
- Store modal visibility, content type, and return focus state.

Drawer
- Store drawer open/closed state and payload context for cart, menu, or quick actions.

Toast
- Store toast queue, severity, and display timing.

Loader
- Store global and page-level loading indicators.

Search Overlay
- Store overlay visibility, query input, and suggestion state.

Quick View
- Store quick view item selection, open state, and temporary selection metadata.

Theme
- Store theme and layout toggles.

## 11. Form State

Login
- Manage login form values, validation state, and submission feedback.

Register
- Manage registration flow, validations, and multi-step status.

Checkout
- Manage checkout form field values, shipping and billing details, and progress state.

Contact
- Manage contact forms, support requests, and validation feedback.

Profile
- Manage profile edit forms and address management.

Reviews
- Manage review submission forms, attachments, rating selections, and validation.

Search
- Manage search input state, query suggestions, and ephemeral search interactions.

## 12. Persistent Storage

Local Storage
- Persist non-sensitive preferences such as theme, last search filters, and guest wishlist.

Session Storage
- Persist session-specific UI state that should reset when the browser session ends.

Cookies
- Use secure cookies for refresh tokens, session hints, and authentication continuity.

IndexedDB (future-ready)
- Plan for larger offline caches such as product catalogs, carts, and analytics signals.

## 13. URL State

Search
- Encode current search query in the URL for sharable results.

Filters
- Encode active filters in query parameters.

Sort
- Encode selected sort order in the URL.

Category
- Represent active category and subcategory in the route.

Pagination
- Represent current page or cursor in query params.

## 14. Async Flow

Loading
- Represent loading state for network requests and user interactions.
- Use distinct loading states for global vs local flows.

Success
- Capture success states and clear error states after completion.

Error
- Capture and display API and validation errors in UI state.

Retry
- Support retry behavior for recoverable failures.
- Use exponential backoff strategies in service hooks.

Cancellation
- Support request cancellation for stale query contexts or navigations.

## 15. Error State Management

API Errors
- Store API error details in request-specific state.

Validation Errors
- Store field-level form errors with clear messaging.

Authentication Errors
- Store auth failure state, trigger logout or refresh workflows.

Network Errors
- Surface network failures and fallback UI.

## 16. Loading Strategy

Global Loader
- Use global loading state for major page transitions and app initialization.

Page Loader
- Use page-specific loading states within route views.

Skeleton
- Use skeleton UI for data-heavy content while requests are pending.

Button Loading
- Use inline button loading states for actions.

Optimistic UI
- Use optimistic updates for cart and wishlist interactions to improve responsiveness.

## 17. Performance

Memoization
- Use memoization for expensive selectors and derived state.

Selectors
- Use memoized selectors to avoid unnecessary recomputation.

Lazy Loading
- Lazy load feature slices, component trees, and route-based modules.

Virtualization
- Use virtualized lists for long product grids and order histories.

Batch Updates
- Batch state updates and DOM work to minimize re-renders.

Avoid Re-renders
- Keep component state scoped and use `useMemo`/`useCallback` only when needed.

## 18. Folder Organization

store/
- Host the Redux store setup and root configuration.

slices/
- Store slice definitions and reducers.

services/
- Store RTK Query API definitions, service helpers, and side-effect logic.

hooks/
- Store reusable custom hooks that encapsulate state interactions.

selectors/
- Store memoized selectors for state access.

middleware/
- Store Redux middleware for logging, persistence, and analytics.

## 19. Custom Hooks

Authentication
- Encapsulate auth flows, login status checks, and token refresh handling.

Cart
- Encapsulate cart actions, totals, and cart UI state.

Wishlist
- Encapsulate wishlist sync and item management.

Products
- Encapsulate product filters, search, and browsing state.

Notifications
- Encapsulate toast and notification center logic.

Theme
- Encapsulate theme toggles and preference persistence.

Search
- Encapsulate search query state and URL synchronization.

## 20. Security

Sensitive Data
- Avoid storing sensitive data in local storage.

Token Storage
- Store access tokens in memory and refresh tokens in secure cookies.

Session Handling
- Expire sessions cleanly and handle token refresh securely.

Logout Strategy
- Clear auth-related state, revoke refresh tokens, and reset sensitive state on logout.

## 21. Offline Strategy

Cached Products
- Cache catalog and product pages for resilient browsing when offline.

Wishlist
- Cache wishlist items locally for guest and authenticated users.

Cart
- Persist cart state locally to preserve shopping context.

Retry Queue
- Queue failed requests and retry when connectivity returns.

## 22. Analytics State

Viewed Products
- Track product impressions and recently viewed context.

Search History
- Track search queries and interaction signals.

Recommendation Signals
- Track product click-throughs and conversion signals.

Recently Viewed
- Store recently viewed products in state for quick access.

## 23. Testing Strategy

Unit Testing
- Unit test slice reducers, selectors, and utility state logic.

Integration Testing
- Test store interactions with RTK Query and component behavior.

Mock Store
- Use mocked Redux stores for component tests.

Mock API
- Use mocked API responses for RTK Query integration tests.

## 24. Best Practices

Do
- Keep the store domain-focused and minimize global state.
- Use server state in RTK Query for API-driven data.
- Keep UI state local when possible.
- Use persistent storage only for safe, non-sensitive preferences.

Don't
- Store transient UI toggles in the global store unnecessarily.
- Duplicate data between local state and Redux state.
- Store raw API responses without normalization or transformation.

Performance Rules
- Optimize selectors and memoization.
- Prefetch data for common navigation patterns.

Redux Rules
- Keep reducers pure and side effects in thunks or RTK Query.
- Use action creators and consistent naming.

RTK Query Rules
- Use query hooks for read data and mutation hooks for write operations.
- Use tags and invalidation instead of manual cache reset where possible.

Context Rules
- Use React Context for theme, language, and UI-only concerns.
- Avoid using context for large or frequently-changing data.

Security Rules
- Never expose authentication tokens in the store if they can be retrieved from secure storage.
- Sanitize all persisted state before reading it back into the store.

