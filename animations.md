# Animation Guidelines

This document defines the animation architecture for the premium modern e-commerce platform. It is the official motion design system reference for designers, engineers, and product owners.

The motion language combines:
- Apple smoothness
- Nike energy
- Linear minimal motion
- Framer creativity
- Stripe fluid motion
- Tesla premium feel
- Awwwards storytelling

Animations should feel purposeful, polished, and supportive of the commerce experience.

---

## 1. Motion Philosophy

### Why motion exists
Motion exists to create clarity, convey meaning, and connect product behavior with emotional value. It is the invisible thread that tells users where to look, what changed, and what action is next.

### Purpose of motion
- Guide attention to the most important element.
- Provide feedback for interaction and state changes.
- Connect transitions between pages and sections.
- Elevate the brand by making the experience feel premium.

### How motion guides users
Motion is used as a navigation aid. Subtle movement highlights new content, entrance animations show hierarchy, and transitions ease users between states while preserving context.

### How motion improves UX
- Reduces cognitive load by making changes predictable.
- Helps users understand relationships between elements.
- Makes interactions feel responsive and valuable.
- Reinforces trust through fluid, stable motion.

### How to keep animations elegant
- Keep motion subtle, intentional, and minimal.
- Avoid excessive duration, overshoot, or competing effects.
- Prioritize clarity over decoration.
- Use motion only when it improves comprehension or delight.

### Performance-first animation principles
- Animate transforms and opacity first.
- Prefer GPU-accelerated properties.
- Limit layout-triggered animations.
- Use lazy activation for offscreen content.
- Keep animation code simple and declarative.

### Accessibility considerations
- Respect `prefers-reduced-motion` globally.
- Provide an instant alternative for critical transitions.
- Avoid motion that can induce dizziness, flashing, or discomfort.
- Ensure motion does not mask important content or text.
- Keep interaction feedback accessible via keyboard and screen readers.

---

## 2. Animation Timing

### Standard durations
- **Ultra Fast:** 80–120ms
- **Fast:** 140–180ms
- **Normal:** 220–280ms
- **Slow:** 360–420ms
- **Extra Slow:** 520–680ms

### When to use each
- **Ultra Fast:** micro interactions, button taps, icon toggles.
- **Fast:** hover states, quick feedback, short reveals.
- **Normal:** panel entrance, small page transitions, CTA animations.
- **Slow:** hero reveals, section transitions, modal openings.
- **Extra Slow:** storytelling sequences, full-screen page reveals, premium loading experiences.

---

## 3. Easing Curves

### Standard
- Clean, neutral, time-tested ease: `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- Use for baseline fades, simple reveals, and subtle movement.

### Smooth
- Soft and polished: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Use for hero reveals, cards, and section entrances.

### Elastic
- Expressive and springy: `cubic-bezier(0.2, 1.2, 0.3, 1)`.
- Use sparingly for premium callouts, CTA emphasis, and creative brand moments.

### Spring
- Natural rebound motion: `spring({ stiffness: 240, damping: 22 })`.
- Use for interactive panel opens, drawer motion, and bouncy toggles.

### Bounce
- Fun and energetic: `cubic-bezier(0.68, -0.55, 0.27, 1.55)`.
- Use only for brand-forward interactions or expressive product reveals.

### Ease In
- Gentle ramp-up: `cubic-bezier(0.42, 0, 1, 1)`.
- Use for elements entering from below or shrinking out.

### Ease Out
- Smooth finish: `cubic-bezier(0, 0, 0.58, 1)`.
- Use for exits, endings, and natural decays.

### Ease In Out
- Balanced motion: `cubic-bezier(0.42, 0, 0.58, 1)`.
- Use for mid-weight transitions, overlays, and page moves.

### Premium Apple Style
- Refined and effortless: `cubic-bezier(0.12, 0.44, 0.39, 1)`.
- Use for hero text, navigation reveal, and high-end product gestures.

---

## 4. Page Transition System

### Landing Page
- Entrance: layered fade and upward motion with a soft reveal.
- Exit: subtle fade-out while content drifts away.
- Behavior: the landing page should feel welcoming and premium.

### Products
- Entrance: tile-based fade-up, gentle stagger to reveal products progressively.
- Exit: quick fade with slight scale reduction.
- Behavior: products should emerge with momentum and structure.

### Product Details
- Entrance: a smooth hero-scale reveal for imagery and text.
- Exit: content dissolves while the background remains stable.
- Behavior: detail pages should feel grounded and focused.

### Cart
- Entrance: drawer or panel slide from right with soft opacity.
- Exit: slide away with a fast, clean motion.
- Behavior: cart transitions are utilitarian yet premium.

### Checkout
- Entrance: section-by-section reveal with controlled slow motion.
- Exit: confirm transition with a reassuring fade and lift.
- Behavior: checkout should feel calm, trustworthy, and precise.

### About
- Entrance: content arrives with storytelling cadence, reveal by section.
- Exit: fade and drift.
- Behavior: about pages should feel expansive and narrative-driven.

### Contact
- Entrance: form and info cards slide into place with a soft bounce.
- Exit: content dissolves gently.
- Behavior: contact pages should feel helpful and immediate.

### Authentication
- Entrance: compact forms pop in with premium scale and opacity.
- Exit: fade with quick scale.
- Behavior: auth flows should be quick, secure, and polished.

### 404
- Entrance: playful yet refined reveal with subtle motion.
- Exit: minimal, allowing users to recover quickly.
- Behavior: 404 should reassure and redirect gracefully.

### Loading Screen
- Entrance: animated shimmer or gradient with elegant pacing.
- Exit: fade away once the content is ready.
- Behavior: loading should feel intentional and premium.

### Exit Animation
- Use a restrained fade or scale-down with seamless continuity.
- The exit should never feel abrupt or disorienting.

### Page Reveal
- Reveal content in layers, starting with key visual elements.
- Use partial masks or soft overlays for storytelling impact.

---

## 5. Navbar Animation

### Sticky Navbar
- The navbar should transition into sticky mode with a compact, elevated frame.
- Use subtle shadow and backdrop blending when it becomes fixed.

### Background Blur
- Enable a soft blur behind the navbar during scroll.
- Use fresh semi-transparent surfaces for a premium glass effect.

### Shrink Effect
- On scroll, the navbar gently reduces height and tightens spacing.
- The effect should feel responsive and support content focus.

### Shadow
- Add a soft shadow on sticky or scrolled states.
- Keep shadow subtle and layered, never heavy.

### Hide on Scroll
- Hide the navbar when scrolling down quickly, reveal on scroll up.
- Use a smooth vertical translation with opacity fade.

### Reveal on Scroll Up
- Reveal the navbar from the top with a fluid slide and fade.
- This supports users returning to navigation seamlessly.

### Logo Animation
- Apply a gentle scale or opacity reveal on initial page load.
- Use longer duration and premium easing for the logo entrance.

### Navigation Link Hover
- Links should animate with a soft underline or color shift.
- Keep hover motion smooth and low-key.

### Underline Animation
- Use animated underlines that expand from the center or left.
- Transition the underline with spring or smooth easing.

### Mega Menu Animation
- Use layered fade and stagger for menu groups.
- Animate cards or featured imagery inside the mega menu with subtle upward motion.

### Mobile Menu Animation
- Animate the mobile menu as a slide-in panel with soft opacity.
- Use delayed child reveals for menu items.

### Search Animation
- Expand search input with width growth and fade.
- Use a gentle scale or subtle glow for the active state.

### Cart Animation
- Animate the cart icon with a temporary bounce or pulse when items change.
- Use a short, supportive motion tied to state changes.

### Wishlist Animation
- Animate wishlist interactions with a soft pop or scale effect.
- Keep the motion expressive but not distracting.

---

## 6. Hero Animation

### Hero Fade
- Use a gentle fade-in for hero background and content.
- Time the hero fade so the first screen feels cohesive.

### Text Reveal
- Animate hero text in a polished staggered sequence.
- Text should feel like it appears with intention.

### Word By Word Animation
- Use word-level reveal for headline emphasis.
- Keep word motion subtle and elegantly spaced.

### Character Animation
- Reserve character animation for premium headings or callouts.
- Use fast yet smooth character motion for refined impact.

### Background Zoom
- Apply a slow, subtle zoom to hero imagery or gradients.
- The motion should feel cinematic and not overpower content.

### Gradient Animation
- Animate gradients gently across hero surfaces.
- Use low-frequency motion to support the premium aesthetic.

### Floating Objects
- Add soft drifting shapes or ambient elements.
- Motion should feel slow and elegant, enhancing depth.

### Image Rotation
- Use minimal rotation for layered product visuals.
- Keep the movement small and premium.

### CTA Button Animation
- Animate CTAs with a soft entrance, hover scale, and glowing highlight.
- Use motion to draw attention without overwhelming the hero.

### Scroll Indicator
- Use a subtle bounce or pulse to signal scroll.
- Keep the indicator refined and consistent with the hero tone.

### Mouse Follow
- For hero visuals, use very subtle cursor-follow motion on desktop.
- Prioritize low intensity and accessible motion.

### Parallax Layers
- Use layered parallax on hero imagery for depth.
- Keep parallax movement slow and controlled.

---

## 7. Scroll Animation

### Fade Up
- Use fade-up entrance for cards, text blocks, and images.
- Gentle movement with easing gives a premium lift.

### Fade Down
- Use fade-down for sections that enter from above.
- The motion should feel grounded and balanced.

### Fade Left
- Apply fade-left to content that slides in horizontally.
- Useful for alternating section layouts.

### Fade Right
- Use fade-right to mirror fade-left behavior.
- Keep the motion consistent and symmetrical.

### Scale
- Use subtle scale on reveal for premium content.
- Avoid large zooms; keep the effect restrained.

### Rotate
- Use small rotational offsets for decorative elements.
- Reserve rotation for creative hero or product pieces.

### Blur Reveal
- Reveal content by transitioning from soft blur to sharp focus.
- Use this to create a premium photographic feel.

### Mask Reveal
- Use masks for polished section reveals.
- Animate the mask from edge to center or with diagonal movement.

### Clip Path Reveal
- Use clip path transitions for premium entrances.
- Keep shapes simple and avoid jarring motion.

### Stagger Animation
- Stagger child reveal to build momentum and hierarchy.
- Good for lists, cards, and feature groups.

### Section Reveal
- Animate sections as cohesive units with layered child motion.
- Use slower timing for flagship content.

### Card Reveal
- Reveal cards with soft upward motion and opacity.
- Use a short delay between items for a refined cascade.

### Image Reveal
- Images should reveal with gentle scale and opacity.
- Use a slow deceleration for premium effect.

---

## 8. Product Card Animation

### Hover Lift
- Apply a small y-offset lift on hover.
- The motion should feel tactile and light.

### Image Zoom
- Use subtle scale zoom on hover for product images.
- Keep it refined and not overpowering.

### Image Swap
- Animate image swaps with crossfade or layered opacity.
- Use smooth transitions to preserve product clarity.

### Glow
- Add a faint glow or halo on premium product cards.
- Use restrained intensity.

### Shadow
- Shift shadow on hover to convey elevation.
- Keep shadows soft and natural.

### Border Highlight
- Use animated border highlights for focus or active states.
- Keep the highlight elegant and restrained.

### Wishlist Pop
- Animate wishlist toggles with a soft pop and scale.
- The motion should feel satisfying and quick.

### Add To Cart
- Use a short burst of motion to confirm cart interactions.
- Keep the animation direct and supportive.

### Quick View
- Reveal quick view overlays with smooth panel motion.
- Use soft opacity and scale transitions.

### Rating Reveal
- Animate rating stars with sequential fade or pop.
- Keep the motion light and supportive.

### Price Animation
- Animate price changes with subtle scale or position shifts.
- Keep pricing motion clear and premium.

### Discount Badge
- Reveal discount badges with a fast, confident pop.
- Use expressive easing for brand-forward impact.

---

## 9. Button Animation

### Primary Button
- Entrance: soft opacity and scale from 0.96 to 1.
- Hover: slight scale and glow.
- Press: short inset motion.

### Outline Button
- Entrance: fade with subtle border reveal.
- Hover: border accent and soft surface lift.
- Press: brief inward scale.

### Ghost Button
- Entrance: gentle opacity fade.
- Hover: subtle background wash or underline.
- Press: tactile scale.

### Loading Button
- Animate spinner or progress indicator inside the button.
- Keep the animation smooth and minimal.

### Ripple
- Use only in expressive or premium cases for button taps.
- Keep ripple subtle and centered.

### Glow
- Add a controlled glow for high-priority CTAs.
- Use low intensity and smooth fade.

### Scale
- Use slight scale for hover and active states.
- Keep scale modest to preserve layout.

### Press Effect
- Use fast, responsive inset motion for button press.
- Support with a matching opacity reduction.

### Magnetic Button
- Use magnetic motion carefully for premium hero CTAs.
- The effect should be light and playful, not distracting.

### Arrow Movement
- Animate arrow icons with a short slide or rotation.
- Use on CTAs and directional links.

### Gradient Animation
- Animate gradient shifts slowly across button surfaces.
- Keep motion low-frequency and premium.

---

## 10. Card Animation

### Glass Card
- Use smooth opacity and blur transitions.
- Keep glass surfaces elegant with soft reveal.

### Floating Card
- Use subtle vertical motion and shadow.
- The motion should feel buoyant and premium.

### Hover
- Increase elevation and opacity on hover.
- Keep hover transitions short and smooth.

### Tilt
- Use slight tilt motion for interactive cards.
- Keep the angle mild and controlled.

### 3D Rotation
- Use minimal 3D rotation for decorative or product-focused cards.
- Use perspective sparingly.

### Depth
- Combine layered shadows, blur, and scale for depth.
- Keep the effect subtle.

### Shadow
- Animate shadow softness and offset on interaction.
- Use shadow to reinforce spatial relationships.

### Border Glow
- Add a faint animated glow to accent high-value cards.
- Keep glow restrained and elegant.

---

## 11. Image Animation

### Lazy Reveal
- Reveal images with fade and scale when they enter viewport.
- Use lazy activation for performance.

### Scale
- Use subtle scaling for emphasis.
- Avoid aggressive zoom on product imagery.

### Zoom
- Use slow, premium zoom for hero or editorial images.
- Keep motion smooth and uncluttered.

### Rotate
- Use small rotation offsets on decorative imagery.
- Keep rotational motion understated.

### Parallax
- Animate image layers with slow parallax.
- Use parallax selectively to add depth.

### Mask Reveal
- Reveal images through masks or soft shapes.
- Keep the effect refined.

### Hover Reveal
- Animate alternate image states on hover with opacity and scale.
- Keep transitions smooth.

### Mouse Tilt
- Apply very gentle tilt to images on cursor movement.
- Only on desktop and low intensity.

---

## 12. Section Animations

### Categories
- Reveal category cards with staggered fade-up.
- Use consistent timing for a premium discovery feel.

### Features
- Use sequential reveal with icon motion and text fade.
- Keep each feature block calm and readable.

### Testimonials
- Animate testimonial cards in a slow carousel or stagger reveal.
- Use subtle opacity and lift.

### Newsletter
- Animate form reveal with gentle upward motion.
- Keep the call-to-action warm and inviting.

### FAQ
- Animate accordion expansions with smooth height and opacity.
- Use soft duration for readable motion.

### Banner
- Use slide or fade reveal for banners.
- Apply subtle accent motion on CTA buttons.

### Brands
- Reveal logos with a slow marquee or fade animation.
- Keep brand motion minimal and sophisticated.

### Statistics
- Animate counters with easing and incremental motion.
- Use slow, premium timing for numeric reveals.

### Timeline
- Animate timeline steps with sequential appearance.
- Use connectors and markers that draw the eye.

### Gallery
- Reveal gallery items with stagger and scale.
- Keep interaction smooth and supportive.

Each section should have a tailored motion rhythm that reinforces its content and storytelling purpose.

---

## 13. Micro Interactions

### Hover
- Use subtle, responsive motion for hover states.
- Keep hover motion quick and supportive.

### Click
- Provide fast tactile feedback with scale or color.
- Ensure click motion is immediate.

### Focus
- Animate focus rings or surfaces with clear, accessible motion.
- Keep it stable and visible.

### Input
- Animate input focus and filled states softly.
- Use motion to confirm readiness and validation.

### Checkbox
- Use short checkmark animation and state feedback.
- Keep the motion clear and accessible.

### Switch
- Animate the thumb movement with spring-like motion.
- Keep the transition smooth.

### Radio
- Use brief dot animation or highlight transition.
- Keep selection motion subtle.

### Dropdown
- Animate open/close with opacity and vertical motion.
- Keep panels fluid and controlled.

### Accordion
- Animate height and opacity together.
- Use slow easing for comfortable reading.

### Toast
- Animate toast entrance from edge with fade.
- Keep dismissal motion quick and predictable.

### Tooltip
- Reveal tooltips with fade and slight upward motion.
- Keep them responsive and lightweight.

### Modal
- Animate modal open with opacity and scale.
- Close with smooth fade and scale down.

### Drawer
- Slide drawers with ease-out motion.
- Use subtle opacity for backdrop.

### Tabs
- Animate active indicator movement and content fade.
- Keep tab transitions quick and readable.

### Pagination
- Use soft movement for page changes and active states.
- Keep transitions fluid without latency.

---

## 14. Loading Animations

### Skeleton
- Use neutral skeleton shapes with pulse or shimmer.
- Keep animation subtle to avoid distraction.

### Spinner
- Use simple, smooth rotation and ease.
- Prefer minimal geometry.

### Pulse
- Use gentle pulsing for waiting states.
- Keep the rhythm slow and reassuring.

### Shimmer
- Use soft sheen animation for content placeholders.
- Keep it natural and premium.

### Progress Bar
- Animate progress linearly with ease.
- Use motion to indicate forward progress.

### Lottie
- Use Lottie for higher-fidelity brand loading cues.
- Keep playback smooth and not too busy.

### Page Loading
- Use a branded entrance or shimmer while page assets load.
- Keep the experience premium and not jarring.

### Product Loading
- Animate product placeholders and skeletons.
- Keep the loading state aligned with content layout.

---

## 15. Empty States

### Wishlist
- Use gentle entrance motion for empty wishlist messaging.
- Keep the tone encouraging.

### Cart
- Animate empty cart illustration and CTA invites.
- Use calm motion to guide users back to shopping.

### Orders
- Animate list placeholders or guidance panels.
- Keep the experience reassuring.

### Search
- Animate empty search states with fade and icon motion.
- Use gentle encouragement to retry or refine.

### 404
- Use creative storytelling motion with a refined reveal.
- Keep the experience on-brand and friendly.

### No Products
- Animate product absence message with soft motion.
- Keep the experience helpful, not abrupt.

### No Reviews
- Animate copy and illustration in a calm, premium way.
- Keep motion gentle.

---

## 16. Scroll Storytelling

### How scrolling should feel
Scrolling should feel fluid, purposeful, and cinematic. Each scroll step is a narrative beat, not just page movement.

### Scene changes
- Use section reveals to signal new scenes.
- Treat each major area as a stage with its own pace.

### Layer movement
- Move foreground, midground, and background independently.
- Use subtle differences in speed to create depth.

### Depth
- Create spatial depth with scale, blur, and parallax.
- Keep depth consistent and non-distracting.

### Perspective
- Use perspective sparingly for premium page layouts.
- Keep it modest and readable.

### Sticky Sections
- Use sticky anchoring to keep key content in view.
- Animate transitions into and out of pinned states.

### Pinned Sections
- Use pinned stories for hero narratives or product spotlight.
- Keep pinned motion controlled and intentional.

### Scroll Speed
- Match animation pace to scroll velocity.
- Avoid overwhelming users with fast movement.

---

## 17. Parallax System

### Mouse Parallax
- Apply subtle cursor-driven movement to layered elements.
- Keep intensity low and consistent with the premium feel.

### Scroll Parallax
- Use slow parallax offsets for background and hero layers.
- Avoid extreme shifts.

### Image Layers
- Animate image groups with independent motion.
- Use parallax to enhance depth.

### Background Layers
- Move background shapes slowly behind content.
- Keep the motion soft and supportive.

### Floating Shapes
- Use floating shapes to add ambient motion.
- Keep them slow and unobtrusive.

### Cards
- Use mild parallax on cards as the user scrolls.
- Keep the effect subtle.

### Hero
- Use layered hero parallax for premium impact.
- Maintain visual balance.

### Sections
- Use parallax selectively across sections.
- Ensure motion supports the content story.

### Footer
- Add a quiet parallax or fade effect to footer content.
- Keep it elegant and restful.

---

## 18. Mouse Interactions

### Cursor Glow
- Add a subtle glow around the cursor for premium hover states.
- Use sparingly and only on desktop.

### Cursor Scale
- Animate cursor size slightly on interactive elements.
- Keep motion light.

### Cursor Blend
- Use blended cursor effects for premium interactions.
- Keep it soft and compliant with accessibility.

### Cursor Magnet
- Use magnetized pointer motion for hero CTA and product cards.
- Keep the attraction gentle.

### Hover Cursor
- Change cursor appearance on hover with smooth motion.
- Use clear visual distinction.

### Text Cursor
- Animate cursor text interactions with subtle easing.
- Keep text selection motion calm.

### Image Cursor
- Use custom cursor states for image hover only when it enhances discovery.
- Keep it minimal.

### Custom Cursor
- Use custom cursors selectively for premium touchpoints.
- Avoid interfering with regular pointer behavior.

---

## 19. Background Effects

### Animated Gradient
- Use slow-moving gradients for premium backgrounds.
- Keep color transitions soft.

### Mesh Gradient
- Apply mesh gradients for layered depth.
- Use gentle motion and subtle shifts.

### Aurora
- Use aurora effects as ambient, elegant background motion.
- Keep movement calm and fluid.

### Noise Texture
- Animate a low-opacity noise overlay for tactile richness.
- Use only as a subtle texture.

### Floating Blobs
- Animate soft blobs as ambient shapes.
- Keep them slow and organic.

### Particles
- Use particles sparingly for premium detail.
- Keep them lightweight and slow.

### Stars
- Use starry motion for aspirational hero or premium sections.
- Keep it understated.

### Floating Circles
- Animate circles softly in background layers.
- Keep motion smooth.

### Glow
- Use glow effects to add warmth and premium emphasis.
- Keep glow subtle.

---

## 20. Typography Animation

### Heading Reveal
- Animate headings with smooth opacity and vertical motion.
- Keep reveals clean and readable.

### Word Reveal
- Use word-level animation for hero and section headings.
- Keep the timing elegant.

### Character Reveal
- Use character reveal for premium brand moments.
- Keep motion fast and polished.

### Typing Effect
- Use typing only on curated editorial or storytelling copy.
- Keep the speed natural.

### Counter
- Animate numeric counters with smooth easing.
- Use subtle motion for credibility.

### Text Mask
- Reveal text through masks for premium hero effects.
- Keep the effect refined and legible.

### Gradient Text
- Animate gradient across large typographic elements.
- Keep motion slow and premium.

---

## 21. Premium Effects

### Glassmorphism
- Use soft blur, light surfaces, and transparency.
- Keep glass elements elegant and understated.

### Backdrop Blur
- Use backdrop blur for overlays and navigation surfaces.
- Keep the blur moderate and readable.

### Liquid Animation
- Use fluid shape motion for premium brand moments.
- Keep the motion slow and organic.

### Noise Overlay
- Use noise for tactile depth.
- Keep opacity low.

### Glow Effects
- Use glowing accents to highlight premium elements.
- Keep glows controlled.

### Reflection
- Use gentle reflections sparingly on product visuals.
- Keep them subtle.

### Light Sweep
- Use light sweep for shiny surfaces and CTA emphasis.
- Keep animation short and tasteful.

### Frosted Glass
- Use frosted surfaces for navigational layers and cards.
- Animate their entrance softly.

### Floating Panels
- Animate panels with gentle lift and shadow.
- Keep motion premium and calm.

---

## 22. Performance Rules

### GPU Acceleration
- Animate `transform` and `opacity` first.
- Avoid animating `width`, `height`, `top`, or `left` when possible.

### Avoid Layout Thrashing
- Use composited properties.
- Batch DOM changes and avoid forced reflow.

### Lazy Animation
- Only animate when elements are in view.
- Use intersection observers for scroll reveals.

### Intersection Observer
- Use it to trigger offscreen animation only when needed.
- Keep thresholds consistent.

### Reduced Motion
- Honor `prefers-reduced-motion` by disabling non-essential animation.
- Provide static alternatives for critical flows.

### Accessibility
- Ensure motion never interferes with readability or interaction.
- Avoid motion-only cues for critical information.

### Mobile Optimization
- Reduce the number of simultaneous animated elements on mobile.
- Use simpler easing and shorter distances.

### Battery Optimization
- Keep animation light on mobile devices.
- Avoid continuous, high-frequency effects.

---

## 23. Mobile Motion

### Touch Feedback
- Provide immediate, subtle feedback on taps.
- Use short scale or opacity changes.

### Swipe Animation
- Animate swipe navigation with smooth horizontal motion.
- Keep gestures natural and responsive.

### Bottom Sheet
- Animate bottom sheets from the bottom with soft easing.
- Use clear backdrop and stable motion.

### Drawer
- Use slide-in motion from edges.
- Keep the animation quick and fluid.

### Gesture
- Support gestures with responsive visual feedback.
- Keep motion intuitive and predictable.

### Mobile Navigation
- Animate mobile menu reveals with clean vertical motion.
- Keep item reveal stagger short.

### Floating Button
- Animate floating action buttons with gentle entrance and hover states.
- Keep motion supportive and premium.

---

## 24. Libraries

### Framer Motion
- Primary library for declarative React animations.
- Use for page transitions, component reveals, hover states, and layout motion.

### GSAP
- Use for advanced timeline choreography, high-performance sequences, and complex SVG motion.
- Reserve for premium hero sequences and layered storytelling.

### Lenis
- Use for smooth scroll and scroll-based motion control.
- Ideal for premium page storytelling and parallax.

### SplitType
- Use for text splitting into words or characters.
- Ideal for typographic reveal effects.

### React Icons
- Use for animated icon states and interaction feedback.
- Keep icons accessible and consistent.

### Lottie
- Use for high-fidelity animated illustrations and branded loading states.
- Reserve for premium, high-impact moments.

### Motion One
- Use for lightweight, low-level animation control outside React context.
- Great for performant, targeted motion effects.

---

## 25. Animation Matrix

| Component | Entry | Exit | Hover | Click | Scroll | Loading |
| --- | --- | --- | --- | --- | --- | --- |
| Header | fade-down | fade-up | background blur | none | sticky reveal | none |
| Navbar | opacity slide | opacity slide | underline | none | hide on scroll | none |
| Hero | layered fade | fade out | subtle lift | CTA scale | parallax | shimmer |
| Categories | fade-up | fade-down | card lift | none | stagger | skeleton |
| FeaturedProducts | fade-up | fade | card pop | add animation | stagger | skeleton |
| ProductCard | fade-up | fade | lift + zoom | add to cart burst | fade in | skeleton |
| ProductGallery | image reveal | fade | image zoom | image swap | parallax | skeleton |
| ProductInfo | fade-up | fade | button scale | quick view | fade | skeleton |
| CartItem | fade-up | slide-out | none | remove pop | none | skeleton |
| CartSummary | fade | fade | button glow | checkout press | none | skeleton |
| Checkout | section fade | fade | input focus | button press | none | progress bar |
| Modal | scale fade | scale fade | none | close press | none | spinner |
| Drawer | slide | slide | none | item tap | none | spinner |
| Footer | fade-up | fade | none | link press | none | none |
| Button | fade | opacity | scale | press inset | none | loading spinner |
| Input | fade | fade | outline | focus | none | none |
| Badge | fade | fade | none | none | none | none |
| Tooltip | fade | fade | none | none | none | none |
| Toast | slide | slide | none | dismiss | none | none |

---

## 26. Best Practices

### Do
- Use motion to clarify hierarchy and transitions.
- Keep animations short, smooth, and meaningful.
- Respect reduced motion preferences.
- Animate only when it improves user understanding.
- Use consistent timing and easing across the experience.

### Don't
- Use motion for its own sake.
- Overload pages with too many simultaneous effects.
- Animate layout properties unnecessarily.
- Hide or obscure content behind animation.
- Ignore accessibility and performance.

### Consistency Rules
- Use the same core easings globally.
- Keep durations matched to intention.
- Reuse motion patterns for similar components.
- Maintain a coherent visual rhythm.

### Performance Rules
- Animate transforms and opacity.
- Use lazy reveals and intersection observers.
- Keep animations lightweight on mobile.
- Avoid CPU-heavy effects.

### Accessibility Rules
- Honor `prefers-reduced-motion`.
- Ensure focus states remain visible.
- Do not rely on motion alone to communicate state.
- Provide instant alternatives for critical motion.

### Motion Hierarchy
- Define motion priority by content importance.
- Use subtle motion for UI chrome and stronger motion for hero/story sections.
- Keep global transitions slower than micro interactions.

### Animation Priority
- Prioritize user task completion over decorative motion.
- Use motion to support flow, not distract from it.
- Ensure feedback motion is immediate and reliable.

---

This document is the animation charter for the platform. It establishes the motion system, design language, and execution principles for a world-class e-commerce experience that feels premium, fluid, and emotionally resonant.