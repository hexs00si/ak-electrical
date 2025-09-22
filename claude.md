# claude.md - AK Electricals Website

## Project Overview
**Business:** Premium electrical retail in Mohali, India (serving Tricity region)  
**Founder:** Amit Goyal  
**Goal:** Professional digital showroom to drive foot traffic and generate inquiries  
**Target:** Homeowners, contractors, interior designers

## Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (JavaScript version)
- **Animations:** Framer Motion

## Design System

### Colors (use exact hex codes)
```javascript
// tailwind.config.js theme extension
colors: {
  'primary-blue': '#0D2C54',
  'accent-gold': '#F9A825',
  'neutral-light-grey': '#F8F9FA',
  'text-body': '#333333',
}
```

### Typography
```javascript
fontFamily: {
  sans: ['Lato', 'sans-serif'],     // Default body
  heading: ['Poppins', 'sans-serif'], // Headings only
}
```
- **Headings:** Poppins, Semi-Bold (`font-heading font-semibold`)
- **Body:** Lato, Regular (`font-sans`)
- **Always responsive:** Use `text-lg md:text-xl lg:text-2xl` pattern

### Brand Voice
Professional, trustworthy, modern, premium, customer-focused

## Architecture Pattern

### Data-Component Separation (MANDATORY)
- **Components (.jsx):** Handle UI structure and styling only
- **Data files (.js):** Store all content, text, and configurations
- **Rule:** Never hardcode content in components

```javascript
// Example: /app/data/home.js
export const heroSectionData = {
  headline: "Premium Electrical Solutions for Modern Homes",
  subheadline: "Trusted by contractors across the Tricity region",
  ctaButton: { text: "Explore Products", href: "/products" }
}

// Example: /app/page.jsx (homepage)
import { heroSectionData } from '@/data/home'
const { headline, subheadline, ctaButton } = heroSectionData
```

## File Structure (Next.js App Router)
```
/app
  /components/ui/          # shadcn/ui primitives
  /components/shared/      # Site-wide components (Header, Footer, etc.)
  /data/                   # All content data files
  /lib/                    # Utilities
  page.jsx                 # Homepage
  /about/
    page.jsx
    FounderStory.jsx       # Page-specific components
    CompanyValues.jsx
  /contact/
    page.jsx
    ContactForm.jsx
    ContactDetails.jsx
  /products/
    layout.jsx             # Shared products layout
    page.jsx
    ProductCard.jsx
    FilterSidebar.jsx
    /lighting/page.jsx
    /switches/page.jsx
    /appliances/page.jsx   # Hub page for fans/geysers
```

## Coding Standards

### Component Pattern
```javascript
import { componentData } from '@/data/[page-name]'

const ComponentName = () => {
  const { title, content } = componentData
  
  return (
    <section className="responsive-classes">
      <h2 className="font-heading font-semibold">{title}</h2>
      <p className="font-sans">{content}</p>
    </section>
  )
}
```

### Key Rules
- **Responsive first:** Always use `sm:`, `md:`, `lg:` breakpoints
- **Accessibility:** Semantic HTML, proper alt text, ARIA labels
- **Images:** Always use Next.js `<Image>` component
- **Animations:** Subtle Framer Motion effects only
- **Data imports:** Each component imports only needed data

## Page Requirements

### Homepage (/)
Hero, product categories preview, about preview, testimonials, CTA

### About (/about)
First-person founder story, company values, experience highlights

### Contact (/contact)
Contact details, map, form, FAQ section

### Products (/products/*)
FilterSidebar + ProductGrid pattern (except /appliances which is a hub)

### Appliances Hub (/products/appliances)
Two large cards directing to dedicated fans and geysers pages

## Performance Essentials
- Route-level code splitting (automatic with App Router)
- Component co-location for better lazy loading
- Optimized images with proper sizing
- Minimal JavaScript bundles per route

## SEO Requirements
```javascript
// Each page.jsx needs metadata
export const metadata = {
  title: 'Page Title | AK Electricals - Electrical Solutions Mohali',
  description: 'Page description with location and key products'
}
```

---

**Key Principle:** Maintain data-component separation, use design system colors/fonts, ensure responsive design, and leverage Next.js App Router optimizations.