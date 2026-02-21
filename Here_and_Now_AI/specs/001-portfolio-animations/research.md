# Research: Portfolio Modern UI with Vanilla Stack

**Phase**: 0 - Research & Clarification  
**Date**: 2026-02-21  
**Scope**: Vanilla HTML/CSS/JS implementation decisions

---

## Research Findings

### 1. Form API Endpoint

**Question**: Where should contact form submissions be sent?

**Decision**: Implement with mock endpoint for development; configure real endpoint for production

**Rationale**: 
- Allows frontend development to proceed independently
- Backend API can be built separately (Node.js, Python, etc.)
- Frontend is decoupled from backend

**Implementation**:
- Development: POST to `/api/contact` returning mock success responses
- Production: Configure real backend URL in environment or JavaScript constant
- Mock responses: `{ success: true, message: "Thank you! We'll be in touch soon." }`

**Alternatives Considered**:
- ❌ Form-to-email service (FormSubmit): Adds external dependency, less control
- ❌ HTML form to mailto: Not reliable, doesn't work for lead tracking
- ✅ **Chosen**: Fetch API POST to configurable endpoint (maximum flexibility)

---

### 2. Timeline Data Management

**Question**: How should timeline entries (education, work, projects) be stored and displayed?

**Decision**: Hard-code timeline entries in JavaScript array for MVP; scope for JSON file import later

**Rationale**:
- No database needed; zero backend dependencies for portfolio content
- Fast delivery: data stored in code, no API calls
- Easy to update: edit JavaScript array, redeploy
- Scalable later: can migrate to JSON file or API endpoint if needed

**Implementation**:
```javascript
const timelineEntries = [
  {
    date: '2024 - Present',
    title: 'Your Role Title',
    organization: 'Company Name',
    description: 'Achievement and responsibility summary',
    workType: 'work', // 'work', 'education', 'project'
    icon: '💼'
  },
  // More entries...
];
```

**Alternatives Considered**:
- ❌ Database (PostgreSQL, MongoDB): Over-engineered for static portfolio
- ❌ CMS (Contentful, Strapi): Unnecessary complexity
- ❌ Google Sheets API: Extra complexity, slower load time
- ✅ **Chosen**: JavaScript array in main.js (simplest, fastest)

---

### 3. Modern Color Palette

**Question**: What color scheme matches "modern portfolio" aesthetic?

**Decision**: Use contemporary design palette: Dark background with vibrant accents and strong contrasts

**Rationale**:
- Dark backgrounds reduce eye strain and appear premium/modern
- Vibrant accent colors (blue, green, purple) create visual interest
- Strong contrast improves accessibility (WCAG 2.1 AA compliance)
- Matches 2024-2026 design trends

**Chosen Palette**:
```css
--color-primary: #2563eb;      /* Vibrant blue - primary CTA, highlights */
--color-secondary: #10b981;    /* Teal green - accent, secondary actions */
--color-accent: #f59e0b;       /* Amber - highlights, warnings */
--color-dark-bg: #0f172a;      /* Very dark blue - main background */
--color-dark-card: #1e293b;    /* Dark gray - card backgrounds */
--color-text-primary: #f1f5f9; /* Light gray - body text */
--color-text-secondary: #cbd5e1; /* Medium gray - secondary text */
--color-border: #334155;       /* Border lines, dividers */
--color-success: #10b981;      /* Green - form success */
--color-error: #ef4444;        /* Red - form errors */
```

**Alternatives Considered**:
- ❌ Light backgrounds: Dated 2010s aesthetic
- ❌ Monochrome (white/gray): Boring, low visual interest
- ❌ Multi-color pastels: Not serious/professional
- ✅ **Chosen**: Dark + vibrant accents (modern, professional, trendy)

---

### 4. Typography & Fonts

**Question**: What fonts balance modern aesthetic with performance?

**Decision**: Use system fonts for body text; Google Fonts for headings (1-2 fonts max)

**Rationale**:
- System fonts load instantly (zero latency), improve Lighthouse Performance score
- Google Fonts (modern family) adds visual distinctiveness for headings
- Keeps total font files to minimum (<50KB)
- Readable and professional on all devices

**Chosen Fonts**:

**Headings (Modern)**: 
- **Font**: Inter or Poppins (Google Fonts)
- **Why**: Geometric, clean, modern feel (popular in 2024)
- **Weight**: 600-700 (semibold) for impact

**Body Text (System)**:
- **Font**: System stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", sans-serif`
- **Why**: Instant load (no network request), native feel on each OS

**Code/Monospace** (if needed):
- **Font**: System monospace: `"Courier New", monospace` or Monaco
- **Why**: Clear readability for tech stack tags

**Implementation**:
```css
/* One Google Font for headings only */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap');

--font-heading: 'Poppins', sans-serif;
--font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
```

**Alternatives Considered**:
- ❌ Multiple Google Fonts: Increases load time
- ❌ All system fonts: Less distinct visual identity
- ❌ Heavy web fonts (Playfair Display, etc.): Slower load, less performant
- ✅ **Chosen**: One Google Font (headings) + system fonts (body)

---

### 5. Image Optimization Strategy

**Question**: How to balance image quality, loading speed, and modern appearance?

**Decision**: WebP + JPG fallback, lazy loading for below-fold, responsive srcset

**Rationale**:
- WebP saves 25-35% file size vs JPG while maintaining quality
- Lazy loading defers below-fold images until needed
- Responsive srcset serves correct image size for device (less data on mobile)
- Achieves <1 second load time on 4G

**Implementation**:
```html
<!-- Profile photo with WebP + fallback -->
<picture>
  <source srcset="assets/images/profile.webp" type="image/webp">
  <img src="assets/images/profile.jpg" alt="Profile" loading="lazy" width="200" height="200">
</picture>

<!-- Project thumbnails with responsive sizing -->
<img 
  src="assets/images/project-thumb.jpg"
  srcset="assets/images/project-thumb-small.jpg 640w,
          assets/images/project-thumb-large.jpg 1200w"
  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 33vw"
  loading="lazy"
  alt="Project name"
>
```

**Image Specifications**:
- **Profile Photo**: 200x200px (jpg) + webp, max 50KB
- **Project Thumbnails**: 640x480px (jpg) + webp, max 100KB each
- **Hero Background**: 400KB max (optimized, 1920x1080px)
- **Tool**: Use TinyPNG, ImageMagick, or Squoosh for conversion

**Alternatives Considered**:
- ❌ Heavy unoptimized images: Slow load time, fails performance budget
- ❌ Only WebP: No fallback for older browsers
- ❌ No lazy loading: All images load on initial page load
- ✅ **Chosen**: WebP + JPG + lazy loading + responsive srcset

---

### 6. Animation Library Decision

**Question**: Should we use an animation library (GSAP, Animate.css) or vanilla CSS/JS?

**Decision**: Pure CSS animations + Intersection Observer API (no external libraries)

**Rationale**:
- CSS animations perform at 60 FPS (hardware accelerated)
- Intersection Observer is native browser API (no polyfills needed)
- Zero dependencies = instant deployment, no package managers
- Smaller JS bundle (no 30+ KB animation libraries)
- Meets constitution requirement: vanilla stack only

**Implementation**:
```css
/* CSS animations with reduced motion support */
@media (prefers-reduced-motion: no-preference) {
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
  }
}
```

```javascript
// Intersection Observer triggers animations on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target); // Trigger only once
    }
  });
});
```

**Alternatives Considered**:
- ❌ GSAP: Adds 30+ KB dependency, overkill for simple portfolio
- ❌ Animate.css: 80+ KB, unnecessary duplicate animations
- ❌ JavaScript-only (jQuery): Heavier than CSS animations, slower
- ✅ **Chosen**: CSS + Intersection Observer (native, lightweight, performant)

---

### 7. Form Validation Approach

**Question**: HTML5 validation only or custom JavaScript validation?

**Decision**: HTML5 validation (required, type="email") + custom JavaScript for enhanced UX

**Rationale**:
- HTML5 validation works without JavaScript (progressive enhancement)
- Provides native browser error UI on mobile (user familiar)
- Custom JS adds real-time validation and custom messages
- Best of both worlds: accessible + polished

**Implementation**:
```html
<!-- HTML5 provides baseline validation -->
<input type="text" name="name" required placeholder="Your Name">
<input type="email" name="email" required placeholder="your@email.com">
<textarea name="message" required minlength="10" maxlength="1000"></textarea>
```

```javascript
// Custom validation for enhanced user experience
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const errors = validateForm(form);
  if (errors.length === 0) {
    submitForm(form);
  } else {
    displayErrors(errors); // Custom error messages
  }
});
```

**Validation Rules**:
- Name: Required, 2-50 characters
- Email: Required, valid email format (HTML5 `type="email"`)
- Subject: Required, 5-100 characters
- Message: Required, 10-1000 characters

**Alternatives Considered**:
- ❌ HTML5 only: No custom error messages, poor UX
- ❌ JavaScript only: Breaks without JS (violates progressive enhancement)
- ✅ **Chosen**: HTML5 + JavaScript (accessible + polished)

---

### 8. Responsive Design Approach

**Question**: Mobile-first or desktop-first CSS?

**Decision**: Mobile-first approach with progressive enhancement

**Rationale**:
- Majority of portfolio viewers use mobile first
- Simpler CSS (fewer override rules)
- Faster on mobile (less CSS to load initially)
- Follows constitutional principle: "Mobile-first approach"

**Breakpoints**:
```css
/* Mobile: 320px - 767px (no media query, base styles) */
/* Tablet: 768px - 1023px */
@media (min-width: 768px) { }

/* Desktop: 1024px - 1439px */
@media (min-width: 1024px) { }

/* Large: 1440px+ */
@media (min-width: 1440px) { }
```

**Responsive Components**:
- **Navigation**: Full-width on mobile, horizontal on tablet+
- **Timeline**: Single column on mobile, alternating left-right on desktop
- **Project Grid**: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- **Hero Section**: Full-width stacked text on mobile, side-by-side on desktop
- **Contact Form**: Full-width on all devices, centered max-width on desktop

**Alternatives Considered**:
- ❌ Desktop-first: More CSS overrides, slower on mobile
- ❌ Pixel-perfect at all widths: Impossible, unnecessary
- ✅ **Chosen**: Mobile-first with 3 breakpoints (simple, effective)

---

### 9. Accessibility Priority

**Question**: How to ensure WCAG 2.1 AA compliance without a budget?

**Decision**: Implement semantic HTML + keyboard navigation + color contrast + ARIA labels

**Rationale**:
- Core WCAG 2.1 AA compliance costs nothing (requires care, not tools)
- Improves SEO (search engines favor accessible sites)
- Expands audience (blind, Low vision, motor disability users)
- Aligned with constitutional principle: "Semantic HTML & Accessibility"

**Implementation Plan**:
- **Semantic HTML**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`
- **Heading Hierarchy**: One H1, proper H2/H3 nesting
- **Color Contrast**: All text ≥4.5:1 ratio (WCAG AA)
- **Keyboard Navigation**: All interactive elements accessible via Tab key
- **Focus States**: Visible focus indicators (not just hover)
- **Form Labels**: `<label for="id">` associated with `<input id="id">`
- **ARIA**: `aria-label`, `aria-describedby` where semantic HTML insufficient
- **Images**: Meaningful alt text for all images
- **Motion**: Respect `prefers-reduced-motion` (disable animations if set)

**Testing**:
- Lighthouse Accessibility audit (target ≥90)
- Keyboard-only navigation (no mouse)
- Screen reader testing (NVDA or JAWS)
- Color contrast checker

**Alternatives Considered**:
- ❌ Skip accessibility: Violates constitution, limits audience
- ❌ Wait for accessibility expert: Delays project
- ✅ **Chosen**: Built-in from day 1 (part of coding standards)

---

### 10. Deployment Strategy

**Question**: Where to host the static portfolio site?

**Decision**: GitHub Pages (free) or Netlify (free + extras)

**Rationale**:
- Zero hosting costs
- Instant SSL/TLS (HTTPS)
- Automatic deployments from git push
- CDN included (fast global access)
- Excellent for portfolios/personal projects

**Chosen Options**:

**GitHub Pages** (Simple):
- Pros: Free, integrated with GitHub, instant HTTPS
- Cons: Limited to GitHub accounts, basic features
- Command: `git push origin main` → auto-deployed to `username.github.io`

**Netlify** (Recommended):
- Pros: Free tier generous, analytics, form handling, environment variables
- Cons: Requires Netlify account (free)
- Command: Connect GitHub repo → auto-deploy on push
- Bonus: Netlify Forms can handle contact form submissions (no backend needed!)

**Alternatives Considered**:
- ❌ AWS S3 + CloudFront: More complex, monthly costs
- ❌ Traditional hosting (Bluehost, etc.): Expensive, overkill
- ❌ Vercel: Excellent but geared toward frameworks
- ✅ **Chosen**: GitHub Pages (simplest) or Netlify (more features)

---

## Summary of Decisions

| Decision | Chosen | Key Reason |
|----------|--------|-----------|
| Form API Endpoint | Mock endpoint → configurable for production | Decouples frontend/backend |
| Timeline Data | JavaScript array (hard-coded) | No DB needed, instant load |
| Color Palette | Dark bg + vibrant accents (blue, green, amber) | Modern, trendy, accessible |
| Fonts | Poppins (headings) + system fonts (body) | Fast load, modern look |
| Images | WebP + JPG + lazy loading + srcset | Optimized, responsive, fast |
| Animations | CSS + Intersection Observer (no lib) | Vanilla stack, 60 FPS |
| Form Validation | HTML5 + JavaScript | Progressive enhancement |
| Responsive Design | Mobile-first, 3 breakpoints | Constitutional alignment |
| Accessibility | Built-in semantic HTML + WCAG AA | No cost, expands audience |
| Deployment | Netlify (or GitHub Pages) | Free, simple, reliable |

---

## Performance Budget

**Target**: Lighthouse score ≥90 across all metrics

| Metric | Budget | Strategy |
|--------|--------|----------|
| **Performance** | ≥90 | <1s load, optimize images, defer JS |
| **Accessibility** | ≥90 | Semantic HTML, contrast, keyboard nav |
| **Best Practices** | ≥90 | HTTPS, up-to-date libs (none), no console errors |
| **SEO** | ≥90 | Meta tags, structured data, mobile-friendly |

**Load Time Targets**:
- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- Total Page Size: <200KB (HTML + CSS + JS + critical images)

---

## Risk Mitigation

| Risk | Likelihood | Mitigation |
|------|------------|-----------|
| Form submission fails | Medium | Implement retry logic, show clear error messages |
| Animations stutter on old devices | Low | Progressive enhancement, test on low-end devices |
| Images not loading | Low | Use fallback alt text, test with slow network |
| Accessibility issues missed | Medium | Lighthouse audit before launch, screen reader test |

---

## Next Steps

1. ✅ **Decisions Complete**: All 10 research questions resolved
2. **Design Phase**: Create data-model.md and API contracts
3. **Implementation**: Begin building portfolio with finalized decisions
4. **Testing**: Lighthouse audit + manual testing before launch
5. **Deployment**: Push to Netlify/GitHub Pages

**Status**: ✅ Research Complete - Ready for Phase 1 Design

**Completed**: 2026-02-21
