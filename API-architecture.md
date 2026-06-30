# API Architecture

This document defines the complete API architecture for a production-grade MERN e-commerce platform. It is the authoritative API specification for the entire application and is designed to support enterprise scale, security, performance, and maintainability.

## 1. API Philosophy

API First Design
- Design APIs as the foundation for both web and mobile experiences.
- Treat APIs as first-class products with clear contracts and versioned interfaces.

REST Standards
- Follow RESTful resource conventions.
- Use nouns for resources, HTTP verbs for actions, and consistent status codes.

Consistency
- Enforce consistent payload shapes, naming, and response semantics.
- Use shared validation, DTOs, and schema contracts across the stack.

Scalability
- Design APIs to scale horizontally with stateless services.
- Keep APIs composable and decoupled from internal implementation.

Versioning
- Version APIs from the beginning using path-based versioning.
- Support backward compatibility and version transition plans.

Security
- Guard APIs with JWT, refresh tokens, role-based access, and best-practice controls.
- Protect sensitive endpoints with strong authentication, authorization, and input validation.

Performance
- Optimize common flows with caching, pagination, and efficient payloads.
- Monitor API performance and tune response times proactively.

Documentation Strategy
- Publish exhaustive API documentation using OpenAPI/Swagger.
- Provide examples, contract definitions, and evolution notes for every endpoint.

## 2. Base API Structure

API Versioning
- Use `/api/v1` as the default stable version.
- Support `/api/v2` and beyond for breaking changes.

/api/v1
- Entry point for all current stable API resources.

Future Version Strategy
- Maintain multiple versions concurrently for a defined sunset period.
- Support migrations with deprecation warnings and version negotiation.

Response Format
- All responses follow a consistent envelope:
  - `status`: `success` or `error`
  - `data`: primary payload
  - `meta`: pagination, totals, or context
  - `errors`: details for failures

Request Format
- Accept JSON payloads for APIs.
- Use structured bodies with clear field definitions.

Success Format
- `200 OK` for standard retrieval.
- `201 Created` for new resources.
- `204 No Content` for successful deletions/actions with no payload.

Error Format
- Use a consistent error payload structure:
  - `code`: machine-readable error code
  - `message`: user-facing text
  - `details`: optional developer info
  - `traceId`: correlation id for diagnostics

Pagination Format
- Use `limit`, `page`, `cursor`, `sort`, and `filter` query params.
- Response meta includes `page`, `limit`, `total`, and `hasMore` or `nextCursor`.

## 3. Authentication APIs

Register
- `POST /api/v1/auth/register`
- Create new customer accounts with email, password, and optional profile data.

Login
- `POST /api/v1/auth/login`
- Authenticate users with email/password or credential combinations.

Logout
- `POST /api/v1/auth/logout`
- Revoke refresh tokens and invalidate sessions.

Refresh Token
- `POST /api/v1/auth/refresh`
- Issue new access tokens using valid refresh tokens.

Forgot Password
- `POST /api/v1/auth/forgot-password`
- Initiate password reset via email.

Reset Password
- `POST /api/v1/auth/reset-password`
- Reset password using secure token mechanics.

Verify Email
- `POST /api/v1/auth/verify-email`
- Confirm account email ownership.

Verify OTP
- `POST /api/v1/auth/verify-otp`
- Validate one-time passwords for multi-factor and recovery flows.

Resend OTP
- `POST /api/v1/auth/resend-otp`
- Re-send time-limited authentication codes.

Google Login
- `POST /api/v1/auth/social/google`
- Federated login using Google OAuth.

Apple Login
- `POST /api/v1/auth/social/apple`
- Sign-in with Apple integration.

Facebook Login
- `POST /api/v1/auth/social/facebook`
- Federated login using Facebook.

Profile
- `GET /api/v1/auth/profile`
- Retrieve authenticated user profile.

Update Profile
- `PUT /api/v1/auth/profile`
- Update profile fields, contact info, and preferences.

Delete Account
- `DELETE /api/v1/auth/profile`
- Soft-delete or archive user account with data retention controls.

## 4. User APIs

Profile
- `GET /api/v1/users/:userId`
- Retrieve a user profile for self or permitted administrative context.

Addresses
- `GET /api/v1/users/:userId/addresses`
- `POST /api/v1/users/:userId/addresses`
- `PUT /api/v1/users/:userId/addresses/:addressId`
- `DELETE /api/v1/users/:userId/addresses/:addressId`
- Manage shipping, billing, and saved address records.

Wishlist
- `GET /api/v1/users/:userId/wishlist`
- `POST /api/v1/users/:userId/wishlist`
- `DELETE /api/v1/users/:userId/wishlist/:itemId`
- Retrieve and manage user wishlist items.

Notifications
- `GET /api/v1/users/:userId/notifications`
- `PUT /api/v1/users/:userId/notifications/preferences`
- Manage notification channels, subscriptions, and status.

Orders
- `GET /api/v1/users/:userId/orders`
- `GET /api/v1/users/:userId/orders/:orderId`
- Access order history and order details.

Coupons
- `GET /api/v1/users/:userId/coupons`
- `POST /api/v1/users/:userId/coupons/redeem`
- Track coupon eligibility and usage.

Rewards
- `GET /api/v1/users/:userId/rewards`
- `POST /api/v1/users/:userId/rewards/actions`
- Manage loyalty points, benefits, and tier status.

Preferences
- `GET /api/v1/users/:userId/preferences`
- `PUT /api/v1/users/:userId/preferences`
- Store personalization and communication preferences.

## 5. Product APIs

Get Products
- `GET /api/v1/products`
- Support filtering, sorting, pagination, and field selection.

Get Product
- `GET /api/v1/products/:productId`
- Retrieve detailed product metadata, variants, and inventory status.

Featured Products
- `GET /api/v1/products/featured`
- Return editorially curated featured items.

Trending Products
- `GET /api/v1/products/trending`
- Return behavioral or popularity-based trending items.

New Arrivals
- `GET /api/v1/products/new-arrivals`
- Return recent catalog additions.

Related Products
- `GET /api/v1/products/:productId/related`
- Suggest item relationships and cross-sell opportunities.

Search Products
- `GET /api/v1/products/search`
- Provide search queries, predictive terms, and ranking.

Filter Products
- `GET /api/v1/products`
- Accept filter parameters for attributes, categories, price, brand, and availability.

Sort Products
- `GET /api/v1/products`
- Support recommended, popularity, price, newest, rating, and discount sorting.

Categories
- `GET /api/v1/products/categories`
- Expose category metadata and counts.

Brands
- `GET /api/v1/products/brands`
- Expose brand listings and brand details.

Reviews
- `GET /api/v1/products/:productId/reviews`
- Retrieve ratings, review summaries, and review metadata.

Questions
- `GET /api/v1/products/:productId/questions`
- Provide product Q&A and FAQ content.

## 6. Category APIs

Categories
- `GET /api/v1/categories`
- List top-level categories and metadata.

Sub Categories
- `GET /api/v1/categories/:categoryId/subcategories`
- List nested category children.

Collections
- `GET /api/v1/collections`
- Expose curated collection groups and merchandising metadata.

Featured Categories
- `GET /api/v1/categories/featured`
- Return highlighted category experiences.

## 7. Cart APIs

Get Cart
- `GET /api/v1/cart`
- Retrieve the active cart for authenticated or guest users.

Add to Cart
- `POST /api/v1/cart/items`
- Add products and variants with quantity and metadata.

Update Quantity
- `PUT /api/v1/cart/items/:itemId`
- Modify line item quantity and options.

Remove Item
- `DELETE /api/v1/cart/items/:itemId`
- Remove items from the cart.

Clear Cart
- `DELETE /api/v1/cart`
- Empty the cart.

Save For Later
- `POST /api/v1/cart/items/:itemId/save-for-later`
- Move items out of active cart into saved state.

Apply Coupon
- `POST /api/v1/cart/coupons`
- Apply promotional codes to the current cart.

Remove Coupon
- `DELETE /api/v1/cart/coupons/:couponId`
- Remove applied coupon codes.

## 8. Wishlist APIs

Add
- `POST /api/v1/wishlist`
- Add products or saved items.

Remove
- `DELETE /api/v1/wishlist/:itemId`
- Remove wishlist entries.

Share
- `POST /api/v1/wishlist/share`
- Generate shareable wishlist links or email invites.

Sync
- `POST /api/v1/wishlist/sync`
- Sync wishlist across devices and authenticated sessions.

## 9. Checkout APIs

Checkout Session
- `POST /api/v1/checkout/session`
- Create and validate checkout sessions with cart, shipping, billing, and payment context.

Shipping
- `POST /api/v1/checkout/shipping`
- Calculate shipping rates and select fulfillment options.

Billing
- `POST /api/v1/checkout/billing`
- Capture billing contact and tax information.

Payment
- `POST /api/v1/checkout/payment`
- Select payment method and prepare payment intent.

Tax
- `POST /api/v1/checkout/tax`
- Calculate taxes based on jurisdiction and product type.

Coupon Validation
- `POST /api/v1/checkout/coupon/validate`
- Validate and preview coupon effects on the order.

Gift Card
- `POST /api/v1/checkout/gift-card/validate`
- Validate gift card codes and balances.

## 10. Payment APIs

Stripe
- `POST /api/v1/payments/stripe/create-intent`
- `POST /api/v1/payments/stripe/confirm`
- Integrate Stripe payment flows and webhook events.

Razorpay
- `POST /api/v1/payments/razorpay/create-order`
- `POST /api/v1/payments/razorpay/verify`
- Support Razorpay payment flows for targeted regions.

PayPal
- `POST /api/v1/payments/paypal/create-order`
- `POST /api/v1/payments/paypal/capture`
- Support PayPal checkout flows.

UPI
- `POST /api/v1/payments/upi/initiate`
- `POST /api/v1/payments/upi/verify`
- Support UPI payment methods.

Wallet
- `POST /api/v1/payments/wallet/charge`
- Support digital wallet balance authorization.

Payment Verification
- `POST /api/v1/payments/verify`
- Verify payment success and reconcile order state.

Refund
- `POST /api/v1/payments/refund`
- Initiate refunds and track payment gateway responses.

Invoice
- `GET /api/v1/payments/invoices/:invoiceId`
- Provide invoice metadata and retrieval.

## 11. Order APIs

Create Order
- `POST /api/v1/orders`
- Convert checkout sessions into confirmed orders.

Cancel Order
- `POST /api/v1/orders/:orderId/cancel`
- Cancel orders within policy constraints.

Track Order
- `GET /api/v1/orders/:orderId/track`
- Provide shipment status and tracking details.

Order History
- `GET /api/v1/orders`
- List user order history with filters.

Invoice
- `GET /api/v1/orders/:orderId/invoice`
- Retrieve order invoice documents.

Return
- `POST /api/v1/orders/:orderId/return`
- Initiate return requests.

Exchange
- `POST /api/v1/orders/:orderId/exchange`
- Initiate exchange flows.

Refund
- `POST /api/v1/orders/:orderId/refund`
- Process refunds against order payments.

## 12. Review APIs

Add Review
- `POST /api/v1/products/:productId/reviews`
- Submit product reviews with rating, text, and media.

Update Review
- `PUT /api/v1/reviews/:reviewId`
- Modify existing reviews.

Delete Review
- `DELETE /api/v1/reviews/:reviewId`
- Remove reviews according to user or moderation rules.

Helpful Vote
- `POST /api/v1/reviews/:reviewId/vote`
- Record helpful/unhelpful votes.

Upload Images
- `POST /api/v1/reviews/:reviewId/media/images`
- Upload review images with Cloudinary-backed storage.

Upload Videos
- `POST /api/v1/reviews/:reviewId/media/videos`
- Upload review videos while enforcing size and format rules.

## 13. Notification APIs

Email
- `POST /api/v1/notifications/email/send`
- Send transactional and marketing emails.

SMS
- `POST /api/v1/notifications/sms/send`
- Send SMS notifications and OTPs.

Push
- `POST /api/v1/notifications/push/send`
- Deliver browser or mobile push notifications.

WhatsApp
- `POST /api/v1/notifications/whatsapp/send`
- Support WhatsApp messaging for eligible markets.

Order Updates
- `POST /api/v1/notifications/order`
- Send order status and shipment updates.

Price Drop
- `POST /api/v1/notifications/price-drop`
- Notify users of price change events.

Stock Alerts
- `POST /api/v1/notifications/stock-alert`
- Notify users when watched items are back in stock.

## 14. Search APIs

Instant Search
- `GET /api/v1/search/instant`
- Provide immediate search results for typed queries.

Predictive Search
- `GET /api/v1/search/predictive`
- Provide autocomplete and query suggestions.

Popular Searches
- `GET /api/v1/search/popular`
- Return trending search terms.

Recent Searches
- `GET /api/v1/search/recent`
- Return user-specific recent search activity.

AI Search
- `POST /api/v1/search/ai`
- Provide AI-enhanced semantic search and intent matching.

## 15. Upload APIs

Profile Image
- `POST /api/v1/uploads/profile-image`
- Upload avatars and profile pictures to Cloudinary.

Product Images
- `POST /api/v1/uploads/product-images`
- Upload product media with optimized transformations.

Review Images
- `POST /api/v1/uploads/review-images`
- Upload review imagery with moderation and resizing.

Documents
- `POST /api/v1/uploads/documents`
- Upload documents for verification, invoices, and returns.

## 16. Admin APIs

Dashboard
- `GET /api/v1/admin/dashboard`
- Expose summarized metrics and operational KPIs.

Products
- `GET /api/v1/admin/products`
- `POST /api/v1/admin/products`
- `PUT /api/v1/admin/products/:productId`
- `DELETE /api/v1/admin/products/:productId`
- Manage product data and catalog state.

Orders
- `GET /api/v1/admin/orders`
- `PUT /api/v1/admin/orders/:orderId/status`
- Manage orders and fulfillment statuses.

Users
- `GET /api/v1/admin/users`
- `PUT /api/v1/admin/users/:userId`
- `DELETE /api/v1/admin/users/:userId`
- Manage user accounts and roles.

Coupons
- `GET /api/v1/admin/coupons`
- `POST /api/v1/admin/coupons`
- `PUT /api/v1/admin/coupons/:couponId`
- `DELETE /api/v1/admin/coupons/:couponId`
- Manage promotional rules.

Categories
- `GET /api/v1/admin/categories`
- `POST /api/v1/admin/categories`
- `PUT /api/v1/admin/categories/:categoryId`
- `DELETE /api/v1/admin/categories/:categoryId`
- Manage category taxonomy.

Brands
- `GET /api/v1/admin/brands`
- `POST /api/v1/admin/brands`
- `PUT /api/v1/admin/brands/:brandId`
- `DELETE /api/v1/admin/brands/:brandId`
- Manage brand catalog.

Analytics
- `GET /api/v1/admin/analytics`
- Expose sales, traffic, and operational metrics.

Settings
- `GET /api/v1/admin/settings`
- `PUT /api/v1/admin/settings`
- Manage platform configuration.

## 17. Response Standards

Success
- Use `200 OK` for successful retrieval and update operations.

Created
- Use `201 Created` for successful resource creation.

Updated
- Use `200 OK` or `204 No Content` for successful updates.

Deleted
- Use `204 No Content` when resources are removed successfully.

Validation Error
- Use `400 Bad Request` for schema and payload validation failures.

Authentication Error
- Use `401 Unauthorized` when credentials are invalid or missing.

Authorization Error
- Use `403 Forbidden` when access is denied.

Not Found
- Use `404 Not Found` when resources cannot be located.

Conflict
- Use `409 Conflict` for duplicate resources or business rule violations.

Server Error
- Use `500 Internal Server Error` for unexpected failures.

## 18. Error Handling Strategy

Validation Errors
- Return structured validation errors with field-level details.
- Use a consistent `errors` array and field references.

Business Errors
- Surface domain-specific errors with stable error codes.
- Include user-friendly messages and actionable guidance.

Server Errors
- Capture and log stack traces internally.
- Return generic error messages externally to avoid leaking details.

External Service Errors
- Normalize third-party failures from payment providers, email services, and storage.
- Return standardized error codes and retry guidance when appropriate.

Retry Strategy
- Use idempotency keys for payment and order creation APIs.
- Retry transient failures at the service boundary with exponential backoff.

## 19. Validation Rules

Joi / Zod Strategy
- Standardize request schema validation with Joi or Zod.
- Use schemas to document and enforce payload contracts.

Email
- Validate email format, domain constraints, and normalization.

Password
- Enforce strong passwords with length, complexity, and blacklist rules.

Phone
- Validate international phone numbers and formatting.

Address
- Validate address completeness, postal code formats, and required geo fields.

Payment
- Validate payment payloads, token format, and supported gateway fields.

Review
- Validate rating ranges, content length, and allowed media attachments.

## 20. Security

JWT
- Use short-lived access tokens for API access.
- Keep token payloads minimal and secure.

Refresh Token
- Issue secure refresh tokens for session continuation.
- Store refresh tokens in secure storage and rotate on use.

Rate Limiting
- Enforce per-IP and per-user rate limits on sensitive endpoints.

Helmet
- Use HTTP security headers via Helmet.

CORS
- Configure strict CORS policies for web clients.

CSRF
- Use CSRF protections for browser-based state-changing operations when required.

XSS
- Sanitize output and enforce content security wherever HTML or user content is rendered.

NoSQL Injection
- Protect MongoDB queries with input sanitization and parameterized access.

Input Sanitization
- Sanitize all inputs from users, query params, and headers.

Encryption
- Encrypt sensitive data at rest and in transit.
- Use TLS for all API traffic.

## 21. Performance

Pagination
- Paginate result sets to limit payload size.

Cursor Pagination
- Use cursor-based pagination for large, real-time datasets.

Filtering
- Support efficient server-side filtering.

Sorting
- Support sorting on relevant fields with stable default order.

Caching
- Cache catalog metadata, repeated product details, and readonly responses.

Compression
- Use gzip or Brotli compression for JSON responses.

Image CDN
- Serve uploaded media through Cloudinary and CDN layers.

Lazy Loading
- Enable frontend lazy loading of non-critical API-driven resources.

## 22. API Naming Standards

Routes
- Use clear, plural resource routes such as `/products`, `/orders`, `/users`.

Controllers
- Name controllers by resource and intent, e.g. `ProductsController`, `OrdersController`.

Services
- Encapsulate business logic in services named for domain operations.

Repositories
- Use repository classes for data access and persistence abstractions.

DTOs
- Use DTOs for request and response payload shapes.

Schemas
- Use validation schemas that mirror DTOs and data contracts.

## 23. Folder Architecture

routes/
- Define route mappings and attach middleware.

controllers/
- Implement request handling and response orchestration.

services/
- Encapsulate business and domain logic.

repositories/
- Abstract persistence and MongoDB interactions.

middlewares/
- Implement authentication, authorization, validation, logging, and error handling.

validators/
- Store request validation schemas and input contracts.

utils/
- Contain reusable helpers, formatters, and adapters.

config/
- Store environment configuration and shared constants.

## 24. Logging & Monitoring

Request Logs
- Log incoming requests with method, path, status, and latency.

Error Logs
- Capture errors with stack traces and correlation IDs.

Audit Logs
- Record important business actions like order changes and admin updates.

Performance Metrics
- Monitor latency, throughput, and error rates.

Health Checks
- Provide `/health` or `/status` endpoints for service readiness.

## 25. Analytics APIs

User Analytics
- `GET /api/v1/analytics/users`
- Track user acquisition, engagement, and lifetime metrics.

Sales Analytics
- `GET /api/v1/analytics/sales`
- Track revenue, order volumes, and conversion metrics.

Revenue
- `GET /api/v1/analytics/revenue`
- Report gross sales, net sales, and channel performance.

Orders
- `GET /api/v1/analytics/orders`
- Report order counts, cancelations, returns, and fulfillment metrics.

Products
- `GET /api/v1/analytics/products`
- Report top sellers, inventory velocity, and performance.

Traffic
- `GET /api/v1/analytics/traffic`
- Report traffic sources, page views, and search behavior.

## 26. Webhooks

Stripe
- `POST /api/v1/webhooks/stripe`
- Handle Stripe payment and refund events.

Razorpay
- `POST /api/v1/webhooks/razorpay`
- Handle Razorpay order and payment events.

Order Status
- `POST /api/v1/webhooks/orders`
- Receive fulfillment and shipment updates from logistics.

Inventory Sync
- `POST /api/v1/webhooks/inventory`
- Sync inventory changes from ERP or warehouse systems.

Email Events
- `POST /api/v1/webhooks/email`
- Handle email delivery, bounce, and open events.

## 27. Edge Cases

Expired Token
- Detect expired JWTs and return `401 Unauthorized` with a refresh path.

Duplicate Order
- Use idempotency keys to prevent duplicate order creation.

Inventory Conflict
- Reject checkout or cart updates when inventory changes mid-flow.

Payment Failure
- Provide clear failure reasons and recovery suggestions.

Network Failure
- Handle transient transport failures with retry-capable client guidance.

Race Conditions
- Use atomic operations and reservation patterns for concurrent updates.

## 28. Future Expansion

GraphQL
- Prepare for GraphQL as a future abstraction layer for client-driven queries.

Microservices
- Architect APIs to support decomposed service boundaries.

gRPC
- Prepare internal services for gRPC communication where low latency and type safety are required.

Multi-Vendor
- Support marketplace vendor APIs and partner onboarding.

Internationalization
- Support localized API content, currency, and address conventions.

AI APIs
- Add AI-driven personalization, recommendations, and intent services.

## 29. API Documentation Standards

OpenAPI
- Define the API contract with OpenAPI specification.

Swagger
- Publish interactive Swagger documentation for internal and partner use.

Postman Collection
- Provide Postman collections for manual testing and partner integration.

Versioning
- Document version differences and deprecation windows.

Examples
- Include request and response examples for each endpoint.

## 30. Best Practices

Do
- Design APIs with stable contracts and robust validation.
- Keep services stateless and requests idempotent where possible.
- Use strong authentication and authorization.
- Document APIs with examples and standards.

Don't
- Expose internal implementation details in API contracts.
- Use inconsistent naming or response structures.
- Fail silently on validation or security issues.

REST Rules
- Use standard HTTP methods and resource-based routes.
- Keep route names descriptive and stable.

Security Rules
- Protect all sensitive endpoints with authentication.
- Validate every input and sanitize outputs.

Performance Rules
- Cache read-heavy endpoints and minimize payload size.
- Use async operations and non-blocking I/O.

Naming Rules
- Use consistent, plural resource names and action semantics.
- Keep controller, service, and DTO names aligned.

Scalability Rules
- Design APIs to support horizontal scaling and service decoupling.
- Keep business logic in service layers, not in route handlers.
