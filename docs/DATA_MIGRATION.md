# Data Migration Plan - Prompt Consultants

**Date:** November 15, 2025 - 04:15 AM
**Source:** https://www.promptconsultants.in/
**Target:** Current GKC-inspired project

---

## 🎯 Business Overview

### Company Information
- **Name:** Prompt Consultants
- **Tagline:** India's leading trader, manufacturer & service provider of Boiler feedpumps
- **Established:** 2014
- **Director:** Mr. Yogesh Prabhakar Deshpande
- **Specialization:** Boiler Feed Pumps, Maintenance & Industrial Services

### Core Business
- Boiler feed pump maintenance & consultancy
- Emergency breakdown services (24/7/365)
- Spare parts supply (KSB, Sulzer, Kirloskar)
- Energy audits & condition monitoring
- Reverse engineering of critical components

---

## 📋 Navigation Structure Comparison

### Current (GKC Architecture)
```
- Home
- About Us
- Expertise
- Projects
- News
- Contact
```

### Required (Prompt Consultants)
```
- Home
- About Us
- Services
  - Maintenance Activity
  - Special Consultancy Services
  - Condition Monitoring
- Spares
- Our Clients
- Media (Gallery/Events)
- CSR
- Career
- Contact Us
```

---

## 📝 Content Migration Map

### 1. Homepage (`app/page.tsx`)

#### Replace:
```
OLD: "Aligning vision and action" (GKC Architecture)
NEW: "India's Leading Boiler Feed Pump Specialists"
```

#### Hero Section:
```typescript
{
  title: "Powering Industrial Excellence Since 2014",
  subtitle: "24/7 Emergency Services • Expert Maintenance • Premium Spares",
  description: "Specialized in boiler feed pumps, condensate extraction pumps, and industrial equipment maintenance for India's largest manufacturing facilities.",
  cta1: "Emergency Support",
  cta2: "View Services"
}
```

#### Stats Section:
```typescript
[
  { number: "24/7/365", label: "Emergency Support" },
  { number: "15+", label: "Major Industrial Clients" },
  { number: "10+", label: "Years of Excellence" },
  { number: "100%", label: "OEM Quality Parts" }
]
```

### 2. About Us Page

#### Company Story:
```
Established in 2014, Prompt Consultants has emerged as India's leading
specialist in boiler feed pump maintenance and industrial equipment services.
Founded by Mr. Yogesh Prabhakar Deshpande, we serve major industrial clients
including Ultra Tech Cement, JSW Steels, and leading sugar manufacturers.
```

#### Team Members:
```typescript
[
  {
    name: "Mr. Yogesh Prabhakar Deshpande",
    role: "Founder & Director",
    image: "/team/director.jpg"
  },
  {
    name: "C. Meganathan",
    role: "Assistant Manager - Sales & Service",
    image: "/team/meganathan.jpg"
  },
  {
    name: "Rahul Rathod",
    role: "Assistant Manager - Sales & Service",
    image: "/team/rahul.jpg"
  },
  {
    name: "Sudip Khalipe",
    role: "Sr. Sales & Service Executive",
    image: "/team/sudip.jpg"
  }
]
```

### 3. Services Section

#### Service Categories:

**A) Emergency Breakdown Maintenance**
```
- 24/7/365 rapid response
- Boiler Feed Pumps (BFP)
- Condensate Extraction Pumps (CEP)
- ID/FD Fans & Blowers
- Critical component replacement
```

**B) Preventive Maintenance**
```
- Annual Maintenance Contracts (AMC)
- Scheduled inspections
- Performance monitoring
- Predictive maintenance programs
```

**C) Special Consultancy Services**
```
- Energy Audit & Conservation
- Vibration Analysis
- Piping Stress Analysis
- Root Cause Analysis
- Performance Evaluation
```

**D) Condition Monitoring**
```
- Data generation & submission
- Equipment health monitoring
- Failure prediction
- Optimization recommendations
```

**E) Spare Parts Management**
```
- OEM quality parts (KSB, Sulzer, Kirloskar)
- ARC Valve components
- Critical spares inventory
- Reverse engineering services
- Refurbishment of worn parts
```

### 4. Equipment/Spares Page

#### Product Categories:
```typescript
{
  "Boiler Feed Pumps": {
    brands: ["KSB Limited", "Sulzer Limited", "Kirloskar Ebara"],
    services: ["Parts supply", "Refurbishment", "Reverse engineering"]
  },
  "Condensate Extraction Pumps": {
    services: ["Emergency repairs", "Spare parts", "Maintenance"]
  },
  "ID/FD Fans & Blowers": {
    services: ["Breakdown service", "AMC", "Parts supply"]
  },
  "ARC Valve Spares": {
    services: ["OEM parts", "Custom fabrication"]
  }
}
```

### 5. Clients Page

#### Major Clients List:
```typescript
[
  { name: "Ultra Tech Cement", logo: "/clients/ultratech.png", industry: "Cement" },
  { name: "JSW Steels", logo: "/clients/jsw.png", industry: "Steel & Metals" },
  { name: "Avadh Sugars", logo: "/clients/avadh.png", industry: "Sugar" },
  { name: "Jamkhandi Sugar Limited", logo: "/clients/jamkhandi.png", industry: "Sugar" },
  { name: "Olam Agro Limited", logo: "/clients/olam.png", industry: "Food Processing" },
  { name: "NSL Sugar Limited", logo: "/clients/nsl.png", industry: "Sugar" },
  { name: "Sterling & Wilson Pvt Ltd", logo: "/clients/sterling.png", industry: "Engineering" },
  { name: "Lokmangal Sugars Group", logo: "/clients/lokmangal.png", industry: "Sugar" },
  { name: "ASR Multi Metals Pvt. Ltd", logo: "/clients/asr.png", industry: "Metals" },
  { name: "Philips Carbon Black Limited", logo: "/clients/philips.png", industry: "Chemicals" },
  { name: "Swamina International Pvt. Ltd", logo: "/clients/swamina.png", industry: "Industrial" },
  { name: "Sojitz Kelanitissa P. Ltd, Colombo", logo: "/clients/sojitz.png", industry: "Power" },
  { name: "National Cement Company, Yemen", logo: "/clients/ncc.png", industry: "Cement" },
  { name: "Vinati Organics Limited", logo: "/clients/vinati.png", industry: "Chemicals" },
  { name: "Walchandnagar Industries Limited", logo: "/clients/walchand.png", industry: "Engineering" }
]
```

### 6. Contact Information

#### Address:
```
Prompt Consultants
Plot no. 52/2, F II Block
Telco Road, Pimpri MIDC
Pune - 411 018
Maharashtra, India
```

#### Contact Details:
```typescript
{
  phone: "(020) 2761 2277",
  mobile: ["+91 9766 622 315", "+91 9145 490 011"],
  email: {
    director: "ypd@promptconsultants.in",
    sales: "sales@promptconsultants.in"
  },
  website: "www.promptconsultants.in"
}
```

---

## 🎨 Design Adjustments

### Color Palette (Keep Industrial Theme)
```css
/* Keep existing tokens but emphasize: */
--color-primary: #003A70          /* Industrial Blue - KEEP */
--color-accent: #FF6B35           /* Engineering Orange - KEEP */

/* These colors work perfectly for industrial/mechanical business */
```

### Typography (Keep Current)
```css
/* Space Grotesk + Inter work well for industrial/technical feel */
--font-heading: 'Space Grotesk'   /* KEEP - Technical aesthetic */
--font-body: 'Inter'              /* KEEP - Clean, readable */
```

### Image Strategy
Replace architecture images with:
- Industrial equipment photos
- Boiler feed pumps
- Manufacturing facilities
- Team at work
- Client facility projects

---

## 📄 Page Structure Changes

### Pages to Create:
```
app/
├── page.tsx                    ✏️ UPDATE - Homepage
├── about-us/
│   └── page.tsx               ✏️ UPDATE - Company & Team
├── services/
│   ├── page.tsx               ✅ CREATE - Services overview
│   ├── maintenance/
│   │   └── page.tsx          ✅ CREATE - Emergency & Preventive
│   ├── consultancy/
│   │   └── page.tsx          ✅ CREATE - Energy Audit, Analysis
│   └── condition-monitoring/
│       └── page.tsx           ✅ CREATE - Monitoring services
├── spares/
│   └── page.tsx               ✅ CREATE - Equipment & Parts
├── clients/
│   └── page.tsx               ✅ CREATE - Client showcase
├── media/
│   └── page.tsx               ✏️ UPDATE - Gallery (rename from projects)
├── csr/
│   └── page.tsx               ✅ CREATE - CSR activities
├── careers/
│   └── page.tsx               ✏️ UPDATE - Job opportunities
└── contact/
    └── page.tsx               ✏️ UPDATE - Contact form
```

### Pages to Remove/Rename:
```
❌ DELETE: /expertise (architecture-specific)
❌ DELETE: /project-sectors (architecture-specific)
❌ DELETE: /news (not on client site)
✏️  RENAME: /sustainability → /csr
```

---

## 🔧 Component Updates

### Navigation Menu
Update `components/site-header.tsx`:
```typescript
const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  {
    name: 'Services',
    href: '/services',
    submenu: [
      { name: 'Maintenance Activity', href: '/services/maintenance' },
      { name: 'Consultancy Services', href: '/services/consultancy' },
      { name: 'Condition Monitoring', href: '/services/condition-monitoring' }
    ]
  },
  { name: 'Spares', href: '/spares' },
  { name: 'Our Clients', href: '/clients' },
  { name: 'Media', href: '/media' },
  { name: 'CSR', href: '/csr' },
  { name: 'Career', href: '/careers' },
  { name: 'Contact', href: '/contact' }
]
```

### Footer
Update `components/site-footer.tsx`:
```typescript
const footerData = {
  company: {
    name: "Prompt Consultants",
    tagline: "India's Leading Boiler Feed Pump Specialists",
    description: "24/7 Emergency Service • Expert Maintenance • Premium Spares"
  },
  contact: {
    address: "Plot no. 52/2, F II Block, Telco Road, Pimpri MIDC, Pune - 411 018",
    phone: "(020) 2761 2277",
    mobile: "+91 9766 622 315",
    email: "sales@promptconsultants.in"
  },
  links: {
    services: [
      "Emergency Maintenance",
      "Preventive Maintenance",
      "Consultancy Services",
      "Spare Parts Supply"
    ],
    quickLinks: [
      "About Us",
      "Our Clients",
      "Careers",
      "CSR"
    ]
  }
}
```

---

## 🖼️ Image Assets Needed

### Priority Images:
```
/public/
├── hero/
│   └── industrial-boiler-plant.jpg         (Hero background)
├── services/
│   ├── emergency-maintenance.jpg
│   ├── preventive-maintenance.jpg
│   ├── consultancy-services.jpg
│   └── spare-parts.jpg
├── equipment/
│   ├── boiler-feed-pump.jpg
│   ├── condensate-pump.jpg
│   └── id-fd-fans.jpg
├── team/
│   ├── director.jpg
│   ├── meganathan.jpg
│   ├── rahul.jpg
│   └── sudip.jpg
├── clients/
│   ├── ultratech-logo.png
│   ├── jsw-logo.png
│   ├── avadh-logo.png
│   └── [... 12 more client logos]
└── facilities/
    ├── pune-office.jpg
    └── workshop.jpg
```

---

## 📊 SEO Updates

### Meta Data:
```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: "Prompt Consultants | Boiler Feed Pump Specialists | Pune, India",
  description: "24/7 emergency boiler feed pump maintenance, spare parts & consultancy services. Serving Ultra Tech Cement, JSW Steels & major industries across India since 2014.",
  keywords: "boiler feed pump, BFP maintenance, industrial pump service, Pune, KSB parts, Sulzer pumps, emergency pump repair, energy audit",
  authors: [{ name: "Prompt Consultants" }],
  openGraph: {
    title: "Prompt Consultants - India's Leading Boiler Feed Pump Specialists",
    description: "Expert maintenance, 24/7 emergency service, premium spare parts",
    url: "https://www.promptconsultants.in",
    type: "website",
    locale: "en_IN"
  }
}
```

---

## ✅ Migration Checklist

### Phase 1: Core Content (Priority)
- [ ] Update site metadata (title, description)
- [ ] Update homepage hero section
- [ ] Update navigation menu
- [ ] Update footer with contact info
- [ ] Update About Us page with team

### Phase 2: Services Pages
- [ ] Create Services overview page
- [ ] Create Maintenance services page
- [ ] Create Consultancy services page
- [ ] Create Condition Monitoring page
- [ ] Create Spares/Equipment page

### Phase 3: Additional Pages
- [ ] Create/Update Clients page
- [ ] Update Media/Gallery page
- [ ] Create CSR page
- [ ] Update Careers page
- [ ] Update Contact page with proper form

### Phase 4: Assets
- [ ] Replace placeholder images
- [ ] Add client logos
- [ ] Add team photos
- [ ] Add equipment photos
- [ ] Add facility photos

### Phase 5: Final Polish
- [ ] Update all internal links
- [ ] Test contact forms
- [ ] Verify all phone/email links
- [ ] SEO optimization
- [ ] Mobile responsiveness check

---

## 🎯 Key Messaging

### Brand Voice:
- **Reliable** - "24/7/365 Emergency Support"
- **Expert** - "10+ Years Specialized Experience"
- **Trusted** - "Serving India's Largest Industries"
- **Professional** - "OEM Quality Parts & Service"

### Unique Selling Points:
1. 24/7 emergency breakdown service
2. Specialized in critical boiler feed pumps
3. OEM parts (KSB, Sulzer, Kirloskar)
4. Serving major industries (Cement, Steel, Sugar)
5. Complete solution (Maintenance + Parts + Consultancy)
6. Reverse engineering capabilities

---

## 📞 Call-to-Actions

### Primary CTAs:
- "Emergency Support" (link to phone)
- "Request Service" (link to contact form)
- "Get Quote" (link to contact form)

### Secondary CTAs:
- "View Our Services"
- "See Our Clients"
- "Download Brochure" (if available)
- "Contact Sales Team"

---

**Migration Start:** [To be scheduled]
**Estimated Time:** 3-4 hours
**Priority:** HIGH - Core business content replacement

