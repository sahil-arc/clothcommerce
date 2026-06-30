# Design Tokens Documentation

This document defines the official design token system for a premium modern e-commerce platform. It serves as the single source of truth for visual values used across web, React components, Tailwind CSS theming, Figma variables, and future native applications.

## 1. Design Token Philosophy

Purpose
- Design tokens capture UI decisions in a platform-agnostic form.
- They encode color, typography, spacing, motion, elevation, and semantic intent.

Scalability
- Tokens scale across screens, brands, and platforms.
- A centralized token library enables global updates with consistent results.

Maintainability
- Tokens reduce duplication and make design changes predictable.
- They simplify development and design collaboration.

Consistency
- Tokens ensure UI consistency across components, pages, and themes.
- They align visual language across teams.

Single Source of Truth
- All visual values are defined once and referenced everywhere.
- This prevents drift between design, CSS, and implementation.

Future-proof Architecture
- The system supports light/dark themes, responsive design, content personalization, and new platforms.
- It provides a foundation for new brands, seasonal updates, and native apps.

## 2. Naming Convention

Naming rules
- Use semantic, human-readable names.
- Prefer context over implementation details.
- Keep names consistent across color, spacing, typography, and motion.
- Use kebab-case for CSS variables and tailwind-style keys for tokens.
- Group tokens by purpose first, then by scale.

Color Tokens
- `color-primary-100`, `color-neutral-900`, `color-success-500`
- Semantic aliases: `color-text-primary`, `color-surface-card`, `color-border-muted`

Typography Tokens
- `font-family-sans`, `font-size-16`, `font-weight-medium`
- Semantic aliases: `font-heading-xl`, `font-body-md`, `font-label-sm`

Spacing Tokens
- `space-4`, `space-16`, `space-64`
- Semantic aliases: `space-stack-sm`, `space-inline-lg`, `space-page-padding`

Radius Tokens
- `radius-sm`, `radius-md`, `radius-pill`
- Semantic aliases: `radius-card`, `radius-button`

Shadow Tokens
- `shadow-soft`, `shadow-card`, `shadow-modal`

Motion Tokens
- `motion-fast`, `motion-page-transition`, `motion-ripple`

Opacity Tokens
- `opacity-disabled`, `opacity-overlay`

Blur Tokens
- `blur-glass`, `blur-modal`

Elevation Tokens
- `elevation-level-1`, `elevation-level-3`

Z-index Tokens
- `z-index-header`, `z-index-modal`

Semantic Tokens
- `surface-background`, `text-primary`
- `border-input`, `icon-muted`

Component Tokens
- `button-height`, `card-padding`, `input-radius`

## 3. Color Tokens

Primary
- `color-primary-100` through `color-primary-900` for brand gradients and interaction states.

Secondary
- `color-secondary-100` through `color-secondary-900` for accent and supporting brand tone.

Accent
- `color-accent-100` through `color-accent-900` for callouts and critical highlights.

Neutral
- `color-neutral-50` through `color-neutral-900` for text, surfaces, and backgrounds.

Gray Scale
- `color-gray-50` through `color-gray-900` for system neutrals and borders.

Surface
- `color-surface-background`, `color-surface-card`, `color-surface-popover`.

Background
- `color-background-primary`, `color-background-secondary`, `color-background-muted`.

Text
- `color-text-primary`, `color-text-secondary`, `color-text-tertiary`, `color-text-inverse`.

Border
- `color-border-default`, `color-border-muted`, `color-border-strong`.

Success
- `color-success-500`, `color-success-600`.

Warning
- `color-warning-500`, `color-warning-600`.

Error
- `color-error-500`, `color-error-600`.

Info
- `color-info-500`, `color-info-600`.

Highlight
- `color-highlight-100`, `color-highlight-300`.

Selection
- `color-selection`, `color-selection-text`.

Overlay
- `color-overlay-light`, `color-overlay-dark`.

Glass
- `color-glass-foreground`, `color-glass-background`.

Divider
- `color-divider-light`, `color-divider-dark`.

Hover
- `color-hover`, `color-hover-muted`, `color-hover-inverse`.

Pressed
- `color-pressed`, `color-pressed-muted`.

Disabled
- `color-disabled`, `color-disabled-text`, `color-disabled-background`.

Focus
- `color-focus-ring`, `color-focus-border`.

Link
- `color-link`, `color-link-hover`.

Visited Link
- `color-link-visited`.

## 4. Light Theme Tokens

Primary
- `theme-light-primary` as the brand accent for buttons and links.

Surface
- `theme-light-surface-card`, `theme-light-surface-popover`, `theme-light-surface-modal`.

Background
- `theme-light-background-page`, `theme-light-background-secondary`, `theme-light-background-tertiary`.

Cards
- `theme-light-card-background`, `theme-light-card-border`.

Inputs
- `theme-light-input-background`, `theme-light-input-border`, `theme-light-input-text`.

Buttons
- `theme-light-button-primary`, `theme-light-button-secondary`, `theme-light-button-ghost`.

Text
- `theme-light-text-primary`, `theme-light-text-secondary`, `theme-light-text-placeholder`.

Icons
- `theme-light-icon-default`, `theme-light-icon-muted`.

Links
- `theme-light-link`, `theme-light-link-hover`.

Navigation
- `theme-light-nav-background`, `theme-light-nav-text`, `theme-light-nav-border`.

## 5. Dark Theme Tokens

Primary
- `theme-dark-primary` for interactive highlights and accents.

Surface
- `theme-dark-surface-card`, `theme-dark-surface-popover`, `theme-dark-surface-modal`.

Background
- `theme-dark-background-page`, `theme-dark-background-secondary`, `theme-dark-background-tertiary`.

Cards
- `theme-dark-card-background`, `theme-dark-card-border`.

Inputs
- `theme-dark-input-background`, `theme-dark-input-border`, `theme-dark-input-text`.

Buttons
- `theme-dark-button-primary`, `theme-dark-button-secondary`, `theme-dark-button-ghost`.

Text
- `theme-dark-text-primary`, `theme-dark-text-secondary`, `theme-dark-text-placeholder`.

Icons
- `theme-dark-icon-default`, `theme-dark-icon-muted`.

Navigation
- `theme-dark-nav-background`, `theme-dark-nav-text`, `theme-dark-nav-border`.

## 6. Typography Tokens

Font Families
- `font-family-sans`, `font-family-serif`, `font-family-mono`.
- Semantic aliases: `font-family-body`, `font-family-heading`, `font-family-brand`.

Font Sizes
- `font-size-10`, `font-size-12`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-20`, `font-size-24`, `font-size-28`, `font-size-32`, `font-size-40`, `font-size-48`, `font-size-64`.
- Semantic aliases: `font-size-base`, `font-size-lg`, `font-size-xl`.

Line Heights
- `line-height-xs`, `line-height-sm`, `line-height-md`, `line-height-lg`, `line-height-xl`.
- Semantic aliases: `line-height-body`, `line-height-heading`.

Letter Spacing
- `letter-spacing-tight`, `letter-spacing-normal`, `letter-spacing-wide`.

Font Weight
- `font-weight-regular`, `font-weight-medium`, `font-weight-semibold`, `font-weight-bold`.

Heading Scale
- `font-heading-1`, `font-heading-2`, `font-heading-3`, `font-heading-4`.

Body Scale
- `font-body-lg`, `font-body-md`, `font-body-sm`.

Caption
- `font-caption` for micro copy and labels.

Labels
- `font-label-regular`, `font-label-bold`.

Buttons
- `font-button`, `font-button-bold`.

Navigation
- `font-nav`, `font-nav-bold`.

## 7. Spacing Tokens

2
- `space-2`.

4
- `space-4`.

8
- `space-8`.

12
- `space-12`.

16
- `space-16`.

20
- `space-20`.

24
- `space-24`.

32
- `space-32`.

40
- `space-40`.

48
- `space-48`.

56
- `space-56`.

64
- `space-64`.

80
- `space-80`.

96
- `space-96`.

120
- `space-120`.

160
- `space-160`.

200
- `space-200`.

Section Gap
- `space-section` for major section spacing.

Container Padding
- `space-container` for page inset padding.

Grid Gap
- `space-grid` for column and row gutters.

## 8. Container Tokens

Desktop
- `container-desktop` for wide desktop layouts.

Large Desktop
- `container-large-desktop` for ultra-wide presentation.

Laptop
- `container-laptop` for standard laptop widths.

Tablet
- `container-tablet` for tablet breakpoints.

Mobile
- `container-mobile` for small screens.

Max Width
- `container-max-width` as the ultimate layout cap.

Content Width
- `container-content-width` for reading and media columns.

Sidebar Width
- `container-sidebar-width` for fixed navigation.

## 9. Grid Tokens

12 Column
- `grid-12-columns` for responsive layout structure.

8 Column
- `grid-8-columns` for mid-sized layouts.

4 Column
- `grid-4-columns` for compact content.

Margins
- `grid-margin` for outer page gutters.

Gutters
- `grid-gutter` for column spacing.

Alignment Rules
- Tokens should support left, center, right, stretch alignment patterns.

## 10. Border Radius Tokens

XS
- `radius-xs` for small rounding.

SM
- `radius-sm` for subtle curves.

MD
- `radius-md` for standard components.

LG
- `radius-lg` for cards and panels.

XL
- `radius-xl` for larger surfaces.

2XL
- `radius-2xl` for modals and special cards.

3XL
- `radius-3xl` for floating panels.

Pill
- `radius-pill` for badges and buttons.

Circle
- `radius-circle` for perfect circles.

## 11. Shadow Tokens

Soft
- `shadow-soft` for subtle depth.

Medium
- `shadow-medium` for raised surfaces.

Large
- `shadow-large` for stronger elevation.

Floating
- `shadow-floating` for overlay cards.

Modal
- `shadow-modal` for dialogs.

Dropdown
- `shadow-dropdown` for menus.

Glass
- `shadow-glass` for frosted panels.

Glow
- `shadow-glow` for accent emphasis.

Card
- `shadow-card` for product and info cards.

## 12. Elevation Tokens

Level 0
- `elevation-0` for flat surfaces.

Level 1
- `elevation-1` for subtle elevation.

Level 2
- `elevation-2` for raised cards.

Level 3
- `elevation-3` for popover surfaces.

Level 4
- `elevation-4` for modals and dialogs.

Level 5
- `elevation-5` for highest overlays.

## 13. Z-index Tokens

Header
- `z-index-header`.

Navbar
- `z-index-navbar`.

Drawer
- `z-index-drawer`.

Modal
- `z-index-modal`.

Tooltip
- `z-index-tooltip`.

Toast
- `z-index-toast`.

Loader
- `z-index-loader`.

Dropdown
- `z-index-dropdown`.

Overlay
- `z-index-overlay`.

## 14. Opacity Tokens

Disabled
- `opacity-disabled` for disabled elements.

Hover
- `opacity-hover` for hover states.

Overlay
- `opacity-overlay` for dimming.

Glass
- `opacity-glass` for frosted layers.

Loading
- `opacity-loading` for loading placeholders.

## 15. Blur Tokens

Glass Blur
- `blur-glass` for frosted surfaces.

Background Blur
- `blur-background` for panel backdrops.

Modal Blur
- `blur-modal` for dialog backgrounds.

Drawer Blur
- `blur-drawer` for sliding panels.

Overlay Blur
- `blur-overlay` for depth layers.

## 16. Motion Tokens

Fast
- `motion-fast` for quick interactions.

Normal
- `motion-normal` for standard transitions.

Slow
- `motion-slow` for more deliberate movement.

Page Transition
- `motion-page-transition`.

Hover
- `motion-hover` for hover states.

Modal
- `motion-modal` for dialog entrance.

Drawer
- `motion-drawer` for panel animation.

Ripple
- `motion-ripple` for button feedback.

Loading
- `motion-loading` for skeleton and spinner transitions.

## 17. Easing Tokens

Ease
- `easing-ease` for general transitions.

Ease In
- `easing-ease-in`.

Ease Out
- `easing-ease-out`.

Ease In Out
- `easing-ease-in-out`.

Spring
- `easing-spring` for playful motion.

Bounce
- `easing-bounce` for lively interactions.

Elastic
- `easing-elastic` for expressive reveals.

Apple Style
- `easing-apple` for premium smoothness.

## 18. Icon Tokens

Sizes
- `icon-size-xs`, `icon-size-sm`, `icon-size-md`, `icon-size-lg`, `icon-size-xl`.

Stroke Width
- `icon-stroke-thin`, `icon-stroke-regular`, `icon-stroke-bold`.

Rounded
- `icon-round` for soft shapes.

Filled
- `icon-filled` for solid icon styles.

Outlined
- `icon-outlined` for line style icons.

## 19. Image Tokens

Aspect Ratios
- `image-ratio-1-1`, `image-ratio-4-3`, `image-ratio-16-9`, `image-ratio-3-2`.

Corner Radius
- `image-radius-sm`, `image-radius-md`, `image-radius-lg`.

Placeholder
- `image-placeholder-color` for loading states.

Skeleton
- `image-skeleton-height` and `image-skeleton-radius`.

Lazy Loading
- `image-lazy-threshold` for progressive loading.

## 20. Component Tokens

Buttons
- `button-height`, `button-padding-inline`, `button-padding-block`, `button-radius`, `button-font-size`, `button-font-weight`.

Cards
- `card-padding`, `card-radius`, `card-shadow`, `card-background`.

Inputs
- `input-height`, `input-padding`, `input-radius`, `input-border`, `input-background`.

Dropdowns
- `dropdown-radius`, `dropdown-shadow`, `dropdown-item-height`.

Badges
- `badge-height`, `badge-padding`, `badge-radius`, `badge-background`.

Chips
- `chip-height`, `chip-padding`, `chip-border`, `chip-background`.

Tabs
- `tab-font-size`, `tab-padding`, `tab-border`, `tab-active-color`.

Accordion
- `accordion-gap`, `accordion-header-height`, `accordion-panel-padding`.

Tooltip
- `tooltip-background`, `tooltip-padding`, `tooltip-radius`, `tooltip-shadow`.

Modal
- `modal-width`, `modal-padding`, `modal-radius`, `modal-shadow`.

Drawer
- `drawer-width`, `drawer-background`, `drawer-shadow`.

Toast
- `toast-radius`, `toast-background`, `toast-border`, `toast-padding`.

Navbar
- `navbar-height`, `navbar-background`, `navbar-border`, `navbar-shadow`.

Footer
- `footer-background`, `footer-padding`, `footer-border`.

Sidebar
- `sidebar-width`, `sidebar-background`, `sidebar-border`.

## 21. Animation Tokens

Fade
- `animation-fade` for opacity transitions.

Slide
- `animation-slide` for directional movement.

Scale
- `animation-scale` for subtle growth.

Zoom
- `animation-zoom` for emphasis.

Rotate
- `animation-rotate` for delicate orientation.

Parallax
- `animation-parallax` for layered motion.

Reveal
- `animation-reveal` for content entrance.

Page Transition
- `animation-page-transition` for route changes.

## 22. Responsive Tokens

Desktop
- `screen-desktop` for wide layouts.

Laptop
- `screen-laptop` for standard notebook views.

Tablet
- `screen-tablet` for medium screens.

Mobile
- `screen-mobile` for phone layouts.

Small Mobile
- `screen-small-mobile` for compact devices.

## 23. Accessibility Tokens

Contrast
- `contrast-high`, `contrast-medium`, `contrast-low`.

Focus Ring
- `focus-ring-color`, `focus-ring-width`, `focus-ring-offset`.

Touch Targets
- `touch-target-size` for minimum tappable area.

Minimum Font Size
- `font-size-minimum` for legibility.

Reduced Motion
- `motion-reduced-duration`, `motion-reduced-easing`.

## 24. CSS Variables Mapping

Explain how all tokens should map to CSS custom properties.
- Each token should map to a CSS custom property with a clear, consistent prefix.
- Example: `--color-primary-500`, `--font-size-16`, `--space-16`, `--radius-md`, `--shadow-card`, `--motion-normal`, `--z-index-modal`.
- Semantic tokens should also map to variables like `--color-text-primary`, `--surface-card`, `--border-muted`, and `--button-primary-background`.
- Theme variants should be represented with nested or prefixed variables, such as `--theme-light-background-page` and `--theme-dark-background-page`.
- CSS variables should be used in component styles so that theme switching and token overrides are automatic.

## 25. Tailwind Theme Mapping

Explain how every token should map into:

colors
- Map semantic and scale color tokens into Tailwind color categories such as `primary`, `secondary`, `neutral`, `success`, `warning`, `error`, and theme-specific slots.
- Example: `theme.light.colors.primary.DEFAULT = color-primary-600;`

spacing
- Map spacing tokens to Tailwind spacing scale with consistent numeric keys.
- Example: `spacing: { 4: space-4, 8: space-8, 16: space-16 }`.

fontSize
- Map typography tokens into Tailwind font sizes with `fontSize` values and line-height references.
- Example: `fontSize: { base: [font-size-16, line-height-md], xl: [font-size-32, line-height-lg] }`.

fontFamily
- Map font family tokens into Tailwind fontFamily entries.
- Example: `fontFamily: { sans: font-family-sans, brand: font-family-heading }`.

borderRadius
- Map radius tokens into Tailwind borderRadius values.
- Example: `borderRadius: { md: radius-md, lg: radius-lg, pill: radius-pill }`.

boxShadow
- Map shadow tokens to Tailwind `boxShadow` definitions.
- Example: `boxShadow: { card: shadow-card, modal: shadow-modal }`.

zIndex
- Map z-index tokens to Tailwind zIndex values.
- Example: `zIndex: { modal: z-index-modal, tooltip: z-index-tooltip }`.

screens
- Map responsive tokens into Tailwind screens.
- Example: `screens: { desktop: screen-desktop, laptop: screen-laptop, tablet: screen-tablet, mobile: screen-mobile }`.

animation
- Map motion and animation tokens into Tailwind animation entries.
- Example: `animation: { fade: animation-fade, slide: animation-slide }`.

transition
- Map motion timing and easing tokens into Tailwind transition and animation timing classes.
- Example: `transitionTimingFunction: { ease: easing-ease, spring: easing-spring }`.

## 26. Figma Variables Mapping

Explain how tokens map into:

Collections
- Group tokens into Figma collections such as `Color`, `Typography`, `Spacing`, `Radius`, `Shadow`, `Motion`, and `Elevation`.
- Use collection names that match the token categories for easy cross-reference.

Modes
- Use Figma light/dark modes for theme variants.
- Keep shared semantic tokens usable across modes.

Variables
- Define variables for color palettes, typography scales, spacing, radius, shadow, opacity, and motion.
- Name variables with the same semantic structure as code tokens when possible.

Styles
- Map text and effect styles to typographic and elevation tokens.
- Use color variables inside fill and stroke styles.

Component Properties
- Expose component-level properties for button padding, input radius, card elevation, and surface fill colors.
- Use component property bindings to keep Figma components responsive to token changes.

## 27. React Usage Guidelines

Explain how components should consume tokens instead of hard-coded values.
- Components should use token references rather than literal values for color, spacing, typography, and motion.
- Use a design token module or theme provider to expose CSS variable names and semantic mappings.
- Prefer semantic tokens like `text-primary` or `surface-card` in component styles.
- Keep component styles decoupled from implementation details by using aliases such as `button-background` instead of raw hex colors.
- Use responsive token values for breakpoints and spacing in component layouts.
- Avoid hard-coded values except for truly fixed, non-design-system constants.

## 28. Future Expansion

Multi-brand support
- Support brand variants by layering token sets with brand-specific overrides.
- Use shared core tokens plus brand palette extensions.

Seasonal themes
- Define seasonal token variants for campaigns and limited-time styles.
- Keep seasonal themes optional and switchable.

Holiday themes
- Support holiday themed palettes and visual accents.
- Use overrides that do not alter core functional tokens.

High Contrast Mode
- Provide high contrast token sets for accessibility.
- Ensure text, borders, and focus states meet contrast requirements.

RTL support
- Ensure spacing, layout, and directional tokens work for right-to-left languages.
- Use token-aware direction handling where needed.

Native app support
- Use token naming and semantics that map to mobile and desktop design systems.
- Keep tokens platform-agnostic so they can be exported to native styles.

## 29. Best Practices

Do
- Use semantic tokens for component design.
- Keep token definitions centralized and well-documented.
- Use responsive and theme-aware values.
- Design tokens for accessibility and scalable layout.
- Keep naming consistent and intuitive.

Don't
- Use hard-coded visual values inside components.
- Duplicate tokens across themes or platforms.
- Create overly specific tokens for single use cases.
- Mix semantic and implementation names in the same layer.

Naming Rules
- Use clear, descriptive, and consistent names.
- Prefix names by category, then by scale or purpose.

Consistency Rules
- Keep tokens aligned across CSS, Tailwind, and design tools.
- Use the same semantic aliases in code and design.

Scalability Rules
- Define tokens for reuse across multiple components and screens.
- Avoid one-off values unless absolutely necessary.

Accessibility Rules
- Use tokens that support contrast, legibility, and interaction size.
- Define motion alternatives for reduced motion preferences.

Performance Rules
- Favor token reuse over repeated custom values.
- Keep token definitions efficient and easy to override.
