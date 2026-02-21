# Implementation Plan: Portfolio Modern UI with Animations, Timelines, and Contact Forms

**Branch**: `001-portfolio-animations` | **Date**: 2026-02-21 | **Spec**: [Feature Specification](./spec.md)

---

## Summary

Build a modern, fast-loading portfolio website with smooth scroll-triggered animations, an interactive career timeline, and working contact form. Use **vanilla HTML5, CSS3, and ES6+ JavaScript only**—no frameworks, no build tools. Site must load in under 1 second on 4G, maintain 60 FPS animations, and remain fully functional without JavaScript.

**Key Deliverables**:
- Single-file static HTML portfolio with embedded CSS and JS
- Responsive design: 320px (mobile) to 1440px+ (desktop)
- Scroll-triggered animations with prefers-reduced-motion support
- Interactive career timeline (alternating left-right on desktop, stacked on mobile)
- Working contact form with client-side validation
- Lighthouse score ≥90 (Performance, Accessibility, SEO)

---

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES6+  
**Primary Dependencies**: None (zero external dependencies)  
**Storage**: Form submissions sent to backend API (endpoint TBD)  
**Testing**: Manual cross-browser testing + Lighthouse audit  
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge - last 2 versions)  
**Project Type**: Static website (single-page, single HTML file)  
**Performance Goals**: <1 second load time on 4G, 60 FPS animations, Lighthouse ≥90  
**Constraints**: 
- No frameworks (React, Vue, Angular, Svelte, etc.)
- No build tools (Webpack, Vite, Parcel, etc.)
- No CSS preprocessors (SASS, LESS)
- No npm/Node.js required
- No external JavaScript libraries (jQuery, GSAP, Three.js, etc.)
- **Only HTML, CSS, and vanilla JS files**

**Scale/Scope**: 
- Single portfolio homepage: ~500-800 lines HTML, ~600-800 lines CSS, ~300-400 lines JS
- Timeline: 8-12 entries (education, work, projects)
- Contact form: 4 fields (name, email, subject, message)
- 2-3 responsive breakpoints (mobile, tablet, desktop)

---

## Constitution Check

✅ **Core Principles Alignment**:

| Principle | Compliance | Details |
|-----------|-----------|---------|
| **I. Vanilla Stack Requirement** | ✅ PASS | Zero frameworks; pure HTML5, CSS3, ES6+ JS only |
| **II. Performance First** | ✅ PASS | Target <1s load, 60 FPS, optimized images, minimal HTTP requests |
| **III. Mobile-Responsive Design** | ✅ PASS | Mobile-first approach, 320px+ support, 48px touch targets |
| **IV. Semantic HTML & Accessibility** | ✅ PASS | Proper heading hierarchy, semantic tags, ARIA labels, WCAG 2.1 AA compliance |
| **V. Progressive Enhancement** | ✅ PASS | Core content readable without JS, form accessible without JS, graceful degradation |

✅ **Technology Stack Alignment**:
- HTML5 only ✅
- CSS3 with custom properties ✅
- ES6+ JavaScript ✅
- No build process required ✅
- Static file hosting compatible ✅
- Git + semantic versioning ✅

✅ **Development Workflow Alignment**:
- File organization: `index.html`, `css/style.css`, `js/main.js`, `assets/` ✅
- Code quality: Comments, 2-space indentation, no unused code ✅
- Testing: Manual + Lighthouse audit ✅
- Feature additions maintain <1s load time ✅

**Gate Result**: ✅ **APPROVED** - No violations. All development decisions will align with constitution.

---

## Project Structure

### Documentation

```
specs/001-portfolio-animations/
├── spec.md                    # Feature specification
├── plan.md                    # This file
├── research.md                # Phase 0 output (research findings)
├── data-model.md              # Phase 1 output (content structure)
├── contracts/                 # Phase 1 output (API contracts)
│   └── form-submission.md
└── quickstart.md              # Phase 1 output (getting started guide)
```

### Source Code (Repository Root)

```
.
├── index.html                 # Main portfolio page (HTML + inline/linked CSS/JS)
├── css/
│   ├── style.css              # Core styles (colors, typography, layout)
│   ├── animations.css         # Animation classes and keyframes
│   └── responsive.css         # Media queries for mobile/tablet/desktop
├── js/
│   ├── main.js                # Primary script (scroll animations, form behavior)
│   └── utils.js               # Helper functions (DOM queries, event listeners)
├── assets/
│   ├── images/                # Portfolio images, project thumbnails
│   │   ├── profile-photo.jpg
│   │   ├── projects/
│   │   └── icons/
│   └── fonts/                 # Web fonts (if used)
├── README.md                  # Setup, deployment, customization guide
└── .editorconfig              # Consistent indentation rules
```

**Structure Decision**: Single-page static HTML website with modular CSS and JS. All styling and JavaScript can be inline in HTML or linked as separate files. Chosen approach: **Linked CSS/JS files** for maintainability while keeping deployment simple (copy files to static hosting).

---

## Development Phases

### Phase 0: Research & Clarification *(Est. 1-2 hours)*

**Goal**: Resolve any technical unknowns and finalize design direction.

**Research Tasks**:
1. **Form API Endpoint**: Clarify backend endpoint for contact form submissions
   - Decision: Mock endpoint for development, production endpoint to be configured later
   
2. **Timeline Data**: Determine how timeline entries will be managed
   - Decision: Hard-coded array in JavaScript for MVP; can be fetched from JSON file later
   
3. **Color Palette**: Define modern color scheme aligned with portfolio owner's brand
   - Decision: Create CSS variables for primary colors (research modern portfolio palettes)
   
4. **Fonts**: Select web fonts to balance modern aesthetic with performance
   - Decision: Use system fonts + 1-2 web fonts (Google Fonts or self-hosted) for typography
   
5. **Image Specifications**: Define image sizes and formats for optimal performance
   - Decision: JPG/PNG + WebP fallback, lazy loading for below-fold images

**Output**: `research.md` with all decisions documented

---

### Phase 1: Design & Structure *(Est. 3-4 hours)*

**Goal**: Define data models, API contracts, and implementation quickstart.

#### 1A: Data Model (`data-model.md`)
Define content structure for portfolio, timeline, and form:

```txt
Models to Define:
- Timeline Entry: { date, period, title, organization, description, workType }
- Portfolio Project: { title, description, image, tech[], link }
- Contact Form: { name, email, subject, message, timestamp }
- Animation State: { enabled (bool), prefersReducedMotion (bool) }
```

#### 1B: API Contracts (`contracts/`)
Define form submission endpoint:

```txt
POST /api/contact (or TBD)
Request: { name, email, subject, message }
Response: { success: bool, message, timestamp }
Error: { success: false, errors: {...} }
```

#### 1C: Quickstart Guide (`quickstart.md`)
Developer onboarding:
- How to customize portfolio content
- How to update timeline entries
- How to configure form endpoint
- How to deploy to GitHub Pages/Netlify

**Output**: 
- `data-model.md`
- `contracts/form-submission.md`
- `quickstart.md`

---

### Phase 2: Implementation *(Est. 8-12 hours)*

**Goal**: Build the portfolio site with all features.

**Execution Order** (P1 features first, then P2):

#### Sprint A: Foundation & Hero (2-3 hours)
- [ ] Create HTML structure (header, hero, main, footer, contact section)
- [ ] Set up CSS variables (colors, fonts, spacing, animations)
- [ ] Implement responsive grid system (mobile-first, breakpoints)
- [ ] Build hero section with title, subtitle, CTA button
- [ ] Add navigation bar (sticky/scroll behavior)

#### Sprint B: Timeline Component (2-3 hours)
- [ ] Build timeline HTML structure with sample entries
- [ ] Style timeline: desktop alternating left-right layout
- [ ] Style timeline: mobile single-column layout
- [ ] Add timeline icons and visual connectors
- [ ] Implement timeline entry hover/interaction effects

#### Sprint C: Portfolio Projects Section (1-2 hours)
- [ ] Create project card component (title, image, description, tech tags, link)
- [ ] Build responsive grid: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- [ ] Style cards with modern design (shadows, rounded corners, hover effects)
- [ ] Add image lazy loading with placeholder

#### Sprint D: Animations (Scroll + Interactions) (2-3 hours)
- [ ] Implement scroll-triggered animations (Intersection Observer API)
- [ ] Fade-in animations for hero section on load
- [ ] Staggered animations for project cards (cascade effect)
- [ ] Timeline entry animations on scroll
- [ ] Hover animations for cards and buttons
- [ ] Check `prefers-reduced-motion` and disable animations if needed
- [ ] Verify 60 FPS performance on all animations

#### Sprint E: Contact Form (2 hours)
- [ ] Build form HTML (name, email, subject, message fields)
- [ ] Implement client-side validation (required fields, email format)
- [ ] Style form with focus states and error messages
- [ ] Add form submission handling (fetch API)
- [ ] Implement loading state during submission
- [ ] Display success/error messages after submission
- [ ] Ensure form works without JavaScript (fallback HTML submission)

#### Sprint F: Polish & Optimization (1-2 hours)
- [ ] Image optimization (compress JPG/PNG, generate WebP)
- [ ] Minify CSS and JavaScript (if desired, optional)
- [ ] Run Lighthouse audit (target ≥90 all metrics)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile responsiveness testing (320px, 768px, 1024px, 1440px viewports)
- [ ] Keyboard navigation testing
- [ ] Final content review and corrections

---

## Implementation Tasks Breakdown

### Core Files to Create

| File | Purpose | Est. Lines |
|------|---------|-----------|
| `index.html` | HTML structure for entire site | 300-400 |
| `css/style.css` | Core styles (layout, typography, colors) | 400-500 |
| `css/animations.css` | Animation keyframes and classes | 150-200 |
| `css/responsive.css` | Media queries for responsive design | 200-250 |
| `js/main.js` | Scroll animations, form handling, timeline logic | 300-400 |
| `js/utils.js` | Helper functions (DOM utilities, event management) | 100-150 |
| `README.md` | Setup guide, customization instructions | 100-150 |

### Key Implementation Details

**HTML Structure** (semantic):
```html
<header> - Navigation
<main>
  <section id="hero"> - Introduction with title, subtitle, CTA
  <section id="portfolio"> - Project cards grid
  <section id="experience"> - Timeline of education/work
  <section id="contact"> - Contact form
</main>
<footer> - Copyright, social links
```

**CSS Organization**:
- CSS Variables for theme (colors, fonts, spacing, shadows)
- Flexbox for navigation and footer
- CSS Grid for project cards responsive layout
- Absolute positioning for timeline (desktop left-right alignment)
- Animations via @keyframes (fade, slideUp, scaleUp, etc.)

**JavaScript Features**:
- Intersection Observer for scroll-triggered animations
- Event listeners for form submission
- Form validation logic
- Fetch API for form submission to backend
- Utility functions for DOM manipulation

**Responsive Breakpoints**:
```css
Mobile: 320px - 767px (1 column, full-width)
Tablet: 768px - 1023px (2 columns, 90% width)
Desktop: 1024px - 1439px (3 columns, centered max-width)
Large: 1440px+ (3 columns, max-width 1200px)
```

---

## Testing Strategy

### Phase 2 Testing Checklist

| Category | Tests | Pass Criteria |
|----------|-------|--------------|
| **Load Performance** | Page loads in <1s on 4G (simulated) | Lighthouse Performance ≥90 |
| **Animations** | All scroll animations trigger at correct viewport | 60 FPS, no layout shift, <100ms latency |
| **Timeline** | Entries display correctly; responsive layout | Desktop: alternating, Mobile: stacked |
| **Contact Form** | Validation, submission, success/error messages | 100% form data submitted; error handling works |
| **Responsiveness** | Layout/text/images adapt to 320px, 768px, 1024px, 1440px | All breakpoints tested on real devices/emulators |
| **Accessibility** | Keyboard nav, color contrast, ARIA labels, screen readers | WCAG 2.1 AA compliance, Lighthouse Accessibility ≥90 |
| **Browser Support** | Chrome, Firefox, Safari, Edge latest-2 versions | All features work; animations degrade gracefully |
| **No-JS Fallback** | Navigation, form, content readable without JavaScript | Core content visible; form submits via POST |

### Manual Testing Checklist

```
Desktop Testing (Chrome, Firefox, Safari, Edge):
- [ ] Page loads and renders correctly
- [ ] Hero animations trigger on page load
- [ ] Scroll animations trigger as sections come into viewport
- [ ] Hover effects work on cards, buttons, timeline entries
- [ ] Form validation works; submission succeeds/fails as expected
- [ ] Keyboard navigation (Tab, Enter) works for all interactive elements
- [ ] Print stylesheet looks good (optional)

Mobile Testing (iOS Safari, Chrome on Android):
- [ ] Viewport adapts: text readable, tap targets ≥48px
- [ ] Animations disable if prefers-reduced-motion is set
- [ ] Timeline displays single-column correctly
- [ ] Form is usable and submits correctly
- [ ] Touch interactions (tap, scroll) work smoothly
- [ ] No layout shift during animations

Accessibility Testing:
- [ ] Screen reader (NVDA, JAWS, VoiceOver) reads all content
- [ ] Heading hierarchy is correct (H1, H2, H3...)
- [ ] Color contrast ratios ≥4.5:1 for text
- [ ] Focus order is logical (Tab order)
- [ ] Form labels are associated with inputs
```

---

## Deliverables Summary

### Phase 0 Output
- `research.md` - Form API decision, color palette, fonts, image specs

### Phase 1 Output
- `data-model.md` - Content structure definitions
- `contracts/form-submission.md` - API contract
- `quickstart.md` - Developer onboarding guide

### Phase 2 Output (Final Deliverable)
- `index.html` - Complete portfolio website
- `css/style.css`, `css/animations.css`, `css/responsive.css` - Styling
- `js/main.js`, `js/utils.js` - Functionality
- `assets/images/` - Optimized portfolio images
- `README.md` - Deployment and customization instructions
- **Lighthouse audit report** - Performance ≥90, Accessibility ≥90, SEO ≥90

### Total Estimate: 14-20 hours (1-2 weeks part-time development)

---

## Next Steps

1. **Review & Approve Plan**: Confirm technical approach and timeline
2. **Phase 0 Research**: Run agent to research tech stack decisions and design direction
3. **Phase 1 Design**: Generate data-model.md, contracts, and quickstart
4. **Phase 2 Tasks**: Create actionable development tasks using `/speckit.tasks`
5. **Implementation**: Begin Phase 2 sprints in order (A → F)
6. **Testing & QA**: Run Lighthouse audit and manual tests before launch

**To proceed**, use one of these commands:
- **`/speckit.plan research`** - Launch Phase 0 research agents
- **`/speckit.tasks`** - Break Phase 2 into actionable dev tasks
- **`/speckit.implement`** - Start implementation

---

**Status**: ✅ Plan approved and ready for Phase 0 research  
**Last Updated**: 2026-02-21
