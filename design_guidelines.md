# 점심 메뉴 추천 서비스 - Design Guidelines

## Design Approach: Skeuomorphic Design System

This application uses **skeuomorphic design** as its primary aesthetic direction, creating depth, texture, and real-world material feel through shadows, gradients, and tactile interfaces.

## Core Design Principles

**Skeuomorphic Elements:**
- Multi-layered shadows for depth (outer shadow + inner highlights)
- Textured backgrounds (subtle noise, gradients mimicking materials)
- Raised/pressed button states with realistic lighting
- Card designs with beveled edges and material texture
- Toggle switches that mimic physical switches
- 3D-looking containers with highlights and shadows

**Dark Mode Implementation:**
- Primary dark background: Deep charcoal with subtle texture (#1a1a1a - #2d2d2d gradient)
- Elevated surfaces: Lighter shades (#2d2d2d, #3a3a3a) with inner glow
- Light mode: Soft whites and creams (#f5f5f5, #e8e8e8) with warm undertones
- Shadows in dark mode: Use subtle colored glows (rgba(100, 100, 255, 0.2)) instead of pure black
- Mode toggle: Physical-looking switch with smooth transition

## Typography

**Font Stack:**
- Primary: 'Pretendard', 'Apple SD Gothic Neo', sans-serif (Korean-optimized)
- Headings: 700-800 weight for bold presence
- Body: 400-500 weight for readability
- Sizes: 32px hero titles, 20px section headers, 16px body, 14px captions

## Layout System

**Spacing Units:** Tailwind 4, 6, 8, 12, 16 units for consistent rhythm
**Container:** max-w-4xl centered for focus on mobile-first experience
**Grid:** Single column on mobile, 2-column for menu cards on tablet+

## Key Components

**Hero Section:**
- Compact header (no large hero image)
- App title with embossed text effect
- Dark mode toggle (skeuomorphic switch in top-right)
- Subtle textured background with radial gradient

**Menu Recommendation Card:**
- Large, central card with deep shadow and inner highlight
- Textured background mimicking a food menu card
- Menu name (Korean) in large, bold text
- Category badge with pressed-in effect
- "추천받기" button with raised, 3D appearance

**Category Filter:**
- Pill-shaped buttons with beveled edges
- Active state: Pressed-in with inner shadow
- Inactive: Raised with outer shadow
- Categories: 한식, 중식, 일식, 양식, 분식, 카페

**History Section:**
- Stack of cards with slightly rotated, overlapping effect
- Each card shows previous recommendations
- Subtle drop shadows creating depth

**Recommendation Button:**
- Large, prominent, circular or rounded-rect
- Multi-layer shadow (outer + inner)
- Gradient fill mimicking glossy material
- Press animation: Inner shadow increase, slight scale down
- Icon: Refresh/dice icon with slight 3D effect

## Component Details

**Buttons:**
- Border-radius: 12-16px for soft, approachable feel
- Height: 48-56px for touch-friendly targets
- Shadow layers: 2-3 for depth (offset, blur, spread)
- Hover: Slight lift (shadow increase)
- Active: Press down (shadow decrease, inner shadow)

**Cards:**
- Border-radius: 16-20px
- Padding: p-6 to p-8
- Shadow: Multi-layer (outer dark + inner light highlight)
- Background: Gradient with noise texture overlay

**Form Elements:**
- None needed (pure recommendation interface)

## Mobile Responsive Strategy

**Breakpoints:**
- Mobile: < 640px (single column, full-width cards)
- Tablet: 640-1024px (2-column grids where applicable)
- Desktop: > 1024px (contained max-width layout)

**Touch Optimization:**
- Minimum tap target: 48x48px
- Increased padding on mobile (p-4 vs p-6)
- Larger text on mobile for readability

## SEO Optimization

**Meta Tags:**
```
Title: "점심 메뉴 추천 - 오늘 뭐 먹지? 랜덤 메뉴 추천"
Description: "고민 끝! 랜덤 점심 메뉴 추천 서비스. 한식, 중식, 일식, 양식 카테고리별 메뉴를 추천받으세요."
Keywords: "점심 메뉴, 메뉴 추천, 오늘 뭐 먹지, 랜덤 메뉴"
```

**Semantic HTML:**
- `<main>`, `<section>`, `<article>` for structure
- `<h1>` for app title, `<h2>` for sections
- Proper heading hierarchy
- Alt text for any icons/graphics

**Open Graph:**
- og:title, og:description, og:type
- og:image with preview card design

## Images

**No large hero image required**

**Optional decorative elements:**
- Food category icons (subtle, line-art style)
- Background texture (noise pattern, very subtle)
- All decorative, not content-critical

## Visual Hierarchy

**Primary Action:** Large "메뉴 추천받기" button (most prominent)
**Secondary:** Category filters (visible but supporting)
**Tertiary:** History section (collapsed/expandable)

**Color Accents:**
- Primary action: Warm gradient (orange to red, food-associated)
- Categories: Distinct colors per type (green for 한식, red for 중식, etc.)
- Dark mode: Desaturated versions of same colors

## Animations

**Minimal, purposeful:**
- Button press/release (150ms ease)
- Card flip/reveal for new recommendation (300ms)
- Dark mode toggle (smooth 200ms transition)
- NO scroll animations, NO excessive motion

## Performance Considerations

- CSS-only skeuomorphic effects (no heavy images)
- Preload Korean fonts
- Lazy load history items if extensive
- LocalStorage for dark mode preference

This design creates a tactile, engaging experience that makes the daily lunch decision feel satisfying and fun through skeuomorphic aesthetics while maintaining excellent usability and performance.