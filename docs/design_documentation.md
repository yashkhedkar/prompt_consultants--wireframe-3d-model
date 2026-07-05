# Prompt Consultants Premium Website - Design & Development Documentation

## Table of Contents
1. [Design System](#design-system)
2. [Typography](#typography)
3. [Color Palette](#color-palette)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Animations & Effects](#animations--effects)
7. [Page Structure](#page-structure)
8. [Interaction Patterns](#interaction-patterns)
9. [Performance Optimization](#performance-optimization)
10. [Accessibility](#accessibility)

---

## Design System

### Philosophy
The Prompt Consultants website follows a **minimalist luxury aesthetic** inspired by premium automotive brands. The design emphasizes precision, reliability, and industrial excellence through clean typography, strategic use of white space, and purposeful animations.

### Core Principles
- **Minimalism**: Less is more. Only essential elements are included.
- **Precision**: Every detail aligns with the grid system.
- **Motion**: Smooth, purposeful animations enhance the user experience.
- **Hierarchy**: Clear visual hierarchy guides user attention.
- **Consistency**: Unified patterns across all pages and components.

---

## Typography

### Font Families
- **Primary Font**: Inter (Regular, Semi-bold, Bold)
  - Used for all headings and body text
  - Clean, modern, professional appearance
  - Excellent readability across all screen sizes

- **Accent Font**: Space Mono (Regular, Bold)
  - Used for technical specifications, numbers, and code
  - Monospace design for technical credibility
  - Limited use to maintain visual hierarchy

### Font Scale
\`\`\`
H1: 54px / 3.375rem (weight: 700, letter-spacing: -0.02em)
H2: 42px / 2.625rem (weight: 600, letter-spacing: -0.015em)
H3: 28px / 1.75rem (weight: 600)
Body Large: 18px / 1.125rem (weight: 400, line-height: 1.6)
Body: 16px / 1rem (weight: 400, line-height: 1.6)
Small: 14px / 0.875rem (weight: 400, line-height: 1.5)
XSmall: 12px / 0.75rem (weight: 400, line-height: 1.4)
\`\`\`

### Line Height
- Headings: 1.2 (tight spacing for impact)
- Body text: 1.6 (relaxed spacing for readability)
- Small text: 1.5

### Letter Spacing
- Headings: -0.02em to -0.015em (tighter)
- Body: 0em (default)
- Uppercase labels: 0.05em to 0.1em (tracking)

---

## Color Palette

### Primary Colors
\`\`\`
Primary: #0A1929 (Deep Industrial Blue)
- Used for backgrounds, primary containers
- Provides strong contrast and professional appearance
- Accessible color for dark mode

Secondary: #FFFFFF (Pure White)
- Used for text on dark backgrounds
- Ensures maximum contrast and readability
- Creates clean, minimal aesthetic
\`\`\`

### Accent Colors
\`\`\`
Accent: #1E88E5 (Bright Technical Blue)
- Interactive elements, buttons, links
- Hover states and active indicators
- Accent text and badges

Accent Light: #42A5F5
- Lighter variant for hover states
- Used in gradients and subtle overlays

Accent Dark: #1565C0
- Darker variant for active states
- Used for pressed button states
\`\`\`

### Neutral Colors
\`\`\`
Neutral 50: #FFFFFF
Neutral 100: #F0F2F5
Neutral 200: #E0E3E8
Neutral 300: #C9CED5
Neutral 400: #B0B5BD
Neutral 500: #8A8F97
Neutral 600: #656B75
Neutral 700: #4A505A
Neutral 800: #313842
Neutral 900: #1A1D23
\`\`\`

### Semantic Color Usage
- **Background**: #0A1929 (primary base)
- **Foreground**: #FFFFFF (text on dark)
- **Card**: #1A1D23 (elevated surfaces)
- **Border**: #313842 (dividers and borders)
- **Border Light**: #4A505A (subtle borders)
- **Muted**: #656B75 (secondary text)
- **Success**: #10B981 (validation, success states)
- **Error**: #EF4444 (errors, alerts)
- **Warning**: #F59E0B (warnings)

---

## Spacing & Layout

### Spacing Scale (8px base unit)
\`\`\`
xs: 8px (0.5rem)
sm: 16px (1rem)
md: 32px (2rem)
lg: 64px (4rem)
xl: 96px (6rem)
2xl: 128px (8rem)
\`\`\`

### Container
- Max-width: 1280px (80rem)
- Padding: 16px on mobile, 24px on tablet, 32px on desktop

### Grid System
- Desktop: 12-column grid
- Tablet: 6-column grid
- Mobile: Single column

### Breakpoints
\`\`\`
Mobile: 320px - 768px
Tablet: 769px - 1024px
Desktop: 1025px - 1440px
Ultra-HD: 1441px+
\`\`\`

### Section Padding
\`\`\`
Small sections: py-16 (64px)
Medium sections: py-24 (96px)
Large sections: py-32 (128px)
\`\`\`

---

## Components

### Button Component
**Variants**: Primary, Secondary, Outline
**Sizes**: Small, Medium, Large

\`\`\`
Primary Button:
- Background: Accent color (#1E88E5)
- Text: White
- Hover: Brighter accent + glow shadow
- Active: Darker accent

Outline Button:
- Background: Transparent
- Border: Accent color
- Text: Accent color
- Hover: Filled with accent background
\`\`\`

### Card Component
- Border: 1px solid (#313842)
- Background: Semi-transparent dark (#1A1D23 with opacity)
- Padding: 24px (md) to 32px (lg)
- Hover: Border color changes to accent

### Service Cards
- 3-column grid on desktop
- Single column on mobile
- Hover effect: elevation (transform: translateY(-8px))
- Border glow on hover
- Expertise bar with animated fill

### Client Logo Cards
- Flexible width (32rem/128px min)
- Hover: Scale 1.02 + glow effect
- Smooth border color transition

### Form Elements
- Input: 12px border-radius
- Focus state: Accent border color
- Validation: Green checkmark for valid, red for invalid
- Labels: Uppercase, 12px, tracking-wider

---

## Animations & Effects

### Loading Screen (3 seconds total)
\`\`\`
1. Logo fade-in + scale (0.8s)
   - Opacity: 0 → 1
   - Scale: 0.8 → 1
   
2. Text stagger reveal (2.4s total)
   - Each element: 100ms delay
   - Opacity: 0 → 1
   - TranslateY: 20px → 0px
   
3. Progress bar fill (2.4s)
   - ScaleX: 0 → 1
   - Easing: easeInOut
   
4. Fade out (0.5s at 3s mark)
   - Opacity: 1 → 0
\`\`\`

### Entrance Animations
\`\`\`
Fade In:
- Duration: 600ms
- Easing: ease-out-cubic
- opacity: 0 → 1

Slide Up:
- Duration: 600ms
- Easing: ease-out-cubic
- opacity: 0 → 1
- translateY: 30px → 0px

Scale In:
- Duration: 600ms
- Easing: ease-out-cubic
- opacity: 0 → 1
- scale: 0.95 → 1

Blur In:
- Duration: 800ms
- Easing: ease-out
- opacity: 0 → 1
- filter: blur(10px) → blur(0px)
\`\`\`

### Scroll Animations
\`\`\`
Parallax:
- Triggered on scroll
- TranslateY based on scroll percentage
- Speed: 0.5x of scroll speed
- Creates depth effect

Reveal on Scroll:
- Triggered at 30% viewport height
- Opacity: 0 → 1
- Stagger children by 100ms
- Element stays visible after reveal

Scale on Entrance:
- Combined with fade
- Scale: 0.95 → 1
- Subtle depth effect
\`\`\`

### Hover Animations
\`\`\`
Button Hover:
- Scale: 1 → 1.05
- Shadow: base → elevated
- Duration: 300ms

Link Hover:
- Underline width: 0% → 100%
- Easing: ease-out
- Duration: 300ms
- Origin: left

Card Hover:
- Transform: translateY(0) → translateY(-8px)
- Border color: neutral → accent
- Background: slight overlay
- Duration: 300ms

3D Model Hover:
- Rotation speed increases
- Lighting brightens
- Subtle glow effect appears
\`\`\`

### Interactive Animations
\`\`\`
Form Input Focus:
- Border color: neutral → accent
- Bottom border grows: 0% → 100%
- Duration: 300ms

Form Submission:
- Button shows loading spinner
- Input fields disabled
- Success state after 1s

Navigation Scroll:
- Background opacity: 0 → 0.95
- Backdrop blur applied
- Border fades in
- Smooth 300ms transition
\`\`\`

### Timing Functions
\`\`\`
Primary easing: cubic-bezier(0.4, 0, 0.2, 1) [ease-out]
Fast feedback: cubic-bezier(0.25, 0.46, 0.45, 0.94)
Slow elegant: cubic-bezier(0.25, 0.1, 0.25, 1)

Duration ranges:
- Micro interactions: 200-300ms
- Component transitions: 300-500ms
- Page transitions: 500-800ms
- Major sections: 800ms-1s
\`\`\`

---

## Page Structure

### Page: Homepage
1. **Loading Screen** (3s)
   - Branded logo reveal with stagger
   - Progress bar animation
   - Text reveals

2. **Navigation** (Fixed)
   - Sticky positioning
   - Color transition on scroll
   - Mobile hamburger menu

3. **Hero Section** (100vh)
   - Full-screen coverage
   - Centered text
   - Parallax text on mouse movement
   - Scroll indicator with pulsing animation
   - CTA button with glow on hover

4. **Services Section** (3 cards)
   - Grid layout (responsive)
   - Service cards with expertise bars
   - Animated counters
   - Hover elevation effect
   - Staggered entrance animation

5. **3D Showcase Section** (80vh)
   - React Three Fiber canvas
   - Interactive boiler pump model
   - Auto-rotate on idle
   - Mouse-follow rotation
   - Specs panel on the side

6. **Stats Section** (4 columns)
   - Animated number counters
   - Start animation on scroll
   - Border accent on top

7. **Clients Carousel** (Horizontal scroll)
   - Auto-scroll every 4s
   - Manual controls (dots)
   - Pause on hover
   - Smooth transitions

8. **CTA Section**
   - Gradient text effect
   - Dual buttons (primary + outline)
   - Large call-to-action
   - Centered layout

9. **Footer** (4 columns)
   - Company, Services, Resources, Legal
   - Hover underline animations
   - Social media links
   - Copyright info

### Page: About
1. Hero with company name
2. Company story section
3. Timeline of milestones
4. Team profiles with roles
5. Core values section
6. Call-to-action
7. Footer

### Page: Services
1. Hero section
2. Individual service detail pages (3 per service)
   - Service name and description
   - Key benefits list
   - Expertise bar with animation
   - Alternating layout (image on left/right)
   - Related services link

### Page: Contact
1. Hero section
2. Contact form (left) + info (right)
   - Form validation and submission animation
   - Contact information cards
   - Working hours / availability
   - Social links
3. Footer

---

## Interaction Patterns

### Navigation Interaction
\`\`\`
Desktop:
- Hover: Underline grows from center
- Click: Smooth page transition

Mobile:
- Tap: Hamburger menu slides in from left
- Tap link: Menu closes, page transitions
- Tap outside: Menu closes
\`\`\`

### Form Interaction
\`\`\`
Focus:
- Input border becomes accent color
- Bottom border line animates in
- Cursor position visible

Type:
- Real-time validation feedback
- Error/success icons appear
- Helper text updates

Submit:
- Button shows loading state
- Form fields disabled
- Success message appears
- Form resets after 2s
\`\`\`

### Scroll Interaction
\`\`\`
Page Scroll:
- Parallax elements move at 0.5x speed
- Elements fade in at 30% viewport
- Navigation background opacity increases
- Scroll indicator disappears after first scroll
- Page position remembered for back navigation

Mouse Movement:
- 3D model rotates based on mouse position
- Text may have subtle parallax
- Hover states activate on proximity
\`\`\`

### 3D Model Interaction
\`\`\`
Auto-rotate:
- Continuous rotation at idle
- Speed: 20s per 360°

Mouse Move:
- Model rotates towards mouse position
- Looks ahead of cursor
- Smooth easing

Click & Drag:
- Model rotates based on drag delta
- Inertia effect after release
- Bounds checking to prevent over-rotation

Scroll:
- Model scales based on scroll depth
- Smooth zoom in/out
- Parallax background

Mobile:
- Touch drag to rotate
- Tap to pause auto-rotation
- Two-finger pinch to zoom
\`\`\`

---

## Performance Optimization

### Image Optimization
- WebP format with PNG fallback
- Responsive images (srcset)
- Lazy loading for below-the-fold images
- Image compression (Tinypng, Imageoptim)

### Code Splitting
- Route-based code splitting with Next.js
- Dynamic imports for heavy components
- Lazy load 3D models

### Animation Performance
- Use `transform` and `opacity` only (GPU accelerated)
- Avoid animating `width`, `height`, `position`
- Use `will-change` for complex animations
- Reduce animation count on mobile

### Bundle Size
- Next.js automatic optimization
- Tailwind CSS purging unused styles
- Minification and compression
- Tree-shaking for unused code

### Caching Strategy
- Static pages cached at build time
- Dynamic content cached at edge
- 3D models cached locally
- Service worker for offline capability (optional)

### Loading Performance
- Critical CSS inline in head
- Defer non-critical CSS and JS
- Prefetch links on hover
- Optimize fonts (swap strategy)

---

## Accessibility

### WCAG 2.1 AA Compliance

### Color Contrast
- Text on background: 7:1 minimum (AAA)
- UI components: 3:1 minimum
- Large text: 4.5:1

### Keyboard Navigation
- All interactive elements keyboard accessible
- Tab order logical
- Focus visible (outline or shadow)
- No keyboard traps

### Screen Readers
- Semantic HTML structure
- ARIA labels for custom components
- Alt text for all images (or marked as decorative)
- Form labels associated with inputs
- Skip navigation link

### Motion & Animation
- Respect `prefers-reduced-motion` media query
- Animations optional, not required
- No flashing or auto-playing videos
- Pause animations on hover

### Responsive Design
- Mobile-first approach
- Touch target size: 44x44px minimum
- Readable font sizes: 16px+ minimum
- Adequate spacing between interactive elements

### Form Accessibility
- Clear labels for all fields
- Error messages descriptive and associated
- Success/validation states clear
- Required fields marked
- Instructions provided for complex inputs

---

## Browser Support
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- iOS Safari: Latest 2 versions
- Mobile Chrome: Latest 2 versions

---

## Development Workflow

### Tools & Technologies
- **Framework**: Next.js 16
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **3D Graphics**: React Three Fiber + Drei
- **Fonts**: Google Fonts (Inter, Space Mono)
- **Icons**: Lucide React
- **Form Handling**: React Hook Form (optional)
- **Analytics**: Google Analytics / Vercel Analytics

### File Structure
\`\`\`
/app
  /layout.tsx
  /page.tsx (homepage)
  /about/page.tsx
  /services/page.tsx
  /products/page.tsx
  /portfolio/page.tsx
  /contact/page.tsx
  /globals.css (design tokens)

/components
  /loading-screen.tsx
  /navigation.tsx
  /hero-section.tsx
  /service-card.tsx
  /clients-carousel.tsx
  /section-wrapper.tsx
  /button.tsx
  /footer.tsx
  /ui/* (shadcn components)

/public
  /fonts/
  /images/
  /models/ (3D models)

/scripts
  /seed-database.ts
  /generate-sitemap.ts
\`\`\`

---

## Future Enhancements
1. Dynamic blog section with CMS integration
2. Product comparison tool
3. Live chat widget
4. Video testimonials section
5. Interactive ROI calculator
6. Advanced 3D model library
7. Performance dashboard
8. Client portal
9. Email newsletter signup
10. Dark/light mode toggle

---

## Deployment
- **Platform**: Vercel (recommended)
- **Domain**: Custom domain setup
- **SSL**: Automatic HTTPS
- **CDN**: Vercel Edge Network
- **Analytics**: Built-in Vercel Analytics
- **Environment**: Production, Preview, Development

---

## Maintenance & Updates
- Regular security updates
- Performance monitoring
- User feedback integration
- Feature additions quarterly
- SEO optimization ongoing
- A/B testing for conversions

---

## Contact & Support
For questions or issues:
- Email: dev@promptconsultants.in
- GitHub: (Internal repository)
- Documentation: This file + inline code comments

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: Production Ready
