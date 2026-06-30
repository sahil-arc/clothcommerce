# E-Commerce Website Design System

> Version: 1.0
> Theme: Dark Premium Commerce
> Style: Modern • Minimal • Elevated • Soft Tech

---

# Design Philosophy

The interface is built around a sophisticated dark commerce experience with strong contrast, soft rounded surfaces, and concise typography.

The design system is based on:

- Deep slate surfaces
- Cyan accent highlights
- Rounded 3xl and 2rem cards
- Soft dark shadows
- Structured content hierarchy
- Minimal, modern product-focused layouts
- Subtle hover motion on interactive cards and buttons
- Clean utility-driven Tailwind styling
- Bold, readable type with clear visual rhythm

---

# Brand Personality

Premium

Confident

Modern

Minimal

Refined

Reliable

Tech-driven

Sleek

Accessible

Focused

---

# Color System

## Primary Surface

Slate 950
#020617

## Secondary Surface

Slate 900
#0f172a

## Panel Surface

Slate 950 / 90%
#111827 at 90%

## Border

Slate 800
#1f2937

## Accent

Cyan 500
#22d3ee

## Accent Hover

Cyan 400
#38bdf8

## Text Primary

White
#ffffff

## Text Secondary

Slate 300
#cbd5e1

## Text Muted

Slate 400
#94a3b8

## Background

Slate 950
#020617

## Elevated Card

Slate 900
#0f172a

## Highlight Glow

Cyan 500 / 20%
rgba(34, 211, 238, 0.2)

---

# Border Radius

Pill
999px

Rounded Base
24px / `rounded-3xl`

Rounded Panel
32px / `rounded-[2rem]`

Compact Control
20px / `rounded-full`

---

# Shadows

Soft Surface
0 18px 60px rgba(15, 23, 42, 0.5)

Strong Elevation
0 20px 80px rgba(15, 23, 42, 0.55)

Ambient Glow
0 25px 80px rgba(15, 23, 42, 0.4)

Card Accent
shadow-xl shadow-slate-950/40

---

# Typography

Primary Font
Inter

Fallback
ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

---

# Font Weights

400

500

600

700

---

# Type Scale

H1
48px - 60px
Weight 700
Line Height 1.1

H2
36px
Weight 700
Line Height 1.15

H3
32px
Weight 600
Line Height 1.2

H4
24px
Weight 600
Line Height 1.3

H5
20px
Weight 600
Line Height 1.4

H6
18px
Weight 600
Line Height 1.4

Body Large
18px
Line Height 28px

Body
16px
Line Height 28px

Small
14px
Line Height 24px

Caption
12px
Line Height 20px

---

# Component Patterns

- Page shell uses `bg-slate-950`, `text-slate-100`, and `max-w-6xl` centered content.
- Headers and nav use subtle borders `border-slate-800` with transparent dark panels.
- Cards use `rounded-3xl` or `rounded-[2rem]` with `bg-slate-950/90` or `bg-slate-900/90`.
- Buttons use `rounded-full` with either `bg-cyan-500` or `bg-slate-950`.
- Inputs and selects use `rounded-3xl`, `border-slate-800`, and `focus:border-cyan-400`.
- Accent labels use uppercase tracking and `text-cyan-400`.
- Hover states move cards up slightly and brighten borders to cyan.

---

# Notes

This design system is aligned to the current app implementation using Tailwind utility classes in `src/`.
The active UI tone is a dark, premium commerce theme rather than a light editorial fashion palette.


12px

Line Height 18px

---

# Grid System

Desktop

12 Columns

Container Width

1320px

Gutter

24px

Margin

80px

---

Tablet

8 Columns

---

Mobile

4 Columns

---

# Spacing System

4

8

12

16

20

24

32

40

48

56

64

72

80

96

120

160

---

# Buttons

## Primary

Background

Black

Text

White

Radius

12px

Height

52px

Padding

18px 28px

Hover

Dark Gray

Scale

1.02

---

## Secondary

White

Border

1px Black

Text

Black

Hover

Black

Text White

---

## Ghost

Transparent

No Border

Black Text

---

# Navigation

Height

80px

Sticky

Yes

Blur Background

8px

Logo Left

Navigation Center

Icons Right

Primary CTA Right

---

# Hero Section

Large Editorial Layout

Left

Headline

Description

Buttons

Trust Badges

Right

Floating Image Cards

Rounded Portraits

Floating Labels

Soft Shadow

---

# Image Style

Rounded

32-40px Radius

Portrait Ratio

3:4

Soft Shadow

No Hard Borders

---

# Floating Labels

White Background

Radius

999px

Border

1px Solid #EAEAEA

Shadow

Small

Padding

12px 20px

---

# Cards

White

Rounded

24px

Soft Shadow

Image First

Minimal Text

Hover Lift

---

# Feature Cards

Icon

Title

Description

Centered

---

# Product Cards

Large Image

Minimal Info

Quick Action

Hover Zoom

Rounded Corners

---

# Collections

Masonry Layout

Rounded Cards

Bright Fashion Photography

Minimal Labels

---

# Testimonial

Editorial Layout

Customer Photo

Large Quote

Minimal Navigation

---

# Brand Logos

Grayscale

Opacity 60%

Hover Full Color

---

# CTA Section

Large Typography

Minimal Content

Dual Buttons

Large Product Visual

---

# Footer

5 Column Layout

Newsletter

Navigation

Social Links

Legal

Copyright

---

# Icons

Outline

24px

2px Stroke

Minimal

Rounded

---

# Inputs

Height

56px

Radius

12px

Border

#E5E5E5

Focus

Black

---

# Chips

Rounded

999px

White

Small Shadow

---

# Animation

Page Fade

400ms

Card Hover

TranslateY(-6px)

Button

Scale(1.02)

Image Hover

Scale(1.05)

Navigation

Smooth Sticky

Duration

300ms

Ease

ease-out

---

# Image Treatment

High Contrast

Natural Skin Tone

Premium Lighting

Neutral Background

No Heavy Filters

---

# Photography Style

Lifestyle

Fashion Editorial

Minimal Studio

Luxury Portraits

Bright Colors

Natural Expression

---

# UX Principles

Large readable typography

Minimal distractions

High visual hierarchy

One primary CTA per section

Strong whitespace

Premium photography

Fast scanning

High conversion

Accessibility compliant

---

# Accessibility

Minimum Contrast

4.5:1

Clickable Area

44x44

Keyboard Navigation

Supported

Visible Focus State

Yes

Alt Images

Required

ARIA Labels

Required

---

# Responsive

Desktop

1440+

Laptop

1280

Tablet

1024

Mobile

768

Small Mobile

375

---

# Design Tokens

Radius

--radius-sm

8px

--radius-md

16px

--radius-lg

24px

--radius-xl

32px

---

Spacing

--space-1

4px

--space-2

8px

--space-3

12px

--space-4

16px

...

---

Colors

--color-primary

#111111

--color-bg

#FFFFFF

--color-border

#EAEAEA

--color-muted

#666666

---

Shadows

--shadow-sm

0 4px 12px rgba(0,0,0,.06)

--shadow-md

0 10px 30px rgba(0,0,0,.08)

--shadow-lg

0 20px 60px rgba(0,0,0,.10)

---

# Components

Navbar

Mega Menu

Hero

Collections

Featured Products

Product Card

Category Card

Feature Card

Brand Logos

Testimonials

Newsletter

Footer

Floating Badge

Button

Input

Search

Cart Drawer

Wishlist

Quick View

Product Modal

Breadcrumb

Pagination

Filter Sidebar

Sort Dropdown

Accordion

Tabs

Reviews

FAQ

Sticky CTA

---

# Empty States

No Products

No Search Results

Wishlist Empty

Cart Empty

404

Order Success

Payment Failed

Loading Skeletons

---

# Motion

Hover Lift

Image Zoom

Fade In

Slide Up

Counter Animation

Scroll Reveal

Sticky Navigation

Smooth Page Transition

Lazy Image Loading

---

# Performance

Lazy Images

Responsive Images

Modern Formats

Image CDN

Intersection Observer

Font Display Swap

Critical CSS

Minimal JS

---

# Design Keywords

Minimal

Editorial

Luxury

Premium

Fashion

Lifestyle

Modern

Scandinavian

Rounded

Airy

High-End

Visual Storytelling

White Space

Elegant

High Conversion