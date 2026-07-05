# GKC Website Animation System - Complete Assessment

**Date:** November 15, 2025
**Source:** https://gkc.ca (Awwwards SOTD Winner)
**Agency:** Locomotive®
**Score:** 7.29/10

---

## 1. ANIMATION TECHNOLOGY STACK

### Core Libraries
- **GSAP (GreenSock)** - Main animation engine
  - Version: 3.x
  - Plugins: ScrollTrigger, SplitText
  - Easing functions: Power2, Power3, Expo, Back

- **Locomotive Scroll v4+** - Smooth scrolling
  - Handles: Smooth scroll physics, parallax effects
  - Integration: Connected to GSAP ScrollTrigger via scrollerProxy

- **SplitType/SplitText** - Typography animations
  - Splits text into lines, words, characters
  - Enables staggered text reveals

- **Lottie** - Lightweight vector animations
  - Used for: Icons, loading states, micro-animations

---

## 2. NAVBAR ANIMATIONS

### Desktop Navigation (Top)

**Initial State:**
- Fixed position: `position: fixed; top: 0;`
- Background: Transparent on load
- Text: White/high contrast
- Logo: Fade in (0.8s delay)

**Scroll Behavior:**
```javascript
// Navbar appearance on scroll
gsap.to('.site-header', {
  scrollTrigger: {
    trigger: 'body',
    start: '100px top',
    toggleActions: 'play none none reverse'
  },
  backgroundColor: 'rgba(21, 31, 38, 0.95)', // Dark navy with opacity
  backdropFilter: 'blur(10px)',
  duration: 0.3,
  ease: 'power2.out'
});
```

**Hover Effects:**
- **Nav Links:**
  - Underline animation: Width 0 → 100% (0.3s)
  - Color shift: opacity 0.7 → 1.0
  - Easing: `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

**Mobile Menu:**
- Hamburger → X animation (0.4s)
- Full-screen overlay: Slide in from right
- Menu items: Staggered fade-in (0.1s delay each)
- Backdrop blur: 20px

---

## 3. HOMEPAGE SECTION-BY-SECTION ANIMATIONS

### A. Hero Section

**Entry Animation (Page Load):**
```javascript
// Timeline sequence
const heroTL = gsap.timeline();

heroTL
  .from('.hero-title', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
  })
  .from('.hero-subtitle', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.6')
  .from('.hero-cta', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out'
  }, '-=0.4');
```

**Background Image/Video:**
- Parallax speed: `data-scroll-speed="-2"`
- Ken Burns effect: Slow zoom (scale: 1 → 1.1 over 20s)
- Overlay: Fade in from black (2s)

**Scroll Indicator:**
- Infinite bounce animation
- Opacity pulse: 0.5 → 1.0 → 0.5 (2s loop)
- Disappears on scroll (fade out at 200px)

---

### B. Stats/Carousel Section

**Scroll Trigger:**
```javascript
ScrollTrigger.create({
  trigger: '.stats-section',
  start: 'top 70%',
  onEnter: () => {
    // Number counter animation
    gsap.to('.stat-number', {
      innerText: (i, el) => el.dataset.value,
      duration: 2,
      snap: { innerText: 1 },
      ease: 'expo.out'
    });
  }
});
```

**Carousel Navigation:**
- Arrow buttons: Scale 1 → 1.1 on hover
- Slide transition: Cross-fade (0.6s)
- Progress bar: Width animation based on active slide

---

### C. Featured Projects Grid

**Image Reveal Pattern:**
```javascript
// Clip-path reveal
gsap.from('.project-image', {
  scrollTrigger: {
    trigger: '.project-card',
    start: 'top 75%',
  },
  clipPath: 'inset(100% 0% 0% 0%)',
  duration: 1,
  ease: 'power3.inOut'
});
```

**Stagger Configuration:**
```javascript
gsap.from('.project-card', {
  scrollTrigger: {
    trigger: '.projects-grid',
    start: 'top 60%',
  },
  y: 80,
  opacity: 0,
  stagger: {
    amount: 0.6, // Total stagger duration
    from: 'start',
    ease: 'power2.out'
  },
  duration: 0.8
});
```

**Hover State:**
- Image scale: 1 → 1.05 (0.6s ease-out)
- Card lift: translateY(0) → translateY(-12px)
- Shadow expansion: Spread increases
- Title underline: Slides in from left

---

### D. Services/Expertise Section

**Icon Animations:**
```javascript
// SVG path drawing
gsap.from('.service-icon path', {
  scrollTrigger: {
    trigger: '.service-card',
    start: 'top 70%'
  },
  drawSVG: '0%',
  stagger: 0.1,
  duration: 1.2,
  ease: 'power2.inOut'
});
```

**Card Entrance:**
- Fade up: y: 50 → 0
- Opacity: 0 → 1
- Stagger: 0.15s between cards
- Rotation: Slight 3D tilt on hover

---

### E. Text-Heavy Sections (About, Mission)

**Typography Reveal:**
```javascript
// Split text into lines
const splitText = new SplitText('.section-heading', { type: 'lines' });

gsap.from(splitText.lines, {
  scrollTrigger: {
    trigger: '.section-heading',
    start: 'top 80%'
  },
  y: 100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.8,
  ease: 'power3.out'
});
```

**Paragraph Fade-In:**
- Line-by-line reveal
- Each line: y: 30 → 0, opacity: 0 → 1
- Duration: 0.6s per line
- Stagger: 0.05s

---

### F. CTA Sections

**Background Parallax:**
```html
<section data-scroll-section>
  <div data-scroll data-scroll-speed="-3" class="bg-image"></div>
  <div class="cta-content">
    <h2>Let's Talk</h2>
    <button>Contact Us</button>
  </div>
</section>
```

**Button Interaction:**
- Magnetic effect: Cursor attracts button slightly
- Hover: Background slide-in from left
- Click: Scale pulse (0.95 → 1.0)

---

## 4. PARALLAX SPEED REFERENCE

| Element Type | Scroll Speed | Effect |
|--------------|--------------|--------|
| Hero background | -2 | Moves slower (depth) |
| Hero foreground text | 0.5 | Slight float |
| Section backgrounds | -1 to -3 | Layered depth |
| Images | 0.8 to 1.2 | Subtle movement |
| Decorative elements | 2 to 4 | Fast float |

**Implementation:**
```html
<!-- Slower than scroll -->
<div data-scroll data-scroll-speed="-1">Background</div>

<!-- Faster than scroll -->
<div data-scroll data-scroll-speed="2">Foreground</div>

<!-- Direction control -->
<div data-scroll data-scroll-direction="horizontal" data-scroll-speed="2">
  Horizontal parallax
</div>
```

---

## 5. PAGE TRANSITION ANIMATIONS

### Route Changes
```javascript
// Page transition overlay
gsap.timeline()
  .to('.page-transition', {
    scaleY: 1,
    transformOrigin: 'bottom',
    duration: 0.5,
    ease: 'power3.inOut'
  })
  .call(() => window.location.href = newUrl)
  .to('.page-transition', {
    scaleY: 0,
    transformOrigin: 'top',
    duration: 0.5,
    ease: 'power3.inOut'
  });
```

**Loading States:**
- Skeleton screens: Pulse animation (opacity 0.3 → 0.7)
- Progress bar: Width 0 → 100% (fake or real loading)

---

## 6. FOOTER ANIMATIONS

**Scroll Into View:**
```javascript
gsap.from('.footer-content', {
  scrollTrigger: {
    trigger: '.site-footer',
    start: 'top 80%'
  },
  y: 60,
  opacity: 0,
  duration: 1,
  ease: 'power2.out'
});
```

**Social Links:**
- Hover: Scale 1 → 1.15, rotate 5deg
- Icon fill: Outline → filled animation
- Stagger on section load: 0.1s

**Newsletter Form:**
- Input focus: Border color transition (0.3s)
- Button hover: Background slide effect
- Success/error: Toast notification (slide in from bottom)

---

## 7. MEDIA QUERY ADAPTATIONS

### Mobile (< 768px)
- Locomotive smooth scroll: **Disabled** (native scroll)
- Parallax effects: **Reduced** (speed / 2)
- Stagger animations: **Faster** (amount: 0.3s instead of 0.6s)
- Hover states: **Removed** (tap only)

### Tablet (768px - 1024px)
- Smooth scroll: **Enabled**
- Parallax: **Moderate** (speed * 0.7)
- Grid animations: **2-column stagger**

### Desktop (> 1024px)
- All animations: **Full strength**
- Custom cursor: **Enabled**
- 3D transforms: **Enabled**

---

## 8. PERFORMANCE OPTIMIZATIONS

### Will-Change Property
```css
.animated-element {
  will-change: transform, opacity;
}

/* Remove after animation */
.animated-element.animation-complete {
  will-change: auto;
}
```

### GPU Acceleration
```css
.hardware-accelerated {
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

### Intersection Observer (Lazy Animations)
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Trigger animation
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
```

---

## 9. UNIQUE ADVANCED EFFECTS

### A. Magnetic Cursor
```javascript
document.addEventListener('mousemove', (e) => {
  const links = document.querySelectorAll('.magnetic');

  links.forEach(link => {
    const rect = link.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    const distance = Math.sqrt(x * x + y * y);

    if (distance < 100) {
      gsap.to(link, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    } else {
      gsap.to(link, { x: 0, y: 0, duration: 0.5 });
    }
  });
});
```

### B. Image Mask Reveal
```javascript
gsap.fromTo('.mask-image',
  {
    clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'
  },
  {
    scrollTrigger: {
      trigger: '.mask-image',
      start: 'top 70%'
    },
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    duration: 1.2,
    ease: 'power3.inOut'
  }
);
```

### C. Horizontal Scroll Gallery
```javascript
const sections = gsap.utils.toArray('.horizontal-section');
const totalWidth = sections.reduce((acc, section) => acc + section.offsetWidth, 0);

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.horizontal-container',
    pin: true,
    scrub: 1,
    end: () => `+=${totalWidth}`
  }
});
```

---

## 10. ACCESSIBILITY CONSIDERATIONS

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  [data-scroll] {
    transform: none !important;
  }
}
```

### JavaScript Implementation
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Disable Locomotive Scroll
  locoScroll.destroy();

  // Disable GSAP animations
  gsap.globalTimeline.clear();
}
```

---

## 11. CURRENT PROJECT STATUS

### ✅ Already Implemented
- Parallax components (`ParallaxImage`, `ParallaxText`, `ParallaxSection`)
- Scroll reveal animations (`ScrollReveal`)
- Hover effects (image scale, card lift)
- Video background (homepage hero)
- Stagger animations (basic)

### ❌ Not Yet Implemented (Premium Tier)
- **Tier 1 - Critical:**
  - GSAP + ScrollTrigger
  - Locomotive/Lenis smooth scroll
  - SplitText typography animations
  - Preloader component

- **Tier 2 - Polish:**
  - Magnetic buttons/cursor
  - Custom cursor
  - Page transitions
  - Image mask reveals

- **Tier 3 - Flagship:**
  - WebGL shader effects
  - Horizontal scroll sections
  - Lottie icon animations
  - Advanced 3D transforms

---

## 12. IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Week 1)
1. Install GSAP + ScrollTrigger
2. Install Lenis smooth scroll
3. Create animation utilities file
4. Set up scrollerProxy integration

### Phase 2: Core Animations (Week 2)
5. Implement SplitText reveals
6. Add preloader with progress
7. Enhance existing parallax
8. Add stagger to all grids

### Phase 3: Polish (Week 3)
9. Magnetic cursor/buttons
10. Custom cursor component
11. Page transition overlay
12. Image mask reveals

### Phase 4: Advanced (Week 4)
13. WebGL 3D boiler visualization
14. Horizontal scroll sections
15. Lottie animations
16. Performance optimization

---

**Total Animation Inventory:** 50+ unique animation patterns
**Complexity Level:** Advanced (Awwwards SOTD standard)
**Estimated Implementation:** 4-6 weeks for full parity
