# GKC Architecture & Design Website - Complete Analysis

## Executive Summary
GKC.ca is a premium architecture firm website built by **Locomotive®** agency, featuring smooth scroll animations, GSAP-powered interactions, and a minimalist design approach. The site won **Awwwards SOTD** with a score of 7.29/10.

---

## 1. TECHNICAL STACK

### Core Technologies
- **JavaScript Libraries:**
  - GSAP (GreenSock Animation Platform) - Main animation engine
  - ScrollTrigger (GSAP Plugin) - Scroll-based animation triggers
  - Locomotive Scroll v4+ - Smooth scrolling library
  - Lottie - Lightweight animation player

- **Styling:**
  - CSS3 with custom properties
  - Modern CSS animations
  - Microinteractions

- **Build Tools:**
  - Modern webpack/bundler setup
  - Asset optimization
  - Code splitting

---

## 2. COLOR PALETTE

### Primary Colors
- **Dark Navy:** `#151F26` - Primary background, text
- **White:** `#FFFFFF` - Text, backgrounds, accents
- **Accent colors:** Subtle grays and muted tones

### Design Philosophy
- Minimalist two-color approach
- High contrast for readability
- Professional, corporate aesthetic
- Clean, architectural feel

---

## 3. WEBSITE STRUCTURE

### Navigation Architecture
```
Homepage (/)
├── About Us (/about-us)
│   ├── Mission & Vision
│   ├── Values
│   ├── History Timeline
│   └── Team Members
├── Expertise (/expertise)
│   ├── Pre-Development
│   ├── Architecture
│   ├── Interior Design
│   └── Master Planning
├── Projects (/project-sectors)
│   ├── Distribution & Warehousing
│   ├── Cold Storage & Food
│   ├── Office Buildings
│   ├── Industrial Multi-Tenant
│   └── Workplace
├── News (/news)
└── Contact
```

### Page Components

#### Homepage Sections
1. **Hero Section**
   - Large heading with company tagline
   - "Discover the world of GKC" CTA
   - Smooth fade-in animation
   - Video or image background

2. **Stats Carousel**
   - "+4M sq. ft. designed and built each year"
   - "$2B+ annual combined construction value"
   - Interactive carousel with prev/next navigation

3. **Featured Projects Slider**
   - Metro Vickers - Fresh Produce Distribution Centre (2023)
   - Cosoltec - Code440 (2022)
   - Congebec - Frozen storage (2024)
   - Molson Coors Canada - Toronto Head Office (2019)
   - Project cards with hover effects

4. **Services Overview**
   - "Our Areas of Expertise" section
   - Icon-based service cards

5. **Call-to-Action**
   - "See Our Projects" button
   - Newsletter signup
   - Contact information

---

## 4. ANIMATION SYSTEM

### Locomotive Scroll Setup
```javascript
// Initialize Locomotive Scroll
const locoScroll = new LocomotiveScroll({
  el: document.querySelector('[data-scroll-container]'),
  smooth: true,
  tablet: {
    smooth: true
  },
  smartphone: {
    smooth: true
  }
});

// Connect Locomotive with GSAP ScrollTrigger
locoScroll.on('scroll', ScrollTrigger.update);

ScrollTrigger.scrollerProxy('[data-scroll-container]', {
  scrollTop(value) {
    return arguments.length 
      ? locoScroll.scrollTo(value, 0, 0) 
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0, 
      left: 0, 
      width: window.innerWidth, 
      height: window.innerHeight
    };
  },
  pinType: document.querySelector('[data-scroll-container]').style.transform 
    ? "transform" 
    : "fixed"
});

// Refresh ScrollTrigger after setup
ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
ScrollTrigger.refresh();
```

### Key Animation Types

#### 1. Parallax Effects
```html
<!-- Locomotive data attributes -->
<div data-scroll data-scroll-speed="2">
  <h1>Slower moving element</h1>
</div>

<div data-scroll data-scroll-speed="-1">
  <img src="image.jpg" alt="Faster moving background">
</div>
```

#### 2. Fade-In Animations
```javascript
// GSAP reveal animation
gsap.utils.toArray('.fade-in-element').forEach(elem => {
  ScrollTrigger.create({
    trigger: elem,
    scroller: '[data-scroll-container]',
    start: 'top 80%',
    end: 'top 30%',
    onEnter: () => {
      gsap.fromTo(elem, 
        { autoAlpha: 0, y: 50 },
        { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
  });
});
```

#### 3. Stagger Animations
```javascript
// Stagger animation for lists
gsap.from('.project-card', {
  scrollTrigger: {
    trigger: '.projects-section',
    scroller: '[data-scroll-container]',
    start: 'top center'
  },
  y: 100,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power3.out'
});
```

#### 4. Pin/Sticky Sections
```javascript
// Pin section while scrolling
ScrollTrigger.create({
  trigger: '.sticky-section',
  scroller: '[data-scroll-container]',
  pin: true,
  start: 'top top',
  end: '+=100%',
  pinSpacing: false
});
```

#### 5. Scale on Scroll
```javascript
// Scale effect
gsap.to('.scale-element', {
  scrollTrigger: {
    trigger: '.scale-element',
    scroller: '[data-scroll-container]',
    scrub: 1,
    start: 'top bottom',
    end: 'top top'
  },
  scale: 1.2,
  ease: 'none'
});
```

---

## 5. HOVER EFFECTS

### Navigation Links
```css
.nav-link {
  position: relative;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: currentColor;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}
```

### Project Cards
```css
.project-card {
  overflow: hidden;
  transition: transform 0.4s ease;
}

.project-card:hover {
  transform: translateY(-8px);
}

.project-card img {
  transition: transform 0.6s ease;
}

.project-card:hover img {
  transform: scale(1.05);
}
```

### Button Interactions
```css
.cta-button {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.cta-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  transition: left 0.4s ease;
}

.cta-button:hover::before {
  left: 0;
}
```

---

## 6. SCROLL MOTION PATTERNS

### Pattern 1: Hero Section
- **Entry:** Fade in with slight upward motion (y: 50 → 0)
- **Timing:** 1.2s duration with power2.out easing
- **Stagger:** Elements appear sequentially (0.2s delay)

### Pattern 2: Image Reveals
- **Trigger:** When element reaches 70% viewport
- **Animation:** Clip-path reveal from bottom
- **Duration:** 0.8s with custom bezier curve
- **Effect:** Image "grows" into view

### Pattern 3: Statistics Counter
- **Trigger:** On scroll into view
- **Animation:** Numbers count up from 0
- **Duration:** 2s
- **Easing:** Exponential out

### Pattern 4: Text Reveals
- **Approach:** Split text into lines/words
- **Animation:** Each line slides up with fade
- **Stagger:** 0.05s between words
- **Effect:** Typewriter-like appearance

### Pattern 5: Horizontal Scroll Sections
```javascript
// Horizontal scroll gallery
gsap.to('.horizontal-scroll', {
  x: () => -(document.querySelector('.horizontal-scroll').scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.horizontal-wrapper',
    scroller: '[data-scroll-container]',
    pin: true,
    scrub: 1,
    end: () => `+=${document.querySelector('.horizontal-scroll').scrollWidth}`
  }
});
```

---

## 7. MICROINTERACTIONS

### Cursor Effects
```javascript
// Custom cursor following mouse
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.3,
    ease: 'power2.out'
  });
});

// Expand on hover
document.querySelectorAll('a, button').forEach(elem => {
  elem.addEventListener('mouseenter', () => {
    gsap.to(cursor, { scale: 1.5, duration: 0.3 });
  });
  elem.addEventListener('mouseleave', () => {
    gsap.to(cursor, { scale: 1, duration: 0.3 });
  });
});
```

### Loading Animation
```javascript
// Page load sequence
const tl = gsap.timeline();

tl.to('.loader', {
  opacity: 0,
  duration: 0.5,
  delay: 1
})
.to('.loader', {
  display: 'none'
})
.from('.hero-content', {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: 'power3.out'
});
```

### Menu Toggle
```javascript
// Animated hamburger menu
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.contains('open');
  
  if (!isOpen) {
    menu.classList.add('open');
    gsap.fromTo(menu,
      { x: '100%' },
      { x: 0, duration: 0.4, ease: 'power2.out' }
    );
  } else {
    gsap.to(menu, {
      x: '100%',
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => menu.classList.remove('open')
    });
  }
});
```

---

## 8. LAYOUT & GRID SYSTEM

### Grid Structure
```css
/* Main container */
.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 80px;
}

/* Responsive breakpoints */
@media (max-width: 1024px) {
  .container { padding: 0 40px; }
}

@media (max-width: 768px) {
  .container { padding: 0 20px; }
}

/* Grid layout */
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}

.col-6 { grid-column: span 6; }
.col-4 { grid-column: span 4; }
.col-3 { grid-column: span 3; }
```

### Typography System
```css
:root {
  /* Font sizes */
  --fs-h1: clamp(3rem, 5vw, 5rem);
  --fs-h2: clamp(2rem, 3.5vw, 3.5rem);
  --fs-h3: clamp(1.5rem, 2.5vw, 2.5rem);
  --fs-body: clamp(1rem, 1.2vw, 1.125rem);
  
  /* Line heights */
  --lh-tight: 1.1;
  --lh-normal: 1.5;
  --lh-loose: 1.8;
  
  /* Font weights */
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-bold: 700;
}

/* Font families */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

h1, h2, h3 {
  font-family: 'Inter', sans-serif;
  font-weight: var(--fw-bold);
  line-height: var(--lh-tight);
}
```

---

## 9. PROJECT CARD COMPONENT

### HTML Structure
```html
<article class="project-card" data-scroll data-scroll-speed="1">
  <div class="project-card__image">
    <img src="project.jpg" alt="Project name" loading="lazy">
    <div class="project-card__overlay"></div>
  </div>
  <div class="project-card__content">
    <span class="project-card__year">2023</span>
    <h3 class="project-card__title">Metro Vickers</h3>
    <p class="project-card__category">Distribution & Warehousing</p>
    <div class="project-card__meta">
      <span class="project-card__area">150,000 sq. ft.</span>
    </div>
  </div>
</article>
```

### CSS Styling
```css
.project-card {
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card__image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
}

.project-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card:hover img {
  transform: scale(1.08);
}

.project-card__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.project-card:hover .project-card__overlay {
  opacity: 1;
}

.project-card__content {
  padding-top: 20px;
}

.project-card__year {
  font-size: 0.875rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.project-card__title {
  font-size: 1.5rem;
  margin: 8px 0;
  font-weight: 600;
}

.project-card__category {
  color: #666;
  font-size: 0.95rem;
}
```

---

## 10. FOOTER STRUCTURE

```html
<footer class="footer" data-scroll-section>
  <div class="container">
    <div class="footer__top">
      <div class="footer__branding">
        <img src="logo.svg" alt="GKC" class="footer__logo">
        <p class="footer__tagline">Aligning vision and action</p>
      </div>
      
      <nav class="footer__nav">
        <div class="footer__column">
          <h4>Company</h4>
          <ul>
            <li><a href="/about-us">About Us</a></li>
            <li><a href="/expertise">Expertise</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/news">News</a></li>
          </ul>
        </div>
        
        <div class="footer__column">
          <h4>Offices</h4>
          <ul>
            <li>Montreal</li>
            <li>Toronto</li>
            <li>Vancouver</li>
          </ul>
        </div>
        
        <div class="footer__column">
          <h4>Connect</h4>
          <ul>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="mailto:reception@gkc.ca">reception@gkc.ca</a></li>
            <li><a href="tel:5147376255">(514) 737-6255</a></li>
          </ul>
        </div>
      </nav>
    </div>
    
    <div class="footer__bottom">
      <p>&copy; 2025 GKC Architecture & Design. All rights reserved.</p>
      <div class="footer__legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
      </div>
    </div>
  </div>
</footer>
```

---

## 11. PERFORMANCE OPTIMIZATIONS

### Image Optimization
```html
<!-- Responsive images -->
<picture>
  <source 
    srcset="image-mobile.webp" 
    media="(max-width: 768px)" 
    type="image/webp">
  <source 
    srcset="image-tablet.webp" 
    media="(max-width: 1024px)" 
    type="image/webp">
  <source 
    srcset="image-desktop.webp" 
    type="image/webp">
  <img 
    src="image.jpg" 
    alt="Project" 
    loading="lazy"
    decoding="async">
</picture>
```

### Lazy Loading
```javascript
// Intersection Observer for lazy loading
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      imageObserver.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});
```

### Code Splitting
```javascript
// Dynamic imports for sections
const loadProjects = () => {
  import('./modules/projects.js').then(module => {
    module.initProjects();
  });
};

// Load on scroll
ScrollTrigger.create({
  trigger: '.projects-section',
  start: 'top bottom',
  once: true,
  onEnter: loadProjects
});
```

---

## 12. RESPONSIVE BEHAVIOR

### Mobile Menu
```css
.mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  background: #151F26;
  transform: translateX(100%);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1000;
}

.mobile-menu.open {
  transform: translateX(0);
}

@media (min-width: 1024px) {
  .mobile-menu {
    display: none;
  }
}
```

### Breakpoint Strategy
```javascript
// Disable smooth scroll on mobile for better performance
const isMobile = window.innerWidth < 768;

const locoScroll = new LocomotiveScroll({
  el: document.querySelector('[data-scroll-container]'),
  smooth: !isMobile,
  smartphone: { smooth: false },
  tablet: { smooth: false }
});
```

---

## 13. ACCESSIBILITY FEATURES

### ARIA Labels
```html
<button aria-label="Open menu" class="menu-toggle">
  <span class="sr-only">Menu</span>
  <span class="hamburger-icon"></span>
</button>

<nav aria-label="Main navigation">
  <!-- navigation items -->
</nav>
```

### Focus States
```css
a:focus-visible,
button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

/* Skip to main content */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 9999;
}

.skip-link:focus {
  top: 0;
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

```javascript
// Disable animations for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(10000); // Effectively instant
  locoScroll.destroy(); // Use native scroll
}
```

---

## 14. TIMELINE COMPONENT (About Page)

### HTML Structure
```html
<section class="timeline" data-scroll-section>
  <div class="container">
    <h2>Our History</h2>
    <div class="timeline__line"></div>
    
    <div class="timeline__items">
      <article class="timeline__item" data-scroll data-scroll-speed="0.8">
        <div class="timeline__marker"></div>
        <div class="timeline__content">
          <span class="timeline__year">2024</span>
          <h3>Expansion to Vancouver</h3>
          <p>The team establishes a presence in Vancouver...</p>
        </div>
      </article>
      
      <article class="timeline__item" data-scroll data-scroll-speed="0.6">
        <div class="timeline__marker"></div>
        <div class="timeline__content">
          <span class="timeline__year">2020</span>
          <h3>Toronto Office Opening</h3>
          <p>The company has established a presence in Toronto...</p>
        </div>
      </article>
    </div>
  </div>
</section>
```

### Animation
```javascript
// Animate timeline items
gsap.utils.toArray('.timeline__item').forEach(item => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      scroller: '[data-scroll-container]',
      start: 'top 80%'
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });
});
```

---

## 15. IMPLEMENTATION CHECKLIST

### Phase 1: Foundation
- [ ] Set up HTML5 boilerplate
- [ ] Install GSAP and Locomotive Scroll via CDN
- [ ] Create base CSS with variables
- [ ] Set up grid system
- [ ] Implement typography system

### Phase 2: Core Structure
- [ ] Build header/navigation
- [ ] Create homepage sections
- [ ] Implement footer
- [ ] Set up routing (if SPA)

### Phase 3: Animations
- [ ] Initialize Locomotive Scroll
- [ ] Connect ScrollTrigger
- [ ] Add parallax effects
- [ ] Implement reveal animations
- [ ] Create hover effects

### Phase 4: Components
- [ ] Build project cards
- [ ] Create carousel/slider
- [ ] Implement forms
- [ ] Add image galleries

### Phase 5: Optimization
- [ ] Lazy load images
- [ ] Code splitting
- [ ] Minify assets
- [ ] Add loading states
- [ ] Test performance

### Phase 6: Refinement
- [ ] Add microinteractions
- [ ] Implement accessibility features
- [ ] Cross-browser testing
- [ ] Mobile optimization
- [ ] Final polish

---

## 16. KEY CDN LINKS

```html
<!-- GSAP Core -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>

<!-- GSAP ScrollTrigger -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

<!-- Locomotive Scroll -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/[email protected]/dist/locomotive-scroll.min.css">
<script src="https://cdn.jsdelivr.net/npm/[email protected]/dist/locomotive-scroll.min.js"></script>

<!-- Lottie (Optional) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>
```

---

## 17. COMMON PITFALLS & SOLUTIONS

### Issue 1: ScrollTrigger Not Working
**Problem:** Animations don't trigger on scroll
**Solution:** Ensure ScrollTrigger is initialized after Locomotive:
```javascript
// WRONG ORDER
gsap.to('.element', { /* animation */ });
const locoScroll = new LocomotiveScroll({ /* config */ });

// CORRECT ORDER
const locoScroll = new LocomotiveScroll({ /* config */ });
locoScroll.on('scroll', ScrollTrigger.update);
ScrollTrigger.scrollerProxy(/* ... */);
gsap.to('.element', { /* animation */ }); // Now add animations
ScrollTrigger.refresh();
```

### Issue 2: Janky Scroll Performance
**Problem:** Scrolling feels stuttery
**Solution:** Optimize animations and use will-change:
```css
.animated-element {
  will-change: transform;
}
```

### Issue 3: Height Calculation Issues
**Problem:** Scroll distance is wrong
**Solution:** Refresh after all content loads:
```javascript
window.addEventListener('load', () => {
  locoScroll.update();
  ScrollTrigger.refresh();
});
```

---

## 18. DESIGN PRINCIPLES

### Visual Hierarchy
1. **Large hero text** - Immediate impact
2. **Strategic whitespace** - Breathing room
3. **Grid alignment** - Clean organization
4. **Minimal color** - Professional focus
5. **Quality imagery** - Showcase work

### Animation Philosophy
- **Subtle** - Don't overpower content
- **Purposeful** - Guide user attention
- **Performant** - 60fps target
- **Accessible** - Respect user preferences
- **Delightful** - Add personality

### Content Strategy
- **Concise copy** - Clear messaging
- **Visual storytelling** - Images first
- **Strategic CTAs** - Obvious next steps
- **Social proof** - Stats and awards
- **Trust signals** - Client logos

---

## 19. FINAL TIPS

1. **Start Simple:** Build the HTML structure first before adding animations
2. **Test Early:** Check animations in Chrome, Firefox, Safari
3. **Mobile First:** Design for mobile, enhance for desktop
4. **Performance Budget:** Keep page weight under 3MB
5. **Iterate:** Don't try to perfect everything at once
6. **Documentation:** Comment your code, especially animation timings
7. **Version Control:** Use Git from the start
8. **Asset Organization:** Keep images, CSS, JS well-organized
9. **Browser DevTools:** Use performance profiler to optimize
10. **User Testing:** Get feedback on scroll behavior

---

## 20. RESOURCES

### Documentation
- [GSAP Docs](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Locomotive Scroll Docs](https://locomotivemtl.github.io/locomotive-scroll/)

### Tutorials
- GSAP + Locomotive integration examples on CodePen
- GreenSock forums for troubleshooting
- CSS-Tricks articles on scroll animations

### Tools
- Chrome DevTools Performance tab
- Lighthouse for audits
- WebPageTest for speed testing

---

## CONCLUSION

The GKC website exemplifies modern web design with smooth animations, thoughtful interactions, and clean aesthetics. By combining Locomotive Scroll's buttery-smooth scrolling with GSAP's powerful animation capabilities, you can create similarly engaging experiences. Focus on performance, accessibility, and purposeful motion to build a professional architecture portfolio site.

**Key Takeaway:** The magic is in the details - subtle parallax, well-timed fades, and smooth transitions make the difference between good and great.