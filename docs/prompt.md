# Prompt Consultants - Premium Website Redesign Plan

## 📊 Current Website Analysis

### Existing Content Structure
**Business:** Boiler Feed Pump Maintenance & Industrial Equipment Services  
**Location:** Pune, Maharashtra, India  
**Established:** 2014  
**Director:** Mr. Yogesh Prabhakar Deshpande

### Current Pages & Content
1. **Homepage** - Basic intro, services overview
2. **About Us** - Company background, team
3. **Services** - Maintenance & consultancy offerings
4. **Maintenance Activity** - Breakdown & preventive maintenance
5. **Special Consultancy Services** - Technical consulting
6. **Condition Monitoring** - Analysis services
7. **Spares** - Product catalog (KSB, Sulzer, Kirloskar)
8. **Our Clients** - Major clients list
9. **Media/Gallery/Video** - Visual content
10. **Events** - Company activities
11. **CSR** - Corporate social responsibility
12. **Career** - Job opportunities
13. **Contact** - Contact information

### Existing Services
- Emergency Breakdown Maintenance (BFP, CEP, ID/FD Fans, Blowers)
- Preventive/Periodic Maintenance
- Annual Maintenance Contracts
- Performance Monitoring & Evaluation
- Spare Parts Management
- Refurbishment of Worn Out Parts
- Reverse Engineering
- Energy Audit/Conservation
- Vibration/Piping Stress Analysis
- Condition Monitoring
- Data Generation & Submission
- Root Cause Analysis
- Solution Providing

### Major Clients (Current)
- Ultra Tech Cement
- JSW Steels
- Avadh Sugars
- Jamkhandi Sugar Limited
- Olam Agro Limited
- NSL Sugar Limited
- Sterling & Wilson Pvt Ltd
- Lokmangal Sugars Group
- ASR Multi Metals Pvt. Ltd
- Philips Carbon Black Limited
- Swamina International Pvt. Ltd
- Sojitz Kelanitissa P. Ltd, Colombo
- National Cement Company, Yemen
- Vinati Organics Limited
- Walchandnagar Industries Limited

### Team Members
- C. Meganathan - Assistant Manager Sales & Service
- Rahul Rathod - Assistant Manager Sales & Service
- Sudip Khalipe - Sr. Sales & Service Executive

### Current Issues
❌ Outdated design aesthetic  
❌ No scroll animations  
❌ Basic typography  
❌ Poor mobile responsiveness  
❌ Inconsistent spacing  
❌ Low-quality imagery  
❌ No interactive elements  
❌ Cluttered layout  
❌ Poor brand presence  
❌ No storytelling  

---

## 🎨 NEW DESIGN STRATEGY (GKC-Inspired)

### Design Philosophy
**"Precision Engineering Meets Digital Excellence"**

Transform from basic industrial website to premium, engineering-focused digital experience that communicates:
- Technical expertise
- Reliability and trust
- Modern innovation
- Industrial sophistication
- Engineering precision

---

## 🎯 REDESIGNED SITE STRUCTURE

```
Homepage (/)
├── Hero Section - "Engineering Reliability Since 2014"
├── Stats Counter - Animated numbers
├── Services Overview - Interactive cards
├── 3D Boiler Interactive Section ⭐ NEW
├── Featured Projects/Case Studies
├── Why Choose Us
├── Client Logos - Animated marquee
└── CTA Section

About (/about)
├── Company Story - Timeline animation
├── Mission & Vision
├── Leadership - Mr. Yogesh Prabhakar Deshpande
├── Team Grid - Interactive cards
├── Values & Commitments
└── Certifications/Credentials

Services (/services)
├── Services Overview
├── Emergency Services
│   ├── Breakdown Maintenance
│   ├── 24/7 Support
│   └── Rapid Response
├── Preventive Maintenance
│   ├── Scheduled Inspections
│   ├── AMC Plans
│   └── Performance Monitoring
├── Technical Consulting
│   ├── Energy Audits
│   ├── Root Cause Analysis
│   ├── Condition Monitoring
│   └── Vibration Analysis
└── Spare Parts & Refurbishment

3D Boiler Explorer (/boiler-explorer) ⭐ NEW FEATURE
├── Interactive 3D Model
├── 13 Stage Visualization
├── Exploded View Animation
├── Component Information
├── Technical Specifications
└── Maintenance Points

Equipment & Spares (/equipment)
├── Boiler Feed Pumps
│   ├── KSB Limited Range
│   ├── Sulzer Limited Range
│   └── Kirloskar Ebara Range
├── ARC Valve Spares
├── Condensate Extraction Pumps
└── ID/FD Fans & Blowers

Case Studies (/case-studies)
├── Featured Projects Grid
├── Industry-wise filtering
├── Client testimonials
└── Project details with metrics

Industries (/industries)
├── Sugar Industry
├── Steel & Metals
├── Cement
├── Power Generation
└── Food Processing

Media (/media)
├── Photo Gallery - Masonry grid
├── Video Gallery
├── Events Timeline
└── Press & News

CSR (/csr)
├── Community Initiatives
├── Sustainability Efforts
└── Impact Stories

Careers (/careers)
├── Why Join Us
├── Current Openings
├── Application Form
└── Team Culture

Contact (/contact)
├── Interactive Map
├── Office Locations
├── Contact Form
└── Quick Response Section
```

---

## 🎨 DESIGN SYSTEM

### Color Palette

#### Primary Colors
```css
:root {
  /* Industrial Blue - Authority & Trust */
  --color-primary: #003A70;
  --color-primary-light: #0052A3;
  --color-primary-dark: #002147;
  
  /* Engineering Orange - Energy & Innovation */
  --color-accent: #FF6B35;
  --color-accent-light: #FF8C5F;
  --color-accent-dark: #E85525;
  
  /* Neutral Grays */
  --color-dark: #1A1A1A;
  --color-gray-900: #2D2D2D;
  --color-gray-700: #4A4A4A;
  --color-gray-500: #737373;
  --color-gray-300: #BDBDBD;
  --color-gray-100: #F5F5F5;
  --color-white: #FFFFFF;
  
  /* Technical Green - Success/Active */
  --color-success: #00C853;
  
  /* Alert Red */
  --color-alert: #D32F2F;
}
```

#### Color Usage
- **Primary Blue:** Headers, CTAs, navigation, key sections
- **Accent Orange:** Hover states, highlights, progress indicators
- **Dark/Grays:** Body text, backgrounds, subtle elements
- **Success Green:** Status indicators, achievements
- **Alert Red:** Emergency services, urgent notices

### Typography System

```css
/* Font Families */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
  /* Headings - Space Grotesk (Technical, Modern) */
  --font-heading: 'Space Grotesk', sans-serif;
  
  /* Body - Inter (Clean, Readable) */
  --font-body: 'Inter', sans-serif;
  
  /* Font Sizes - Fluid Typography */
  --fs-display: clamp(3.5rem, 7vw, 7rem);      /* Hero headlines */
  --fs-h1: clamp(2.5rem, 5vw, 4.5rem);         /* Main headers */
  --fs-h2: clamp(2rem, 4vw, 3.5rem);           /* Section headers */
  --fs-h3: clamp(1.5rem, 3vw, 2.5rem);         /* Subsection headers */
  --fs-h4: clamp(1.25rem, 2.5vw, 2rem);        /* Card headers */
  --fs-h5: clamp(1.125rem, 2vw, 1.5rem);       /* Small headers */
  --fs-body-lg: clamp(1.125rem, 1.5vw, 1.25rem); /* Lead text */
  --fs-body: clamp(1rem, 1.2vw, 1.125rem);     /* Body text */
  --fs-body-sm: clamp(0.875rem, 1vw, 1rem);    /* Small text */
  --fs-caption: clamp(0.75rem, 0.9vw, 0.875rem); /* Captions */
  
  /* Line Heights */
  --lh-tight: 1.1;
  --lh-heading: 1.2;
  --lh-normal: 1.5;
  --lh-relaxed: 1.8;
  
  /* Font Weights */
  --fw-light: 300;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
  --fw-extrabold: 800;
  
  /* Letter Spacing */
  --ls-tight: -0.02em;
  --ls-normal: 0;
  --ls-wide: 0.05em;
  --ls-wider: 0.1em;
}

/* Typography Classes */
.heading-display {
  font-family: var(--font-heading);
  font-size: var(--fs-display);
  font-weight: var(--fw-bold);
  line-height: var(--lh-tight);
  letter-spacing: var(--ls-tight);
}

.heading-1 {
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
  font-weight: var(--fw-bold);
  line-height: var(--lh-heading);
  letter-spacing: var(--ls-tight);
}

.body-text {
  font-family: var(--font-body);
  font-size: var(--fs-body);
  font-weight: var(--fw-regular);
  line-height: var(--lh-relaxed);
  color: var(--color-gray-700);
}

.technical-label {
  font-family: var(--font-body);
  font-size: var(--fs-caption);
  font-weight: var(--fw-semibold);
  text-transform: uppercase;
  letter-spacing: var(--ls-wider);
  color: var(--color-gray-500);
}
```

### Spacing System

```css
:root {
  /* Spacing Scale - Based on 8px grid */
  --space-xs: 0.5rem;    /* 8px */
  --space-sm: 1rem;      /* 16px */
  --space-md: 1.5rem;    /* 24px */
  --space-lg: 2rem;      /* 32px */
  --space-xl: 3rem;      /* 48px */
  --space-2xl: 4rem;     /* 64px */
  --space-3xl: 6rem;     /* 96px */
  --space-4xl: 8rem;     /* 128px */
  --space-5xl: 12rem;    /* 192px */
  
  /* Section Spacing */
  --section-padding: clamp(4rem, 8vw, 8rem);
  --container-padding: clamp(1.5rem, 5vw, 5rem);
}
```

---

## 📱 RESPONSIVE BREAKPOINTS

```css
:root {
  --breakpoint-sm: 640px;   /* Mobile landscape */
  --breakpoint-md: 768px;   /* Tablet */
  --breakpoint-lg: 1024px;  /* Desktop */
  --breakpoint-xl: 1280px;  /* Large desktop */
  --breakpoint-2xl: 1536px; /* Extra large */
}
```

---

## 🏠 HOMEPAGE REDESIGN - DETAILED

### 1. Hero Section
**Layout:** Full viewport height with split design

```html
<section class="hero" data-scroll-section>
  <div class="hero__background">
    <!-- Video/Image of industrial equipment -->
    <video autoplay muted loop playsinline>
      <source src="industrial-background.mp4" type="video/mp4">
    </video>
    <div class="hero__overlay"></div>
  </div>
  
  <div class="container hero__content">
    <div class="hero__text" data-scroll data-scroll-speed="1">
      <span class="hero__label technical-label">
        Engineering Reliability Since 2014
      </span>
      <h1 class="hero__title heading-display">
        Powering Industrial
        <span class="text-gradient">Excellence</span>
      </h1>
      <p class="hero__description">
        Leading provider of boiler feed pump solutions, 
        maintenance services, and technical consultancy 
        for India's largest industrial operations.
      </p>
      <div class="hero__cta-group">
        <a href="/services" class="btn btn-primary">
          Explore Services
          <svg class="btn-icon"><!-- Arrow icon --></svg>
        </a>
        <a href="/contact" class="btn btn-outline">
          Emergency Support
        </a>
      </div>
    </div>
    
    <div class="hero__stats" data-scroll data-scroll-speed="0.8">
      <div class="stat-card">
        <span class="stat-card__number" data-count-up="24">0</span>
        <span class="stat-card__unit">/7</span>
        <p class="stat-card__label">Support Available</p>
      </div>
      <div class="stat-card">
        <span class="stat-card__number" data-count-up="15">0</span>
        <span class="stat-card__unit">+</span>
        <p class="stat-card__label">Major Clients</p>
      </div>
      <div class="stat-card">
        <span class="stat-card__number" data-count-up="10">0</span>
        <span class="stat-card__unit">+</span>
        <p class="stat-card__label">Years Experience</p>
      </div>
    </div>
  </div>
  
  <div class="hero__scroll-indicator">
    <span>Scroll to explore</span>
    <div class="scroll-line"></div>
  </div>
</section>
```

**Animations:**
```javascript
// Hero text reveal
gsap.from('.hero__text > *', {
  y: 100,
  opacity: 0,
  stagger: 0.2,
  duration: 1.2,
  ease: 'power3.out',
  delay: 0.5
});

// Counting animation
document.querySelectorAll('[data-count-up]').forEach(el => {
  const target = parseInt(el.dataset.countUp);
  gsap.to(el, {
    textContent: target,
    duration: 2,
    ease: 'power2.out',
    snap: { textContent: 1 },
    scrollTrigger: {
      trigger: el,
      scroller: '[data-scroll-container]',
      start: 'top 80%'
    }
  });
});
```

---

### 2. Services Overview Section

```html
<section class="services-overview" data-scroll-section>
  <div class="container">
    <div class="section-header">
      <span class="technical-label" data-scroll data-scroll-speed="0.5">
        What We Do
      </span>
      <h2 class="heading-1" data-scroll data-scroll-speed="0.7">
        Comprehensive Industrial
        <br>Solutions & Support
      </h2>
    </div>
    
    <div class="services-grid">
      <article class="service-card" data-scroll data-scroll-speed="0.8">
        <div class="service-card__icon">
          <svg><!-- Emergency icon --></svg>
        </div>
        <div class="service-card__number">01</div>
        <h3 class="service-card__title">Emergency Services</h3>
        <p class="service-card__description">
          24/7 breakdown maintenance for critical industrial equipment.
          Rapid response team ready to minimize downtime.
        </p>
        <ul class="service-card__features">
          <li>Boiler Feed Pumps</li>
          <li>CEP Pumps</li>
          <li>ID/FD Fans & Blowers</li>
        </ul>
        <a href="/services/emergency" class="service-card__link">
          Learn More →
        </a>
      </article>
      
      <article class="service-card" data-scroll data-scroll-speed="0.9">
        <div class="service-card__icon">
          <svg><!-- Maintenance icon --></svg>
        </div>
        <div class="service-card__number">02</div>
        <h3 class="service-card__title">Preventive Maintenance</h3>
        <p class="service-card__description">
          Scheduled maintenance programs and AMC plans to ensure 
          continuous operation and prevent costly breakdowns.
        </p>
        <ul class="service-card__features">
          <li>Annual Contracts</li>
          <li>Performance Monitoring</li>
          <li>Periodic Inspections</li>
        </ul>
        <a href="/services/preventive" class="service-card__link">
          Learn More →
        </a>
      </article>
      
      <article class="service-card" data-scroll data-scroll-speed="1">
        <div class="service-card__icon">
          <svg><!-- Consulting icon --></svg>
        </div>
        <div class="service-card__number">03</div>
        <h3 class="service-card__title">Technical Consulting</h3>
        <p class="service-card__description">
          Expert analysis and optimization services including energy 
          audits, vibration analysis, and root cause investigation.
        </p>
        <ul class="service-card__features">
          <li>Energy Audits</li>
          <li>Condition Monitoring</li>
          <li>Root Cause Analysis</li>
        </ul>
        <a href="/services/consulting" class="service-card__link">
          Learn More →
        </a>
      </article>
      
      <article class="service-card" data-scroll data-scroll-speed="1.1">
        <div class="service-card__icon">
          <svg><!-- Parts icon --></svg>
        </div>
        <div class="service-card__number">04</div>
        <h3 class="service-card__title">Spare Parts & Refurbishment</h3>
        <p class="service-card__description">
          Comprehensive inventory of OEM and aftermarket parts. 
          Expert refurbishment of worn components.
        </p>
        <ul class="service-card__features">
          <li>KSB, Sulzer, Kirloskar</li>
          <li>ARC Valve Components</li>
          <li>Reverse Engineering</li>
        </ul>
        <a href="/equipment" class="service-card__link">
          Learn More →
        </a>
      </article>
    </div>
  </div>
</section>
```

**Hover Animation:**
```css
.service-card {
  position: relative;
  padding: var(--space-2xl);
  background: var(--color-white);
  border: 1px solid var(--color-gray-300);
  border-radius: 8px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: var(--color-primary);
}

.service-card:hover::before {
  transform: scaleX(1);
}

.service-card__icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gray-100);
  border-radius: 50%;
  margin-bottom: var(--space-lg);
  transition: all 0.4s ease;
}

.service-card:hover .service-card__icon {
  background: var(--color-primary);
  transform: scale(1.1) rotate(5deg);
}

.service-card:hover .service-card__icon svg {
  fill: var(--color-white);
}
```

---

### 3. ⭐ 3D BOILER INTERACTIVE SECTION (NEW FEATURE)

This is the star feature - an interactive 3D boiler with 13-stage visualization and exploded view.

```html
<section class="boiler-3d-section" data-scroll-section>
  <div class="container">
    <div class="section-header text-center">
      <span class="technical-label">Interactive Experience</span>
      <h2 class="heading-1">
        Explore Our 13-Stage
        <br>Boiler System in 3D
      </h2>
      <p class="section-description">
        Click and drag to rotate. Use the controls to explode 
        the view and explore each component in detail.
      </p>
    </div>
    
    <div class="boiler-3d-container">
      <!-- 3D Canvas -->
      <div id="boiler-canvas" class="boiler-canvas"></div>
      
      <!-- Controls Panel -->
      <div class="boiler-controls">
        <div class="control-group">
          <label>Explode View</label>
          <input 
            type="range" 
            id="explode-slider" 
            min="0" 
            max="100" 
            value="0"
            class="slider">
        </div>
        
        <div class="control-group">
          <label>Animation Speed</label>
          <input 
            type="range" 
            id="speed-slider" 
            min="0" 
            max="100" 
            value="50"
            class="slider">
        </div>
        
        <div class="control-buttons">
          <button class="btn-control" id="reset-view">
            Reset View
          </button>
          <button class="btn-control" id="auto-rotate">
            Auto Rotate
          </button>
          <button class="btn-control" id="toggle-labels">
            Show Labels
          </button>
        </div>
      </div>
      
      <!-- Stage Information Panel -->
      <div class="stage-info-panel" id="stage-info">
        <h3 class="stage-info__title">Select a component</h3>
        <p class="stage-info__description">
          Click on any part of the boiler to learn more about 
          its function and maintenance requirements.
        </p>
        <div class="stage-info__specs" id="specs-container">
          <!-- Dynamically populated -->
        </div>
      </div>
      
      <!-- Stage Navigation -->
      <div class="stage-navigation">
        <h4>13 Boiler Stages</h4>
        <div class="stage-list">
          <button class="stage-btn active" data-stage="1">
            <span class="stage-number">01</span>
            <span class="stage-name">Feed Water Inlet</span>
          </button>
          <button class="stage-btn" data-stage="2">
            <span class="stage-number">02</span>
            <span class="stage-name">Pre-heater</span>
          </button>
          <button class="stage-btn" data-stage="3">
            <span class="stage-number">03</span>
            <span class="stage-name">Economizer</span>
          </button>
          <button class="stage-btn" data-stage="4">
            <span class="stage-number">04</span>
            <span class="stage-name">Drum Level</span>
          </button>
          <button class="stage-btn" data-stage="5">
            <span class="stage-number">05</span>
            <span class="stage-name">Riser Tubes</span>
          </button>
          <button class="stage-btn" data-stage="6">
            <span class="stage-number">06</span>
            <span class="stage-name">Steam Drum</span>
          </button>
          <button class="stage-btn" data-stage="7">
            <span class="stage-number">07</span>
            <span class="stage-name">Superheater</span>
          </button>
          <button class="stage-btn" data-stage="8">
            <span class="stage-number">08</span>
            <span class="stage-name">Reheater</span>
          </button>
          <button class="stage-btn" data-stage="9">
            <span class="stage-number">09</span>
            <span class="stage-name">Air Preheater</span>
          </button>
          <button class="stage-btn" data-stage="10">
            <span class="stage-number">10</span>
            <span class="stage-name">Furnace</span>
          </button>
          <button class="stage-btn" data-stage="11">
            <span class="stage-number">11</span>
            <span class="stage-name">Combustion Chamber</span>
          </button>
          <button class="stage-btn" data-stage="12">
            <span class="stage-number">12</span>
            <span class="stage-name">Flue Gas Outlet</span>
          </button>
          <button class="stage-btn" data-stage="13">
            <span class="stage-number">13</span>
            <span class="stage-name">Steam Outlet</span>
          </button>
        </div>
      </div>
    </div>
    
    <div class="boiler-cta">
      <p>Need help with your boiler system?</p>
      <a href="/contact" class="btn btn-primary">
        Contact Our Experts
      </a>
    </div>
  </div>
</section>
```

**Three.js 3D Implementation:**
```javascript
// 3D Boiler Visualization with Three.js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

class Boiler3DViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = new THREE.Scene();
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.boilerModel = null;
    this.stages = [];
    this.explodeAmount = 0;
    this.autoRotate = false;
    this.labels = [];
    
    this.init();
    this.loadModel();
    this.setupControls();
    this.animate();
  }
  
  init() {
    // Camera setup
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    
    this.camera = new THREE.PerspectiveCamera(
      45,
      width / height,
      0.1,
      1000
    );
    this.camera.position.set(5, 5, 10);
    
    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 10);
    directionalLight.castShadow = true;
    this.scene.add(directionalLight);
    
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-10, 0, -10);
    this.scene.add(fillLight);
    
    // Grid helper (optional, for development)
    // const gridHelper = new THREE.GridHelper(20, 20);
    // this.scene.add(gridHelper);
    
    // Background
    this.scene.background = new THREE.Color(0xf5f5f5);
    
    // Fog for depth
    this.scene.fog = new THREE.Fog(0xf5f5f5, 20, 50);
  }
  
  loadModel() {
    const loader = new GLTFLoader();
    
    // Load the boiler 3D model
    loader.load(
      '/models/boiler-13-stage.glb',
      (gltf) => {
        this.boilerModel = gltf.scene;
        
        // Scale and position
        this.boilerModel.scale.set(1, 1, 1);
        this.boilerModel.position.set(0, 0, 0);
        
        // Store references to each stage
        this.stages = [];
        this.boilerModel.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Store original position for explode animation
            child.userData.originalPosition = child.position.clone();
            
            // Identify stages by naming convention
            if (child.name.includes('stage')) {
              const stageNum = parseInt(child.name.match(/\d+/)[0]);
              this.stages[stageNum] = child;
              
              // Add interaction
              child.userData.clickable = true;
              child.userData.stageNumber = stageNum;
            }
            
            // Enhanced materials
            if (child.material) {
              child.material.metalness = 0.7;
              child.material.roughness = 0.3;
            }
          }
        });
        
        this.scene.add(this.boilerModel);
        
        // Create labels for each stage
        this.createLabels();
      },
      (progress) => {
        console.log('Loading:', (progress.loaded / progress.total * 100) + '%');
      },
      (error) => {
        console.error('Error loading model:', error);
        this.createFallbackModel(); // Create basic geometry if model fails
      }
    );
  }
  
  createFallbackModel() {
    // Create a simplified boiler representation if 3D model fails to load
    const boilerGroup = new THREE.Group();
    
    // Main cylinder body
    const bodyGeometry = new THREE.CylinderGeometry(1, 1, 8, 32);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x4A4A4A,
      metalness: 0.8,
      roughness: 0.2
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    boilerGroup.add(body);
    
    // Create 13 stages as rings around the cylinder
    for (let i = 0; i < 13; i++) {
      const ringGeometry = new THREE.TorusGeometry(1.2, 0.1, 16, 32);
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xFF6B35,
        metalness: 0.7,
        roughness: 0.3
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.y = -3.5 + (i * 0.6);
      ring.name = `stage-${i + 1}`;
      ring.userData.originalPosition = ring.position.clone();
      ring.userData.clickable = true;
      ring.userData.stageNumber = i + 1;
      ring.castShadow = true;
      
      boilerGroup.add(ring);
      this.stages[i + 1] = ring;
    }
    
    this.boilerModel = boilerGroup;
    this.scene.add(boilerGroup);
    this.createLabels();
  }
  
  createLabels() {
    // Create HTML labels for each stage (CSS2DRenderer alternative)
    this.stages.forEach((stage, index) => {
      if (stage) {
        // Labels will be created in CSS as overlays
        const labelDiv = document.createElement('div');
        labelDiv.className = 'stage-label';
        labelDiv.textContent = `Stage ${index}`;
        labelDiv.dataset.stage = index;
        labelDiv.style.display = 'none';
        this.container.appendChild(labelDiv);
        this.labels.push(labelDiv);
      }
    });
  }
  
  setupControls() {
    // Orbit controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 5;
    this.controls.maxDistance = 20;
    this.controls.maxPolarAngle = Math.PI / 2;
    
    // Explode slider
    const explodeSlider = document.getElementById('explode-slider');
    explodeSlider.addEventListener('input', (e) => {
      this.explodeAmount = e.target.value / 100;
      this.updateExplodeView();
    });
    
    // Speed slider
    const speedSlider = document.getElementById('speed-slider');
    speedSlider.addEventListener('input', (e) => {
      const speed = e.target.value / 100;
      this.controls.autoRotateSpeed = speed * 2;
    });
    
    // Reset view button
    document.getElementById('reset-view').addEventListener('click', () => {
      this.resetView();
    });
    
    // Auto rotate button
    document.getElementById('auto-rotate').addEventListener('click', (e) => {
      this.autoRotate = !this.autoRotate;
      this.controls.autoRotate = this.autoRotate;
      e.target.textContent = this.autoRotate ? 'Stop Rotation' : 'Auto Rotate';
      e.target.classList.toggle('active');
    });
    
    // Toggle labels button
    document.getElementById('toggle-labels').addEventListener('click', (e) => {
      const show = e.target.dataset.show !== 'true';
      e.target.dataset.show = show;
      e.target.textContent = show ? 'Hide Labels' : 'Show Labels';
      this.labels.forEach(label => {
        label.style.display = show ? 'block' : 'none';
      });
    });
    
    // Stage navigation buttons
    document.querySelectorAll('.stage-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const stageNum = parseInt(btn.dataset.stage);
        this.focusOnStage(stageNum);
        
        // Update active state
        document.querySelectorAll('.stage-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    
    // Click detection for parts
    this.renderer.domElement.addEventListener('click', (event) => {
      this.onModelClick(event);
    });
    
    // Window resize
    window.addEventListener('resize', () => this.onWindowResize());
  }
  
  updateExplodeView() {
    if (!this.boilerModel) return;
    
    this.stages.forEach((stage, index) => {
      if (stage && stage.userData.originalPosition) {
        // Calculate explosion direction (radially outward and vertical)
        const direction = new THREE.Vector3();
        stage.getWorldPosition(direction);
        direction.normalize();
        
        // Add vertical component
        direction.y += (index - 6.5) * 0.1; // Center around middle stage
        
        // Interpolate position
        const explodeDistance = this.explodeAmount * 3;
        const targetPosition = stage.userData.originalPosition.clone()
          .add(direction.multiplyScalar(explodeDistance));
        
        stage.position.lerp(targetPosition, 0.1);
      }
    });
  }
  
  focusOnStage(stageNumber) {
    const stage = this.stages[stageNumber];
    if (!stage) return;
    
    // Animate camera to focus on stage
    const targetPosition = new THREE.Vector3();
    stage.getWorldPosition(targetPosition);
    
    gsap.to(this.controls.target, {
      x: targetPosition.x,
      y: targetPosition.y,
      z: targetPosition.z,
      duration: 1,
      ease: 'power2.inOut'
    });
    
    // Update info panel
    this.showStageInfo(stageNumber);
  }
  
  showStageInfo(stageNumber) {
    const stageData = this.getStageData(stageNumber);
    
    document.getElementById('stage-info').querySelector('.stage-info__title').textContent 
      = stageData.name;
    document.getElementById('stage-info').querySelector('.stage-info__description').textContent 
      = stageData.description;
    
    // Update specs
    const specsContainer = document.getElementById('specs-container');
    specsContainer.innerHTML = `
      <div class="spec-item">
        <span class="spec-label">Function:</span>
        <span class="spec-value">${stageData.function}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Temperature Range:</span>
        <span class="spec-value">${stageData.tempRange}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Pressure Range:</span>
        <span class="spec-value">${stageData.pressureRange}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Common Issues:</span>
        <span class="spec-value">${stageData.commonIssues}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Maintenance Interval:</span>
        <span class="spec-value">${stageData.maintenance}</span>
      </div>
    `;
  }
  
  getStageData(stageNumber) {
    const stages = {
      1: {
        name: 'Feed Water Inlet',
        description: 'Entry point for treated feed water into the boiler system.',
        function: 'Regulate and distribute incoming water',
        tempRange: '40-60°C',
        pressureRange: '10-15 bar',
        commonIssues: 'Valve wear, flow irregularities',
        maintenance: 'Every 3 months'
      },
      2: {
        name: 'Pre-heater',
        description: 'Initial heating stage using waste heat from flue gases.',
        function: 'Improve thermal efficiency',
        tempRange: '60-120°C',
        pressureRange: '12-18 bar',
        commonIssues: 'Scale buildup, corrosion',
        maintenance: 'Every 6 months'
      },
      3: {
        name: 'Economizer',
        description: 'Heat recovery system that preheats feedwater using exhaust gases.',
        function: 'Maximize fuel efficiency',
        tempRange: '120-180°C',
        pressureRange: '15-25 bar',
        commonIssues: 'Tube fouling, leakage',
        maintenance: 'Annual inspection'
      },
      4: {
        name: 'Drum Level Control',
        description: 'Maintains optimal water level in the steam drum.',
        function: 'Prevent dry-running or overflow',
        tempRange: '180-220°C',
        pressureRange: '20-30 bar',
        commonIssues: 'Sensor malfunction, valve issues',
        maintenance: 'Monthly checks'
      },
      5: {
        name: 'Riser Tubes',
        description: 'Vertical tubes that carry water-steam mixture upward.',
        function: 'Natural circulation',
        tempRange: '200-280°C',
        pressureRange: '25-40 bar',
        commonIssues: 'Circulation problems, deposits',
        maintenance: 'Every 2 years'
      },
      6: {
        name: 'Steam Drum',
        description: 'Separates steam from water and controls steam quality.',
        function: 'Steam-water separation',
        tempRange: '250-320°C',
        pressureRange: '30-50 bar',
        commonIssues: 'Internal damage, corrosion',
        maintenance: 'Annual internal inspection'
      },
      7: {
        name: 'Superheater',
        description: 'Increases steam temperature above saturation point.',
        function: 'Produce dry superheated steam',
        tempRange: '350-550°C',
        pressureRange: '40-60 bar',
        commonIssues: 'Tube overheating, oxidation',
        maintenance: 'Every 18 months'
      },
      8: {
        name: 'Reheater',
        description: 'Reheats steam between turbine stages for efficiency.',
        function: 'Improve turbine efficiency',
        tempRange: '300-450°C',
        pressureRange: '20-40 bar',
        commonIssues: 'Tube degradation, flow issues',
        maintenance: 'Annual inspection'
      },
      9: {
        name: 'Air Preheater',
        description: 'Heats combustion air using exhaust heat.',
        function: 'Improve combustion efficiency',
        tempRange: '150-350°C',
        pressureRange: 'Atmospheric',
        commonIssues: 'Fouling, air leakage',
        maintenance: 'Every 6 months'
      },
      10: {
        name: 'Furnace',
        description: 'Primary combustion chamber where fuel is burned.',
        function: 'Generate heat for steam production',
        tempRange: '800-1400°C',
        pressureRange: 'Slightly negative',
        commonIssues: 'Refractory damage, hot spots',
        maintenance: 'Annual shutdown inspection'
      },
      11: {
        name: 'Combustion Chamber',
        description: 'Controlled environment for complete fuel combustion.',
        function: 'Efficient fuel burning',
        tempRange: '1000-1600°C',
        pressureRange: 'Negative draft',
        commonIssues: 'Flame instability, incomplete combustion',
        maintenance: 'Monthly monitoring'
      },
      12: {
        name: 'Flue Gas Outlet',
        description: 'Exit path for exhaust gases after heat recovery.',
        function: 'Exhaust gas removal',
        tempRange: '120-180°C',
        pressureRange: 'Negative draft',
        commonIssues: 'Draft problems, damper issues',
        maintenance: 'Every 3 months'
      },
      13: {
        name: 'Steam Outlet',
        description: 'Final delivery point for superheated steam to turbines.',
        function: 'Steam distribution',
        tempRange: '450-550°C',
        pressureRange: '50-150 bar',
        commonIssues: 'Valve wear, pressure fluctuations',
        maintenance: 'Quarterly inspection'
      }
    };
    
    return stages[stageNumber] || stages[1];
  }
  
  onModelClick(event) {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    const rect = this.renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, this.camera);
    
    const intersects = raycaster.intersectObjects(this.boilerModel.children, true);
    
    if (intersects.length > 0) {
      const clickedObject = intersects[0].object;
      if (clickedObject.userData.clickable) {
        const stageNum = clickedObject.userData.stageNumber;
        this.focusOnStage(stageNum);
        
        // Highlight effect
        gsap.to(clickedObject.scale, {
          x: 1.1,
          y: 1.1,
          z: 1.1,
          duration: 0.3,
          yoyo: true,
          repeat: 1
        });
      }
    }
  }
  
  resetView() {
    // Reset camera
    gsap.to(this.camera.position, {
      x: 5,
      y: 5,
      z: 10,
      duration: 1,
      ease: 'power2.inOut'
    });
    
    gsap.to(this.controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1,
      ease: 'power2.inOut'
    });
    
    // Reset explode
    document.getElementById('explode-slider').value = 0;
    this.explodeAmount = 0;
    this.updateExplodeView();
  }
  
  onWindowResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }
  
  animate() {
    requestAnimationFrame(() => this.animate());
    
    this.controls.update();
    
    // Update label positions (project 3D to 2D)
    this.updateLabelPositions();
    
    this.renderer.render(this.scene, this.camera);
  }
  
  updateLabelPositions() {
    // Convert 3D positions to 2D screen positions for labels
    this.stages.forEach((stage, index) => {
      if (stage && this.labels[index]) {
        const vector = new THREE.Vector3();
        stage.getWorldPosition(vector);
        vector.project(this.camera);
        
        const x = (vector.x * 0.5 + 0.5) * this.container.clientWidth;
        const y = (vector.y * -0.5 + 0.5) * this.container.clientHeight;
        
        this.labels[index].style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      }
    });
  }
}

// Initialize the 3D viewer
document.addEventListener('DOMContentLoaded', () => {
  const viewer = new Boiler3DViewer('boiler-canvas');
});
```

**CSS Styling for 3D Section:**
```css
.boiler-3d-section {
  padding: var(--section-padding) 0;
  background: linear-gradient(180deg, #f5f5f5 0%, #ffffff 100%);
}

.boiler-3d-container {
  position: relative;
  width: 100%;
  height: 800px;
  margin: var(--space-3xl) 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.boiler-canvas {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Controls Panel */
.boiler-controls {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: var(--space-lg);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  width: 280px;
}

.control-group {
  margin-bottom: var(--space-md);
}

.control-group label {
  display: block;
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-semibold);
  margin-bottom: var(--space-xs);
  color: var(--color-gray-700);
}

.slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--color-gray-300);
  outline: none;
  -webkit-appearance: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-primary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.slider::-webkit-slider-thumb:hover {
  background: var(--color-primary-dark);
  transform: scale(1.2);
}

.control-buttons {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin-top: var(--space-lg);
}

.btn-control {
  padding: var(--space-sm) var(--space-md);
  background: var(--color-white);
  border: 2px solid var(--color-gray-300);
  border-radius: 8px;
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-medium);
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-control:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  transform: translateY(-2px);
}

.btn-control.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-white);
}

/* Stage Info Panel */
.stage-info-panel {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: var(--space-lg);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-width: 400px;
}

.stage-info__title {
  font-size: var(--fs-h4);
  font-weight: var(--fw-bold);
  color: var(--color-primary);
  margin-bottom: var(--space-sm);
}

.stage-info__description {
  font-size: var(--fs-body-sm);
  color: var(--color-gray-700);
  line-height: var(--lh-relaxed);
  margin-bottom: var(--space-md);
}

.stage-info__specs {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: var(--space-sm);
  background: var(--color-gray-100);
  border-radius: 6px;
}

.spec-label {
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-semibold);
  color: var(--color-gray-700);
  flex: 0 0 40%;
}

.spec-value {
  font-size: var(--fs-body-sm);
  color: var(--color-gray-900);
  text-align: right;
  flex: 1;
}

/* Stage Navigation */
.stage-navigation {
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: var(--space-lg);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-height: 700px;
  overflow-y: auto;
}

.stage-navigation h4 {
  font-size: var(--fs-h5);
  font-weight: var(--fw-bold);
  margin-bottom: var(--space-md);
  color: var(--color-gray-900);
}

.stage-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.stage-btn {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-white);
  border: 2px solid transparent;
  border-radius: 8px;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;
}

.stage-btn:hover {
  border-color: var(--color-primary);
  transform: translateX(4px);
}

.stage-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.stage-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--color-gray-100);
  border-radius: 50%;
  font-size: var(--fs-caption);
  font-weight: var(--fw-bold);
  color: var(--color-gray-700);
  flex-shrink: 0;
}

.stage-btn.active .stage-number {
  background: rgba(255, 255, 255, 0.2);
  color: var(--color-white);
}

.stage-name {
  font-size: var(--fs-body-sm);
  font-weight: var(--fw-medium);
  color: var(--color-gray-900);
}

.stage-btn.active .stage-name {
  color: var(--color-white);
}

/* Stage Labels (3D space) */
.stage-label {
  position: absolute;
  padding: 6px 12px;
  background: rgba(0, 58, 112, 0.9);
  color: var(--color-white);
  font-size: 12px;
  font-weight: var(--fw-semibold);
  border-radius: 20px;
  pointer-events: none;
  white-space: nowrap;
  z-index: 10;
}

/* CTA at bottom */
.boiler-cta {
  text-align: center;
  margin-top: var(--space-3xl);
  padding: var(--space-2xl);
  background: var(--color-gray-100);
  border-radius: 12px;
}

.boiler-cta p {
  font-size: var(--fs-h4);
  font-weight: var(--fw-semibold);
  margin-bottom: var(--space-lg);
  color: var(--color-gray-900);
}

/* Responsive */
@media (max-width: 1024px) {
  .boiler-3d-container {
    height: 600px;
  }
  
  .boiler-controls,
  .stage-navigation {
    position: static;
    margin: var(--space-lg) 0;
    width: 100%;
  }
  
  .stage-info-panel {
    position: static;
    max-width: 100%;
    margin-top: var(--space-lg);
  }
}
```

---

### 4. Client Success Section

```html
<section class="clients-section" data-scroll-section>
  <div class="container">
    <div class="section-header text-center">
      <span class="technical-label">Trusted By Industry Leaders</span>
      <h2 class="heading-1">
        Powering India's
        <br>Industrial Giants
      </h2>
    </div>
    
    <div class="clients-marquee-wrapper">
      <div class="clients-marquee">
        <div class="client-logo">
          <img src="/images/clients/ultratech.png" alt="Ultra Tech Cement">
        </div>
        <div class="client-logo">
          <img src="/images/clients/jsw.png" alt="JSW Steels">
        </div>
        <div class="client-logo">
          <img src="/images/clients/avadh.png" alt="Avadh Sugars">
        </div>
        <!-- Repeat for all 15 clients -->
      </div>
      <div class="clients-marquee" aria-hidden="true">
        <!-- Duplicate for seamless loop -->
      </div>
    </div>
    
    <div class="clients-stats">
      <div class="stat-large" data-scroll data-scroll-speed="0.8">
        <span class="stat-large__number" data-count-up="15">0</span>
        <span class="stat-large__label">Major Clients</span>
      </div>
      <div class="stat-large" data-scroll data-scroll-speed="0.9">
        <span class="stat-large__number" data-count-up="100">0</span>
        <span class="stat-large__unit">+</span>
        <span class="stat-large__label">Projects Completed</span>
      </div>
      <div class="stat-large" data-scroll data-scroll-speed="1">
        <span class="stat-large__number" data-count-up="99.8">0</span>
        <span class="stat-large__unit">%</span>
        <span class="stat-large__label">Uptime Guarantee</span>
      </div>
    </div>
  </div>
</section>
```

**Marquee Animation:**
```css
.clients-marquee-wrapper {
  overflow: hidden;
  padding: var(--space-2xl) 0;
  background: var(--color-white);
  border-radius: 12px;
  margin: var(--space-3xl) 0;
}

.clients-marquee {
  display: flex;
  gap: var(--space-3xl);
  animation: marquee 30s linear infinite;
}

.clients-marquee:hover {
  animation-play-state: paused;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.client-logo {
  flex: 0 0 200px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: grayscale(100%) opacity(0.5);
  transition: all 0.3s ease;
}

.client-logo:hover {
  filter: grayscale(0%) opacity(1);
  transform: scale(1.1);
}

.client-logo img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
```

---

### 5. Why Choose Us Section

```html
<section class="why-choose-us" data-scroll-section>
  <div class="container">
    <div class="why-grid">
      <div class="why-content" data-scroll data-scroll-speed="0.8">
        <span class="technical-label">Why Prompt Consultants</span>
        <h2 class="heading-1">
          Engineered for
          <br>Reliability
        </h2>
        <p class="body-text">
          Since 2014, we've been the trusted partner for India's 
          largest industrial operations, delivering unmatched expertise 
          in boiler feed pump maintenance and technical consultancy.
        </p>
        
        <div class="why-features">
          <div class="feature-item">
            <div class="feature-icon">
              <svg><!-- 24/7 icon --></svg>
            </div>
            <div>
              <h4>24/7 Emergency Response</h4>
              <p>Round-the-clock support to minimize downtime</p>
            </div>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <svg><!-- Expert icon --></svg>
            </div>
            <div>
              <h4>Certified Expertise</h4>
              <p>Highly trained engineers with decades of combined experience</p>
            </div>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <svg><!-- Inventory icon --></svg>
            </div>
            <div>
              <h4>Comprehensive Spare Parts Inventory</h4>
              <p>Extensive stock of OEM and aftermarket components</p>
            </div>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">
              <svg><!-- Performance icon --></svg>
            </div>
            <div>
              <h4>Performance Optimization</h4>
              <p>Data-driven solutions for energy efficiency</p>
            </div>
          </div>
        </div>
        
        <a href="/about" class="btn btn-primary">
          Learn More About Us
        </a>
      </div>
      
      <div class="why-visual" data-scroll data-scroll-speed="1.2">
        <div class="visual-card" data-scroll data-scroll-speed="0.9">
          <img src="/images/team-working.jpg" alt="Team at work">
        </div>
        <div class="visual-card accent" data-scroll data-scroll-speed="1.1">
          <div class="achievement-badge">
            <span class="badge-number">10+</span>
            <span class="badge-text">Years of Excellence</span>
          </div>
        </div>
        <div class="visual-card" data-scroll data-scroll-speed="1.3">
          <img src="/images/equipment.jpg" alt="Equipment maintenance">
        </div>
      </div>
    </div>
  </div>
</section>
```

**Styling:**
```css
.why-choose-us {
  padding: var(--section-padding) 0;
  background: var(--color-gray-100);
}

.why-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4xl);
  align-items: center;
}

.why-content {
  max-width: 600px;
}

.why-features {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  margin: var(--space-2xl) 0;
}

.feature-item {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--color-white);
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.feature-item:hover {
  transform: translateX(8px);
}

.feature-icon {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: 12px;
}

.feature-icon svg {
  width: 28px;
  height: 28px;
  fill: var(--color-white);
}

.feature-item h4 {
  font-size: var(--fs-h5);
  font-weight: var(--fw-semibold);
  margin-bottom: var(--space-xs);
  color: var(--color-gray-900);
}

.feature-item p {
  font-size: var(--fs-body-sm);
  color: var(--color-gray-700);
  line-height: var(--lh-normal);
}

.why-visual {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
  position: relative;
}

.visual-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.visual-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.visual-card.accent {
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-2xl);
}

.achievement-badge {
  text-align: center;
  color: var(--color-white);
}

.badge-number {
  display: block;
  font-size: 4rem;
  font-weight: var(--fw-bold);
  line-height: 1;
  margin-bottom: var(--space-md);
}

.badge-text {
  font-size: var(--fs-h5);
  font-weight: var(--fw-medium);
}

@media (max-width: 1024px) {
  .why-grid {
    grid-template-columns: 1fr;
  }
}
```

---

### 6. CTA Section

```html
<section class="cta-section" data-scroll-section>
  <div class="cta-background" data-scroll data-scroll-speed="-1">
    <div class="cta-overlay"></div>
  </div>
  
  <div class="container">
    <div class="cta-content" data-scroll data-scroll-speed="0.8">
      <h2 class="heading-1 text-white">
        Ready to Optimize Your
        <br>Industrial Operations?
      </h2>
      <p class="cta-description">
        Get in touch with our experts for a free consultation
        and discover how we can improve your equipment reliability.
      </p>
      <div class="cta-buttons">
        <a href="/contact" class="btn btn-white">
          Schedule Consultation
        </a>
        <a href="tel:+912067293600" class="btn btn-outline-white">
          Call Emergency Support
        </a>
      </div>
      
      <div class="cta-contact-info">
        <div class="contact-info-item">
          <svg><!-- Phone icon --></svg>
          <span>+91 20 6729 3600</span>
        </div>
        <div class="contact-info-item">
          <svg><!-- Email icon --></svg>
          <span>info@promptconsultants.in</span>
        </div>
        <div class="contact-info-item">
          <svg><!-- Location icon --></svg>
          <span>Pune, Maharashtra</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Styling:**
```css
.cta-section {
  position: relative;
  padding: var(--space-5xl) 0;
  overflow: hidden;
  text-align: center;
}

.cta-background {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
}

.cta-overlay {
  position: absolute;
  inset: 0;
  background: url('/images/pattern.svg') repeat;
  opacity: 0.1;
}

.cta-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.text-white {
  color: var(--color-white);
}

.cta-description {
  font-size: var(--fs-body-lg);
  color: rgba(255, 255, 255, 0.9);
  margin: var(--space-lg) 0 var(--space-2xl);
  line-height: var(--lh-relaxed);
}

.cta-buttons {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-3xl);
}

.btn-white {
  background: var(--color-white);
  color: var(--color-primary);
  border: 2px solid var(--color-white);
}

.btn-white:hover {
  background: transparent;
  color: var(--color-white);
}

.btn-outline-white {
  background: transparent;
  color: var(--color-white);
  border: 2px solid var(--color-white);
}

.btn-outline-white:hover {
  background: var(--color-white);
  color: var(--color-primary);
}

.cta-contact-info {
  display: flex;
  gap: var(--space-2xl);
  justify-content: center;
  flex-wrap: wrap;
}

.contact-info-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-white);
  font-size: var(--fs-body);
}

.contact-info-item svg {
  width: 20px;
  height: 20px;
  fill: var(--color-accent);
}
```

---

## 🎯 NAVIGATION DESIGN

```html
<header class="header" data-scroll-sticky>
  <div class="container">
    <nav class="navbar">
      <a href="/" class="logo">
        <img src="/images/logo.svg" alt="Prompt Consultants">
      </a>
      
      <ul class="nav-menu">
        <li><a href="/about" class="nav-link">About</a></li>
        <li class="nav-dropdown">
          <a href="/services" class="nav-link">
            Services
            <svg class="dropdown-icon"><!-- Arrow --></svg>
          </a>
          <div class="dropdown-menu">
            <a href="/services/emergency">Emergency Services</a>
            <a href="/services/preventive">Preventive Maintenance</a>
            <a href="/services/consulting">Technical Consulting</a>
            <a href="/services/refurbishment">Spare Parts & Refurbishment</a>
          </div>
        </li>
        <li><a href="/boiler-explorer" class="nav-link">3D Boiler</a></li>
        <li><a href="/equipment" class="nav-link">Equipment</a></li>
        <li><a href="/case-studies" class="nav-link">Case Studies</a></li>
        <li><a href="/industries" class="nav-link">Industries</a></li>
        <li><a href="/media" class="nav-link">Media</a></li>
        <li><a href="/careers" class="nav-link">Careers</a></li>
      </ul>
      
      <div class="nav-actions">
        <a href="/contact" class="btn btn-primary btn-sm">Contact Us</a>
        <button class="btn-emergency" aria-label="Emergency">
          <svg><!-- Phone icon --></svg>
        </button>
      </div>
      
      <button class="hamburger" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  </div>
</header>

<!-- Mobile Menu -->
<div class="mobile-menu">
  <div class="mobile-menu__header">
    <img src="/images/logo.svg" alt="Prompt Consultants">
    <button class="mobile-close" aria-label="Close menu">×</button>
  </div>
  <nav class="mobile-nav">
    <!-- Same structure as desktop menu -->
  </nav>
  <div class="mobile-menu__footer">
    <a href="/contact" class="btn btn-primary btn-block">Contact Us</a>
    <p>Emergency Support: +91 20 6729 3600</p>
  </div>
</div>
```

**Header Styling:**
```css
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--color-white);
  border-bottom: 1px solid var(--color-gray-300);
  transition: all 0.3s ease;
}

.header.scrolled {
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) 0;
  gap: var(--space-2xl);
}

.logo {
  height: 50px;
  display: flex;
  align-items: center;
}

.logo img {
  height: 100%;
  width: auto;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  position: relative;
  font-size: var(--fs-body);
  font-weight: var(--fw-medium);
  color: var(--color-gray-900);
  text-decoration: none;
  padding: var(--space-sm) 0;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link:hover::after {
  width: 100%;
}

.nav-dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: var(--color-white);
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: var(--space-md);
  min-width: 250px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
}

.nav-dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-menu a {
  display: block;
  padding: var(--space-sm) var(--space-md);
  color: var(--color-gray-700);
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.dropdown-menu a:hover {
  background: var(--color-gray-100);
  color: var(--color-primary);
  transform: translateX(4px);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.btn-emergency {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-alert);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-emergency:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(211, 47, 47, 0.3);
}

.btn-emergency svg {
  width: 24px;
  height: 24px;
  fill: var(--color-white);
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-sm);
}

.hamburger span {
  width: 28px;
  height: 3px;
  background: var(--color-gray-900);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(8px, 8px);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(8px, -8px);
}

@media (max-width: 1024px) {
  .nav-menu {
    display: none;
  }
  
  .hamburger {
    display: flex;
  }
}

/* Mobile Menu */
.mobile-menu {
  position: fixed;
  top: 0;
  right: -100%;
  width: 100%;
  max-width: 400px;
  height: 100vh;
  background: var(--color-white);
  box-shadow: -5px 0 20px rgba(0, 0, 0, 0.1);
  transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1001;
  overflow-y: auto;
}

.mobile-menu.open {
  right: 0;
}

.mobile-menu__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-lg);
  border-bottom: 1px solid var(--color-gray-300);
}

.mobile-close {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  font-size: 2rem;
  color: var(--color-gray-900);
  cursor: pointer;
}

.mobile-nav {
  padding: var(--space-lg);
}

.mobile-menu__footer {
  padding: var(--space-lg);
  border-top: 1px solid var(--color-gray-300);
}
```

---

## 🎨 FOOTER DESIGN

```html
<footer class="footer" data-scroll-section>
  <div class="container">
    <div class="footer-main">
      <div class="footer-brand">
        <img src="/images/logo-white.svg" alt="Prompt Consultants" class="footer-logo">
        <p class="footer-tagline">
          Engineering Reliability Since 2014
        </p>
        <p class="footer-description">
          Leading provider of boiler feed pump solutions, maintenance 
          services, and technical consultancy for India's largest 
          industrial operations.
        </p>
        <div class="footer-social">
          <a href="#" aria-label="LinkedIn">
            <svg><!-- LinkedIn icon --></svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg><!-- Facebook icon --></svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg><!-- Twitter icon --></svg>
          </a>
          <a href="#" aria-label="YouTube">
            <svg><!-- YouTube icon --></svg>
          </a>
        </div>
      </div>
      
      <div class="footer-links">
        <div class="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/leadership">Leadership</a></li>
            <li><a href="/csr">CSR Initiatives</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/news">News & Events</a></li>
          </ul>
        </div>
        
        <div class="footer-column">
          <h4>Services</h4>
          <ul>
            <li><a href="/services/emergency">Emergency Services</a></li>
            <li><a href="/services/preventive">Preventive Maintenance</a></li>
            <li><a href="/services/consulting">Technical Consulting</a></li>
            <li><a href="/equipment">Equipment & Spares</a></li>
            <li><a href="/services/refurbishment">Refurbishment</a></li>
          </ul>
        </div>
        
        <div class="footer-column">
          <h4>Resources</h4>
          <ul>
            <li><a href="/case-studies">Case Studies</a></li>
            <li><a href="/media">Media Gallery</a></li>
            <li><a href="/boiler-explorer">3D Boiler Explorer</a></li>
            <li><a href="/downloads">Downloads</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>
        
        <div class="footer-column">
          <h4>Contact</h4>
          <ul class="footer-contact">
            <li>
              <svg><!-- Location icon --></svg>
              <span>Pune, Maharashtra, India</span>
            </li>
            <li>
              <svg><!-- Phone icon --></svg>
              <a href="tel:+912067293600">+91 20 6729 3600</a>
            </li>
            <li>
              <svg><!-- Email icon --></svg>
              <a href="mailto:info@promptconsultants.in">info@promptconsultants.in</a>
            </li>
            <li>
              <svg><!-- Clock icon --></svg>
              <span>24/7 Emergency Support</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2025 Prompt Consultants. All rights reserved.</p>
      <div class="footer-legal">
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="/sitemap">Sitemap</a>
      </div>
    </div>
  </div>
</footer>
```

**Footer Styling:**
```css
.footer {
  background: var(--color-dark);
  color: var(--color-gray-300);
  padding: var(--space-4xl) 0 var(--space-2xl);
}

.footer-main {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: var(--space-4xl);
  margin-bottom: var(--space-3xl);
  padding-bottom: var(--space-3xl);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-brand {
  max-width: 400px;
}

.footer-logo {
  height: 50px;
  margin-bottom: var(--space-lg);
}

.footer-tagline {
  font-size: var(--fs-h5);
  font-weight: var(--fw-semibold);
  color: var(--color-white);
  margin-bottom: var(--space-md);
}

.footer-description {
  font-size: var(--fs-body-sm);
  line-height: var(--lh-relaxed);
  margin-bottom: var(--space-xl);
  color: var(--color-gray-500);
}

.footer-social {
  display: flex;
  gap: var(--space-md);
}

.footer-social a {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: all 0.3s ease;
}

.footer-social a:hover {
  background: var(--color-primary);
  transform: translateY(-4px);
}

.footer-social svg {
  width: 20px;
  height: 20px;
  fill: var(--color-white);
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-2xl);
}

.footer-column h4 {
  font-size: var(--fs-h5);
  font-weight: var(--fw-semibold);
  color: var(--color-white);
  margin-bottom: var(--space-lg);
}

.footer-column ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-column li {
  margin-bottom: var(--space-sm);
}

.footer-column a {
  color: var(--color-gray-500);
  text-decoration: none;
  font-size: var(--fs-body-sm);
  transition: all 0.3s ease;
  display: inline-block;
}

.footer-column a:hover {
  color: var(--color-white);
  transform: translateX(4px);
}

.footer-contact li {
  display: flex;
  gap: var(--space-sm);
  align-items: flex-start;
  margin-bottom: var(--space-md);
}

.footer-contact svg {
  width: 20px;
  height: 20px;
  fill: var(--color-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--fs-body-sm);
  color: var(--color-gray-500);
}

.footer-legal {
  display: flex;
  gap: var(--space-lg);
}

.footer-legal a {
  color: var(--color-gray-500);
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-legal a:hover {
  color: var(--color-white);
}

@media (max-width: 1024px) {
  .footer-main {
    grid-template-columns: 1fr;
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .footer-links {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: var(--space-md);
    text-align: center;
  }
}
```

---

## 🎬 GLOBAL ANIMATION SETUP

```javascript
// Initialize Locomotive Scroll + GSAP
document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize Locomotive Scroll
  const locoScroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    multiplier: 1,
    smartphone: {
      smooth: true
    },
    tablet: {
      smooth: true
    }
  });
  
  // Update ScrollTrigger when Locomotive updates
  locoScroll.on('scroll', ScrollTrigger.update);
  
  // Setup ScrollTrigger scroller proxy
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
      ? 'transform' 
      : 'fixed'
  });
  
  // Refresh both on window events
  ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
  ScrollTrigger.refresh();
  
  // Update on window resize
  window.addEventListener('resize', () => {
    locoScroll.update();
    ScrollTrigger.refresh();
  });
  
  // Page load animations
  const tl = gsap.timeline({ delay: 0.3 });
  
  tl.from('.header', {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  })
  .from('.hero__text > *', {
    y: 50,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.4')
  .from('.hero__stats .stat-card', {
    y: 30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.6
  }, '-=0.5');
  
  // Sticky header on scroll
  locoScroll.on('scroll', (args) => {
    if (args.scroll.y > 100) {
      document.querySelector('.header').classList.add('scrolled');
    } else {
      document.querySelector('.header').classList.remove('scrolled');
    }
  });
  
  // Service cards stagger animation
  gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: el,
        scroller: '[data-scroll-container]',
        scrub: true
      }
    });
  });
  
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  
  mobileClose.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
  
  // Smooth scroll to anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        locoScroll.scrollTo(target);
      }
    });
  });
});
```

---

## 📄 COMPLETE HTML STRUCTURE

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Prompt Consultants - Industrial Boiler Solutions & Maintenance</title>
  <meta name="description" content="Leading provider of boiler feed pump solutions, maintenance services, and technical consultancy for India's largest industrial operations.">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Locomotive Scroll CSS -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/locomotive-scroll@4.1.4/dist/locomotive-scroll.min.css">
  
  <!-- Main CSS -->
  <link rel="stylesheet" href="/css/main.css">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="/images/favicon.png">
</head>
<body>
  
  <!-- Header -->
  <header class="header" data-scroll-sticky>
    <!-- Header content here -->
  </header>
  
  <!-- Main Content Container for Locomotive Scroll -->
  <div data-scroll-container>
    
    <!-- Homepage Sections -->
    <main>
      <!-- Hero Section -->
      <section class="hero" data-scroll-section>
        <!-- Hero content -->
      </section>
      
      <!-- Services Overview -->
      <section class="services-overview" data-scroll-section>
        <!-- Services content -->
      </section>
      
      <!-- 3D Boiler Section -->
      <section class="boiler-3d-section" data-scroll-section>
        <!-- 3D Boiler content -->
      </section>
      
      <!-- Clients Section -->
      <section class="clients-section" data-scroll-section>
        <!-- Clients content -->
      </section>
      
      <!-- Why Choose Us -->
      <section class="why-choose-us" data-scroll-section>
        <!-- Why choose us content -->
      </section>
      
      <!-- CTA Section -->
      <section class="cta-section" data-scroll-section>
        <!-- CTA content -->
      </section>
    </main>
    
    <!-- Footer -->
    <footer class="footer" data-scroll-section>
      <!-- Footer content -->
    </footer>
    
  </div>
  
  <!-- Mobile Menu -->
  <div class="mobile-menu">
    <!-- Mobile menu content -->
  </div>
  
  <!-- Scripts -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/locomotive-scroll@4.1.4/dist/locomotive-scroll.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script type="module" src="/js/main.js"></script>
</body>
</html>
```

---

## 🎨 BUTTON SYSTEM

```css
/* Base Button Styles */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-xl);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  font-weight: var(--fw-semibold);
  text-decoration: none;
  border-radius: 8px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn:hover::before {
  width: 300px;
  height: 300px;
}

.btn-icon {
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;
}

.btn:hover .btn-icon {
  transform: translateX(4px);
}

/* Primary Button */
.btn-primary {
  background: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.btn-primary:hover {
  background: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 58, 112, 0.3);
}

/* Outline Button */
.btn-outline {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn-outline:hover {
  background: var(--color-primary);
  color: var(--color-white);
}

/* Small Button */
.btn-sm {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--fs-body-sm);
}

/* Block Button */
.btn-block {
  width: 100%;
  justify-content: center;
}

/* Loading State */
.btn.loading {
  pointer-events: none;
  opacity: 0.7;
}

.btn.loading::after {
  content: '';
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  margin-left: var(--space-sm);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

---

## 📋 ADDITIONAL PAGES STRUCTURE

### About Page

```html
<section class="about-hero" data-scroll-section>
  <div class="container">
    <div class="about-hero-content">
      <span class="technical-label">About Prompt Consultants</span>
      <h1 class="heading-display">
        Engineering Excellence
        <br>Since 2014
      </h1>
      <p class="lead-text">
        We are India's trusted partner for industrial boiler solutions,
        combining technical expertise with unwavering commitment to reliability.
      </p>
    </div>
  </div>
</section>

<section class="company-story" data-scroll-section>
  <div class="container">
    <div class="timeline">
      <div class="timeline-item" data-scroll data-scroll-speed="0.8">
        <div class="timeline-year">2014</div>
        <div class="timeline-content">
          <h3>Foundation</h3>
          <p>Prompt Consultants established in Pune with a vision to 
          revolutionize industrial maintenance services.</p>
        </div>
      </div>
      <!-- More timeline items -->
    </div>
  </div>
</section>

<section class="leadership" data-scroll-section>
  <div class="container">
    <h2 class="heading-1 text-center">Leadership</h2>
    <div class="leadership-grid">
      <div class="leader-card">
        <div class="leader-image">
          <img src="/images/yogesh-deshpande.jpg" alt="Mr. Yogesh Prabhakar Deshpande">
        </div>
        <h3>Mr. Yogesh Prabhakar Deshpande</h3>
        <p class="leader-title">Director</p>
        <p class="leader-bio">
          With over two decades of experience in industrial engineering,
          Mr. Deshpande leads our vision for technical excellence.
        </p>
      </div>
    </div>
  </div>
</section>

<section class="team-section" data-scroll-section>
  <div class="container">
    <h2 class="heading-1 text-center">Our Expert Team</h2>
    <div class="team-grid">
      <div class="team-card">
        <img src="/images/team/meganathan.jpg" alt="C. Meganathan">
        <h4>C. Meganathan</h4>
        <p>Assistant Manager - Sales & Service</p>
      </div>
      <div class="team-card">
        <img src="/images/team/rahul-rathod.jpg" alt="Rahul Rathod">
        <h4>Rahul Rathod</h4>
        <p>Assistant Manager - Sales & Service</p>
      </div>
      <div class="team-card">
        <img src="/images/team/sudip-khalipe.jpg" alt="Sudip Khalipe">
        <h4>Sudip Khalipe</h4>
        <p>Sr. Sales & Service Executive</p>
      </div>
    </div>
  </div>
</section>
```

### Services Page

```html
<section class="services-hero" data-scroll-section>
  <div class="container">
    <h1 class="heading-display">Comprehensive Industrial Solutions</h1>
  </div>
</section>

<section class="services-detailed" data-scroll-section>
  <div class="container">
    <!-- Emergency Services -->
    <div class="service-detail">
      <div class="service-detail-visual">
        <img src="/images/emergency-service.jpg" alt="Emergency Services">
      </div>
      <div class="service-detail-content">
        <span class="service-number">01</span>
        <h2>Emergency Breakdown Services</h2>
        <p class="lead-text">
          24/7 rapid response for critical equipment failures.
          Our expert team is always ready to minimize your downtime.
        </p>
        <ul class="service-features">
          <li>
            <svg><!-- Check icon --></svg>
            <span>Boiler Feed Pump Emergency Repairs</span>
          </li>
          <li>
            <svg><!-- Check icon --></svg>
            <span>CEP Pump Breakdown Maintenance</span>
          </li>
          <li>
            <svg><!-- Check icon --></svg>
            <span>ID & FD Fans Urgent Support</span>
          </li>
          <li>
            <svg><!-- Check icon --></svg>
            <span>Blower Emergency Service</span>
          </li>
        </ul>
        <a href="/contact" class="btn btn-primary">Request Emergency Service</a>
      </div>
    </div>
    
    <!-- More services... -->
  </div>
</section>
```

### Equipment & Spares Page

```html
<section class="equipment-catalog" data-scroll-section>
  <div class="container">
    <h1 class="heading-1">Equipment & Spare Parts</h1>
    
    <!-- Filter System -->
    <div class="equipment-filters">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="ksb">KSB Limited</button>
      <button class="filter-btn" data-filter="sulzer">Sulzer Limited</button>
      <button class="filter-btn" data-filter="kirloskar">Kirloskar Ebara</button>
      <button class="filter-btn" data-filter="arc">ARC Valves</button>
    </div>
    
    <!-- Product Grid -->
    <div class="equipment-grid">
      <div class="equipment-card" data-category="ksb">
        <div class="equipment-image">
          <img src="/images/products/hda-series.jpg" alt="HDA Series">
        </div>
        <div class="equipment-info">
          <span class="equipment-brand">KSB Limited</span>
          <h3>HDA Series</h3>
          <p>Models: 50, 65, 80, 100, 125</p>
          <ul class="equipment-specs">
            <li>Flow Rate: Up to 500 m³/h</li>
            <li>Pressure: Up to 150 bar</li>
            <li>Temperature: Up to 200°C</li>
          </ul>
          <a href="/products/hda-series" class="btn btn-outline">View Details</a>
        </div>
      </div>
      <!-- More products -->
    </div>
  </div>
</section>
```

### Contact Page

```html
<section class="contact-page" data-scroll-section>
  <div class="container">
    <div class="contact-grid">
      <!-- Contact Form -->
      <div class="contact-form-wrapper">
        <h2 class="heading-1">Get In Touch</h2>
        <p>Fill out the form and our team will get back to you within 24 hours.</p>
        
        <form class="contact-form" id="contactForm">
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input type="text" id="name" name="name" required>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input type="email" id="email" name="email" required>
            </div>
            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input type="tel" id="phone" name="phone" required>
            </div>
          </div>
          
          <div class="form-group">
            <label for="company">Company Name</label>
            <input type="text" id="company" name="company">
          </div>
          
          <div class="form-group">
            <label for="service">Service Required *</label>
            <select id="service" name="service" required>
              <option value="">Select a service</option>
              <option value="emergency">Emergency Breakdown</option>
              <option value="preventive">Preventive Maintenance</option>
              <option value="amc">Annual Maintenance Contract</option>
              <option value="consulting">Technical Consulting</option>
              <option value="spares">Spare Parts</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="message">Message *</label>
            <textarea id="message" name="message" rows="5" required></textarea>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block">
            Send Message
          </button>
        </form>
      </div>
      
      <!-- Contact Information -->
      <div class="contact-info-wrapper">
        <div class="contact-info-card">
          <h3>Office Location</h3>
          <p>
            Prompt Consultants<br>
            Pune, Maharashtra<br>
            India
          </p>
        </div>
        
        <div class="contact-info-card">
          <h3>Phone</h3>
          <p>
            <a href="tel:+912067293600">+91 20 6729 3600</a><br>
            24/7 Emergency Support
          </p>
        </div>
        
        <div class="contact-info-card">
          <h3>Email</h3>
          <p>
            <a href="mailto:info@promptconsultants.in">info@promptconsultants.in</a>
          </p>
        </div>
        
        <div class="contact-info-card">
          <h3>Business Hours</h3>
          <p>
            Monday - Friday: 9:00 AM - 6:00 PM<br>
            Saturday: 9:00 AM - 2:00 PM<br>
            Emergency: 24/7/365
          </p>
        </div>
      </div>
    </div>
    
    <!-- Map -->
    <div class="contact-map">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0164890370443!2d73.85674731489995!3d18.520430687410756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06f85c4c7b7%3A0x6e8c8c8c8c8c8c8c!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123" 
        width="100%" 
        height="450" 
        style="border:0;" 
        allowfullscreen="" 
        loading="lazy">
      </iframe>
    </div>
  </div>
</section>
```

---

## 🎯 PERFORMANCE OPTIMIZATION CHECKLIST

### Image Optimization
- [ ] Convert all images to WebP format
- [ ] Implement lazy loading for below-fold images
- [ ] Use responsive images with srcset
- [ ] Compress images to under 200KB each
- [ ] Use SVG for icons and logos

### Code Optimization
- [ ] Minify CSS and JavaScript
- [ ] Remove unused CSS with PurgeCSS
- [ ] Enable GZIP compression
- [ ] Implement code splitting
- [ ] Defer non-critical JavaScript

### Loading Performance
- [ ] Implement skeleton screens
- [ ] Add loading states for forms
- [ ] Preload critical fonts
- [ ] Use font-display: swap
- [ ] Optimize web font loading

### Caching Strategy
- [ ] Set proper cache headers
- [ ] Implement service worker
- [ ] Use CDN for static assets
- [ ] Enable browser caching

---

## 🔧 DEVELOPMENT WORKFLOW

### Phase 1: Setup (Week 1)
1. Set up development environment
2. Install dependencies (GSAP, Locomotive, Three.js)
3. Create folder structure
4. Set up version control (Git)
5. Create design system variables

### Phase 2: Core Structure (Week 2)
1. Build HTML structure for all pages
2. Implement navigation system
3. Create footer
4. Set up routing
5. Mobile menu implementation

### Phase 3: Homepage (Week 3-4)
1. Hero section with animations
2. Services overview cards
3. 3D Boiler section (critical feature)
4. Client logos marquee
5. Why choose us section
6. CTA section

### Phase 4: Inner Pages (Week 5-6)
1. About page with timeline
2. Services detailed pages
3. Equipment catalog
4. Case studies
5. Contact page with form

### Phase 5: Animations (Week 7)
1. Locomotive Scroll integration
2. GSAP ScrollTrigger setup
3. Parallax effects
4. Reveal animations
5. Hover states
6. Microinteractions

### Phase 6: 3D Boiler (Week 8-9)
1. Three.js setup
2. 3D model creation/optimization
3. Interactive controls
4. Stage navigation
5. Information panels
6. Responsive adaptation

### Phase 7: Testing & Optimization (Week 10)
1. Cross-browser testing
2. Mobile responsiveness
3. Performance optimization
4. Accessibility audit
5. SEO optimization
6. Final polish

---

## 📊 SUCCESS METRICS

### Performance Targets
- **Page Load Time:** < 3 seconds
- **First Contentful Paint:** < 1.5 seconds
- **Time to Interactive:** < 4 seconds
- **Lighthouse Score:** > 90
- **Mobile Performance:** > 85

### User Experience Goals
- **Bounce Rate:** < 40%
- **Average Session Duration:** > 3 minutes
- **Pages Per Session:** > 3
- **Form Completion Rate:** > 60%

---

## 🎓 TRAINING & HANDOVER

### Documentation Deliverables
1. Complete design system guide
2. Component library documentation
3. Animation implementation guide
4. Content management instructions
5. Deployment procedures
6. Maintenance checklist

### Training Sessions
1. CMS backend training
2. Content update procedures
3. Image optimization guidelines
4. Form management
5. Analytics review
6. Emergency procedures

---

## 🚀 DEPLOYMENT CHECKLIST

### Pre-Launch
- [ ] All pages tested and functional
- [ ] Forms connected to backend
- [ ] Analytics installed (Google Analytics)
- [ ] SEO meta tags complete
- [ ] Social media cards configured
- [ ] 404 page created
- [ ] Sitemap.xml generated
- [ ] Robots.txt configured

### Launch
- [ ] DNS configured
- [ ] SSL certificate installed
- [ ] CDN configured
- [ ] Backup system in place
- [ ] Monitoring tools active

### Post-Launch
- [ ] Submit to search engines
- [ ] Monitor performance
- [ ] Track user behavior
- [ ] Gather feedback
- [ ] Plan iterations

---

## 💡 CONCLUSION

This redesign transforms Prompt Consultants from a basic industrial website into a premium, GKC-style digital experience featuring:

✅ Modern, professional design language  
✅ Smooth scroll animations powered by Locomotive + GSAP  
✅ Interactive 3D boiler visualization (13-stage exploded view)  
✅ Responsive across all devices  
✅ Optimized performance  
✅ Strong brand presence  
✅ Clear call-to-actions  
✅ Enhanced user experience  

The website will position Prompt Consultants as a tech-forward, reliable partner for industrial solutions while maintaining their core values of technical expertise and 24/7 support.
        trigger: card,
        scroller: '[data-scroll-container]',
        start: 'top 85%',
      },
      y: 80,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.1,
      ease: 'power3.out'
    });
  });
  
  // Count-up animations for numbers
  document.querySelectorAll('[data-count-up]').forEach(el => {
    const target = parseFloat(el.dataset.countUp);
    const hasDecimal = target % 1 !== 0;
    
    ScrollTrigger.create({
      trigger: el,
      scroller: '[data-scroll-container]',
      start: 'top 80%',
      onEnter: () => {
        gsap.to(el, {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: hasDecimal ? { textContent: 0.1 } : { textContent: 1 },
          onUpdate: function() {
            if (hasDecimal) {
              el.textContent = parseFloat(this.targets()[0].textContent).toFixed(1);
            }
          }
        });
      }
    });
  });
  
  // Parallax images
  gsap.utils.toArray('[data-scroll-speed]').forEach(el => {
    const speed = el.dataset.scrollSpeed || 1;
    gsap.to(el, {
      y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.scrollSpeed,
      ease: 'none',
      scrollTrigger: {