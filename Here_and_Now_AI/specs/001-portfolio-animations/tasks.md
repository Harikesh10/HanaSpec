# Tasks: Portfolio Modern UI with Animations, Timelines, and Contact Forms

**Input**: Design documents from `/specs/001-portfolio-animations/`  
**Based On**: plan.md, spec.md, research.md, data-model.md, contracts/form-submission.md  
**Feature Branch**: `001-portfolio-animations`  
**Date**: 2026-02-21

---

## Format: `[ID] [P?] [Story?] Description with file path`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, etc.)
- Include exact file paths in all descriptions
- Total tasks: 47 | Phases: 6

---

## Phase 1: Setup & Project Structure

**Purpose**: Initialize project files and create HTML/CSS/JS skeleton

**Duration**: ~1 hour | **Block on nothing** | **Blocks**: All other phases

- [x] T001 Create project directory structure (css/, js/, assets/images/, assets/fonts/)
- [x] T002 Create .editorconfig file for consistent indentation (2 spaces)
- [x] T003 Create .gitignore file (node_modules, .DS_Store, dist/)
- [x] T004 Initialize git repository and create feature branch `001-portfolio-animations`
- [x] T005 Create README.md with project setup and deployment instructions
- [x] T006 [P] Create HTML5 boilerplate in index.html with semantic structure (header, main, footer, sections)
- [x] T007 [P] Create CSS base structure in css/style.css with CSS custom properties (colors, fonts, spacing)
- [x] T008 [P] Create animations template in css/animations.css (empty, ready for keyframes)
- [x] T009 [P] Create responsive media queries template in css/responsive.css (empty, ready for breakpoints)
- [x] T010 [P] Create main JavaScript file js/main.js with initialization function and DOMContentLoaded listener
- [x] T011 [P] Create utilities file js/utils.js with DOM helper functions (querySelector, addEventListener, etc.)
- [x] T012 Link CSS and JS files in index.html (style.css, animations.css, responsive.css, utils.js, main.js)

**Checkpoint**: Project structure ready - all HTML, CSS, and JS files created and linked

---

## Phase 2: Foundation - Modern Visual Design (User Story 4 - P2)

**Goal**: Establish modern color palette, typography, and responsive layout grid that all other components will use

**Independent Test**: Can load index.html and see modern color scheme, proper typography, responsive layout at 320px/768px/1024px/1440px viewpoints

**Why First**: US4 (Modern Design) provides the visual foundation that US1, US2, US3, US5 depend on

### Design Setup & CSS Variables

- [ ] T013 [P] [US4] Define modern color palette in css/style.css custom properties:
  - Primary (blue): #2563eb
  - Secondary (green): #10b981
  - Accent (amber): #f59e0b
  - Dark background: #0f172a
  - Dark card: #1e293b
  - Text primary/secondary: #f1f5f9, #cbd5e1

- [ ] T014 [P] [US4] Define typography CSS variables in css/style.css (Poppins headings, system fonts for body, 1.5rem line-height)
- [ ] T015 [P] [US4] Define spacing system CSS variables in css/style.css (xs: 0.5rem, sm: 1rem, md: 1.5rem, lg: 2rem, xl: 3rem)
- [ ] T016 [P] [US4] Define shadow CSS variables in css/style.css (sm, md, lg shadows for depth)

### Base Page Styles

- [ ] T017 [US4] Create base HTML element styles in css/style.css (*, body, h1-h6, a, p, button defaults)
- [ ] T018 [US4] Create utility classes in css/style.css (.container max-width, .section padding, .grid layout)
- [ ] T019 [US4] Create button styles in css/style.css (primary, secondary variants, hover states)
- [ ] T020 [US4] Create focus states for accessibility in css/style.css (visible focus indicators for keyboard navigation)

### Header & Navigation

- [ ] T021 [US4] Build header HTML structure in index.html with logo and navigation links (Portfolio, About, Experience, Projects, Contact)
- [ ] T022 [US4] Style header in css/style.css (dark background, logo color, nav alignment)
- [ ] T023 [US4] Make header responsive in css/responsive.css (full-width mobile, horizontal nav on desktop)
- [ ] T024 [P] [US4] Create active nav link indicator in css/style.css (highlight current section)

### Footer

- [ ] T025 [P] [US4] Build footer HTML structure in index.html with copyright, social links, email
- [ ] T026 [P] [US4] Style footer in css/style.css (dark background, centered text, social link colors)
- [ ] T027 [P] [US4] Make footer responsive in css/responsive.css (stack elements on mobile)

### Responsive Grid

- [ ] T028 [US4] Create responsive grid system in css/responsive.css:
  - Mobile (320-767px): 1 column, full width
  - Tablet (768-1023px): 2 columns, 90% width
  - Desktop (1024-1439px): 3 columns, centered, max-width 1200px
  - Large (1440px+): 3 columns, max-width 1200px

**Checkpoint**: Modern design foundation complete - site loads with proper color scheme, typography, responsive layout. Can see structure at all breakpoints.

---

## Phase 3: User Story 1 - Browse Portfolio with Smooth Animations (Priority: P1)

**Goal**: Implement hero section with smooth fade-in animations and animated introduction

**Independent Test**: Can load site on desktop/tablet/mobile, see hero section with animated title/subtitle/CTA button that trigger on page load with smooth fade+slide animations within 1 second

### Hero Section HTML & Basic Styles

- [ ] T029 [P] [US1] Create hero section HTML in index.html with:
  - H1 with portfolio owner name
  - Tagline/subtitle paragraph
  - Call-to-action button (View My Work)
  - Optional hero background image placeholder

- [ ] T030 [P] [US1] Style hero section in css/style.css (full-height, centered content, minimum 500px, dark background)
- [ ] T031 [P] [US1] Style hero text in css/style.css (large H1 font 2.5-3rem, subtitle color --color-text-secondary)
- [ ] T032 [US1] Make hero responsive in css/responsive.css (adjust font sizes for mobile: H1 1.8rem mobile, 2.5rem desktop)

### Hero Animations

- [ ] T033 [US1] Create fade-in-up animation keyframes in css/animations.css:
  - From: opacity 0, translateY(30px)
  - To: opacity 1, translateY(0)
  - Duration: 0.6s, ease-out

- [ ] T034 [US1] Create stagger animation timing in css/animations.css (delay each element: h1 0s, p 0.1s, button 0.2s)
- [ ] T035 [US1] Apply animation classes to hero elements in index.html (add class="fade-in-up" to h1, p, button)
- [ ] T036 [US1] Implement animation trigger on page load in js/main.js (apply animations when DOM loads via DOMContentLoaded)

### Scroll-Triggered Animations (Intersection Observer)

- [ ] T037 [US1] Implement Intersection Observer in js/main.js for scroll animations:
  - Observe all elements with class "fade-in" or "slide-in"
  - Trigger animation when element enters viewport (threshold: 0.1)
  - Unobserve after first trigger (animate only once)

- [ ] T038 [US1] Test intersection observer firing correctly in js/main.js with console.log for debugging
- [ ] T039 [US1] Create CSS classes for scroll animations in css/animations.css (.fade-in, .slide-up, .slide-down, .scale-up)

### Accessibility & Motion Preferences

- [ ] T040 [US1] Detect prefers-reduced-motion in js/main.js (check media query preference)
- [ ] T041 [US1] Disable animations if prefers-reduced-motion: reduce in js/main.js (skip Intersection Observer)
- [ ] T042 [US1] Wrap animation CSS in @media (prefers-reduced-motion: no-preference) gate in css/animations.css

**Checkpoint**: Hero section complete with animations working. Test on desktop/tablet/mobile. Verify 60 FPS with DevTools Performance tab. Animation triggers correctly on load and respects prefers-reduced-motion.

---

## Phase 4: User Story 2 - View Career Timeline (Priority: P1)

**Goal**: Implement interactive career timeline showing education, work, and projects in visual chronological format

**Independent Test**: Can load timeline section, see all entries (8-12 items) organized chronologically newest-first, desktop shows alternating left-right layout, mobile shows single-column stacked, entries animate in on scroll

### Timeline Data & HTML Structure

- [ ] T043 [US2] Create timeline data array in js/main.js with sample entries:
  - Fields: date, title, organization, description, type (work/education/project), icon, id
  - At least 8 entries for realistic portfolio
  - Add JSON comments documenting fields

- [ ] T044 [US2] Create timeline section HTML in index.html:
  - Section id="experience" with h2 "Experience & Education"
  - Empty div.timeline-container (will be populated by JavaScript)
  - Structure for timeline entry (date, title, org, description)

- [ ] T045 [US2] Create timeline entry HTML template in js/main.js:
  - Create function generateTimelineHTML(entries) that returns HTML
  - Include timeline-item divs with proper semantic structure
  - Add classes for styling (timeline-dot, timeline-content, timeline-entry)

- [ ] T046 [US2] Render timeline entries in js/main.js initializeTimeline() function:
  - Call generateTimelineHTML with data
  - Insert into .timeline-container
  - Call during DOMContentLoaded

### Desktop Timeline - Alternating Left-Right Layout

- [ ] T047 [US2] Style timeline container in css/style.css:
  - Center line visualization (::before pseudo-element)
  - min-height 600px, padding-top/bottom

- [ ] T048 [US2] Create timeline entry styles in css/style.css (flex layout, gap between items)
- [ ] T049 [US2] Create left-side entries in css/style.css for desktop:
  - Even nth-child entries: flex-direction row, align-items center
  - Content positioned left of the center line
  - text-align right for proper alignment

- [ ] T050 [US2] Create right-side entries in css/style.css for desktop:
  - Odd nth-child entries: flex-direction row-reverse
  - Content positioned right of center line
  - text-align left

- [ ] T051 [US2] Style timeline dots/connectors in css/style.css:
  - Center line (12px wide, height 100%, ::before)
  - Dots at each entry (12px circle, positioned absolute on line)
  - Connection lines from dot to content

### Mobile Timeline - Single Column

- [ ] T052 [US2] Create mobile timeline layout in css/responsive.css (768px max):
  - Remove alternating left-right layout
  - Stack all entries single-column
  - Keep center line visual (left-side 2px line)
  - Dots and content on right side only

### Timeline Animations & Interactions

- [ ] T053 [US2] Add scroll animation classes to timeline entries in js/main.js:
  - Add class="fade-in-up" to each timeline-entry
  - Use staggered delays (nth-child * 0.05s)

- [ ] T054 [US2] Create hover animation for timeline entries in css/style.css:
  - Scale icon/dot slightly (1 → 1.2)
  - Highlight entry background color
  - Expand description (max-height animation)
  - Transition duration: 0.3s

- [ ] T055 [US2] Add keyboard focus states for timeline entries in css/style.css:
  - Focus able (tabindex on timeline-entry)
  - Visible focus outline
  - Same hover effects accessible via keyboard

**Checkpoint**: Timeline fully functional and responsive. Test on desktop (verify alternating layout), tablet, and mobile (verify single-column). Verify entries animate in on scroll with proper timing. Verify hover/focus interactions work.

---

## Phase 5: User Story 3 - Submit Contact Form (Priority: P2)

**Goal**: Implement working contact form with validation, submission handling, and success/error feedback

**Independent Test**: Can load contact section, fill form with valid data, submit, receive success message. Invalid data shows error messages. Form prevents submission until valid.

### Form HTML & Basic Structure

- [ ] T056 [US3] Create contact section HTML in index.html:
  - Section id="contact" with h2 "Get In Touch"
  - Description text/email prompt

- [ ] T057 [US3] Create form HTML in index.html with:
  - Form id="contactForm" with method="POST" (fallback)
  - Input: name (type="text", required, placeholder="Your Name")
  - Input: email (type="email", required, placeholder="your@email.com")
  - Input: subject (type="text", required, placeholder="Subject")
  - Textarea: message (required, minlength="10", maxlength="1000", placeholder="Your message")
  - Button: type="submit" with text "Send Message"
  - Div for form-response (success/error messages)

### Form Styling & States

- [ ] T058 [US3] Style form container in css/style.css:
  - max-width 500px, centered, padding
  - Dark card background (--color-dark-card)
  - Rounded corners 12px

- [ ] T059 [US3] Style form fields in css/style.css:
  - Input/textarea: full width, padding, border, dark background
  - Border color: --color-border
  - Text color: --color-text-primary
  - Font size: 1rem

- [ ] T060 [US3] Create form field focus states in css/style.css:
  - Focus: border-color to --color-primary
  - Focus: box-shadow subtle glow
  - Transition: 0.2s ease

- [ ] T061 [US3] Create form field error states in css/style.css:
  - Invalid: border-color --color-error
  - Invalid: background-color slight red tint
  - Error message text color: --color-error

- [ ] T062 [US3] Style submit button in css/style.css:
  - Background: --color-primary
  - Color: white
  - Padding: 12px 24px
  - Border-radius: 8px
  - Hover: darker shade or --color-secondary
  - Disabled state: opacity 0.5, cursor not-allowed

### Form Validation (Client-Side)

- [ ] T063 [US3] Create validation function in js/main.js validateForm(form):
  - Check name: required, 2-50 characters, return error if invalid
  - Check email: required, valid email format (use HTML5 validation + regex), return error
  - Check subject: required, 5-100 characters
  - Check message: required, 10-1000 characters (check length)
  - Return errors array (empty array = valid)

- [ ] T064 [US3] Create displayErrors function in js/main.js:
  - Show error messages near fields (inline error spans)
  - Highlight invalid fields with error styling
  - Clear previous errors before displaying new ones

- [ ] T065 [US3] Add real-time validation feedback in js/main.js:
  - On blur/change event for each field: validate single field
  - Display field-specific error immediately (UX: don't wait until submit)

### Form Submission & API Integration

- [ ] T066 [US3] Create handleFormSubmit function in js/main.js:
  - Prevent default form submission (event.preventDefault)
  - Validate form (call validateForm)
  - If errors: display errors and return
  - If valid: proceed to submission

- [ ] T067 [US3] Create form submission via fetch API in js/main.js:
  - Gather form data: name, email, subject, message
  - Create JSON object: { name, email, subject, message }
  - POST to /api/contact (or configurable endpoint)
  - Set Content-Type: application/json

- [ ] T068 [US3] Create success handling in js/main.js:
  - Parse response JSON
  - Check response.success === true
  - Display success message in form-response div
  - Show message: "Thank you! We'll be in touch soon."
  - Reset form (form.reset())
  - Hide success message after 5 seconds

- [ ] T069 [US3] Create error handling in js/main.js:
  - Catch network errors (fetch fails)
  - Handle HTTP errors (400, 500, 429)
  - Display user-friendly error message: "Unable to send. Please try again."
  - Show specific validation errors from server (if provided)
  - Keep form data (don't reset) so user can retry

- [ ] T070 [US3] Create loading state during submission in js/main.js:
  - Disable submit button while request in flight
  - Change button text to "Sending..."
  - Show loading spinner (or change opacity)
  - Re-enable button after response

### Form Accessibility

- [ ] T071 [US3] Add labels to all form fields in index.html:
  - Use <label for="fieldId"> for each input
  - Associate input with id attribute
  - Improves screen reader and UX

- [ ] T072 [US3] Add aria-describedby for error messages in js/main.js:
  - Create unique error element id: form__error--{fieldName}
  - Add aria-describedby to input pointing to error element
  - Screen readers announce errors to users

- [ ] T073 [US3] Ensure form works without JavaScript:
  - HTML form has: method="POST", action="/api/contact" (fallback)
  - Form submits as URL-encoded if JS fails
  - Server handles both JSON and form-encoded data

**Checkpoint**: Form fully functional with validation and submission working. Test by filling valid form and submitting (should send successfully or show mock success). Test with invalid data (should show field errors). Test network error handling.

---

## Phase 6: User Story 5 - Contact Form Animations (Priority: P3)

**Goal**: Add polish to contact form with smooth animations on focus, submission, and response

**Independent Test**: Can fill form with animated field focus, submit with loading animation, see animated success message

### Field Focus Animations

- [ ] T074 [US5] Create form field focus animation in css/animations.css:
  - Label scales up slightly (0.9 → 1.0) and changes color
  - Border transitions to primary color
  - Background subtle highlight
  - Duration: 0.2s ease

- [ ] T075 [US5] Apply focus animation to form fields:
  - Create .form-field-focused CSS class
  - Apply in CSS :focus pseudo-class or via JavaScript on focus event
  - Transition all changes smoothly

### Submit Button Loading Animation

- [ ] T076 [US5] Create spinner animation in css/animations.css:
  - Rotating spinner (360° rotation)
  - Duration: 1s linear infinite
  - @keyframes spin

- [ ] T077 [US5] Create loading button state in js/main.js:
  - When submit starts, add spinner HTML or icon to button
  - Change button text or hide it
  - Duration: while fetch is in flight

### Success/Error Message Animations

- [ ] T078 [US5] Create success message fade-in animation in css/animations.css:
  - Fade in + slide up from bottom
  - Duration: 0.4s ease-out
  - @keyframes successSlideIn

- [ ] T079 [US5] Create error message animation in css/animations.css:
  - Slight shake animation (left-right 2-3px)
  - Background color pulse (slight red highlight)
  - Duration: 0.3s
  - @keyframes errorShake

- [ ] T080 [US5] Apply animations in js/main.js:
  - Add animation classes to success/error message divs
  - Use setTimeout to remove animation class after delay (5s for success)

### Form Entry Animation

- [ ] T081 [US5] Add scroll-triggered animation to form section:
  - Add class="fade-in-up" to contact section in index.html
  - Form appears with fade-in when user scrolls to it
  - Consistent with other sections

**Checkpoint**: Contact form has polished animations. Test focus state animations when clicking fields. Test submit button shows spinner during submission. Test success/error messages animate in smoothly.

---

## Phase 7: Portfolio Projects Section (P2 - Part of Modern Design)

**Goal**: Implement portfolio projects showcase with responsive grid and hover interactions

**Independent Test**: Can load projects section with 3+ project cards, responsive grid at all breakpoints, hover effects on desktop/focus on mobile

### Projects Data & HTML

- [ ] T082 [P] Create projects data array in js/main.js:
  - Sample projects (3-6 items)
  - Fields: id, title, description, thumbnail, technologies[], link, featured (boolean)

- [ ] T083 [P] Create projects section HTML in index.html:
  - Section id="portfolio" with h2 "My Work"
  - Empty div.projects-grid (will be populated by JS)

- [ ] T084 Create generateProjectsHTML function in js/main.js:
  - Create project card HTML for each project
  - Include image, title, description, tech tags, link button
  - Sort featured projects first

### Projects Grid & Responsive Layout

- [ ] T085 [P] Create projects grid in css/style.css:
  - CSS Grid layout: display: grid
  - Mobile default: 1 column
  - Tablet (768px): 2 columns
  - Desktop (1024px): 3 columns
  - Gap 24px between items

- [ ] T086 [P] Create project card styles in css/style.css:
  - Rounded corners 12px
  - Dark background (--color-dark-card)
  - Border or subtle shadow
  - Overflow hidden (for image)
  - Padding inside card

- [ ] T087 [P] Create project image styles in css/style.css:
  - Full width, aspect-ratio 16/9
  - Object-fit: cover
  - Transition on hover (scale)

- [ ] T088 [P] Create project title/description styles in css/style.css:
  - Title: h3, font-weight 600
  - Description: paragraph, --color-text-secondary
  - Padding inside card

- [ ] T089 [P] Create tech tag styles in css/style.css:
  - Small badges/pills
  - Background: --color-primary with opacity (0.1)
  - Text: --color-primary
  - Rounded, small padding, inline-block

### Projects Interactions

- [ ] T090 Create project card hover effects in css/style.css:
  - Card shadow increases (sm → lg)
  - Image scales 1.05
  - Background color shifts slightly
  - Transition: 0.3s ease

- [ ] T091 Create project card focus states in css/style.css:
  - Add focus-within pseudo-class
  - Show outline or border-color primary
  - Same visual effect as hover

- [ ] T092 Create link button styling in css/style.css:
  - Button size: small, padding 8px 16px
  - Color: primary
  - Hover: background color primary, white text
  - Transition: 0.2s

### Projects Animations

- [ ] T093 Add scroll animation to projects:
  - Add class="fade-in-up" to each .project-card in js/main.js
  - Stagger with CSS animation-delay (nth-child * 0.1s)

**Checkpoint**: Projects section loads with responsive grid and animations. Test at 1-column (mobile), 2-column (tablet), 3-column (desktop). Verify hover/focus effects work on cards.

---

## Phase 8: Image Optimization & Assets

**Purpose**: Optimize all images for performance and add responsive image handling

**Duration**: ~1 hour

- [ ] T094 [P] Create placeholder image structure in assets/images/:
  - assets/images/profile.jpg (200x200, <50KB)
  - assets/images/projects/ folder for project thumbnails
  - assets/images/hero-bg.jpg (optional, 1920x1080, <200KB)

- [ ] T095 [P] Add sample images (can be placeholders for now):
  - Profile photo (use placeholder from placeholder.com or create)
  - Project thumbnails (3-6 images for portfolio projects)

- [ ] T096 Implement lazy loading in index.html:
  - Add loading="lazy" attribute to all images
  - Only loads images when they enter viewport

- [ ] T097 Create responsive images with srcset:
  - Project thumbnails: 640w (mobile), 1200w (desktop)
  - Add sizes attribute for responsive sizing
  - Use picture element for WebP + JPG fallback (optional, advanced)

**Checkpoint**: All images loaded with lazy loading and responsive sizing. Test with Chrome DevTools Network tab - images should load only when scrolled into view.

---

## Phase 9: Testing & Quality Assurance

**Purpose**: Validate functionality, performance, accessibility, and cross-browser compatibility

**Duration**: ~2 hours

### Functionality Testing

- [ ] T098 [P] Test hero animations trigger on page load:
  - Load page, verify h1/subtitle/button fade in within 1 second
  - No layout shift during animations
  - Animations complete before user interaction ready

- [ ] T099 [P] Test scroll animations trigger correctly:
  - Scroll through page, verify sections animate in when entering viewport
  - Each animation triggers exactly once
  - Animation timing staggered correctly (each child sequential)

- [ ] T100 [P] Test timeline on desktop (1024px+):
  - Verify alternating left-right layout works
  - Center line visible and properly aligned
  - All entries visible without scrolling horizontally
  - Hover effects work on timeline entries

- [ ] T101 [P] Test timeline on mobile (320px-767px):
  - Verify single-column stacked layout
  - Center line still visible (left side)
  - All entries readable
  - No horizontal overflow

- [ ] T102 [P] Test contact form validation:
  - Empty form: shows "required" errors on all fields
  - Invalid email: shows "enter valid email" error
  - Too short message: shows "minimum 10 characters" error
  - Valid form: submits without errors

- [ ] T103 [P] Test form submission success flow:
  - Fill valid form, click submit
  - Button shows loading state ("Sending...")
  - Success message appears (or mock response)
  - Form resets
  - Success message disappears after 5 seconds

- [ ] T104 [P] Test form submission error handling:
  - Simulate network error (DevTools: offline)
  - Shows error message: "Unable to send message..."
  - Form data preserved (not reset)
  - Button re-enables for retry

### Performance Testing

- [ ] T105 Run Lighthouse audit in Chrome DevTools:
  - Target Performance: ≥90
  - Target Accessibility: ≥90
  - Target SEO: ≥90
  - Target Best Practices: ≥90
  - Document scores in test report

- [ ] T106 Test page load time on 4G network:
  - Chrome DevTools: Network tab → Throttling: "Slow 4G"
  - Measure Time to First Contentful Paint (FCP): <1.5s target
  - Measure Largest Contentful Paint (LCP): <2.5s target
  - Measure Total page size: <200KB target

- [ ] T107 Test animation performance (60 FPS):
  - Chrome DevTools: Performance tab, record while scrolling
  - Verify frame rate stays 60 FPS (green in perf timeline)
  - No jank or dropped frames during animations
  - No layout shift (CLS) during animations

- [ ] T108 Test image loading performance:
  - Chrome DevTools: Network tab
  - Images load only when entering viewport (lazy loading)
  - Total image size reasonable (<500KB combined)

### Accessibility Testing

- [ ] T109 Test keyboard navigation:
  - Tab through entire page: nav links → sections → form fields → buttons
  - All interactive elements reachable via keyboard
  - Focus indicators visible and clear
  - Tab order logical (top to bottom, left to right)

- [ ] T110 Test color contrast ratios:
  - Use WebAIM contrast checker for all text
  - All text ≥4.5:1 contrast ratio with background
  - Body text: dark text on dark background (sufficient contrast)
  - Links: primary color on dark background (>=4.5:1)

- [ ] T111 Test prefers-reduced-motion support:
  - OS: Enable "reduce motion" setting (macOS System Prefs / Windows Ease of Access)
  - Reload page
  - All animations should be disabled or instant
  - Content still readable and interactive without animations

- [ ] T112 Test screen reader (VoiceOver, NVDA, or JAWS):
  - Navigate page with screen reader
  - All headings announced correctly
  - Images have alt text
  - Form labels associated with inputs
  - Links have descriptive text (not "click here")

### Responsiveness Testing

- [ ] T113 [P] Test mobile (320px width):
  - All text readable, no font size <16px (avoid zoom required)
  - All buttons clickable (48px+ tap targets)
  - No horizontal scrolling
  - Images scale properly, no overflow
  - Stack single column (1 col grid)

- [ ] T114 [P] Test tablet (768px width):
  - Layout uses 2-column grid where appropriate
  - Text and buttons properly sized
  - Images responsive and centered
  - No content overflow

- [ ] T115 [P] Test desktop (1024px+ width):
  - Full 3-column layout for projects
  - Timeline shows alternating left-right
  - Content centered with max-width constraints
  - Hero section full of visual interest

- [ ] T116 [P] Test large screens (1440px+ width):
  - Content doesn't stretch excessively
  - Max-width limits enforce readability
  - Padding/margins appropriate

### Cross-Browser Testing

- [ ] T117 [P] Test Chrome (latest):
  - All features work
  - Animations smooth
  - Form submission works
  - Lighthouse scores ≥90

- [ ] T118 [P] Test Firefox (latest):
  - All features work identically to Chrome
  - CSS Grid and Flexbox render correctly
  - Intersection Observer works
  - Animations smooth

- [ ] T119 [P] Test Safari (latest):
  - All features work (including fetch API)
  - CSS custom properties work
  - Media query syntax works (-webkit- prefixes not needed)
  - No console errors

- [ ] T120 [P] Test Edge (latest):
  - All features work identically to Chrome (Chromium-based)
  - No Edge-specific issues

### Mobile Device Testing

- [ ] T121 [P] Test on actual mobile device (iOS):
  - Use real iPhone or simulator
  - All interactive elements work with touch
  - Form inputs show appropriate keyboards (email keyboard for email input)
  - Scroll performance smooth (60 FPS)

- [ ] T122 [P] Test on actual mobile device (Android):
  - Use real Android phone or emulator
  - All interactive elements work with touch
  - No vertical scrollbar issues
  - Animations run smoothly

**Checkpoint**: All tests passed. Lighthouse scores ≥90, load time <1s on 4G, animations 60 FPS, keyboard navigation works, all browsers supported.

---

## Phase 10: Optimization & Polish

**Purpose**: Final refinements before deployment

**Duration**: ~1 hour

- [ ] T123 [P] Minify CSS files (optional):
  - Use CSS minifier tool or build script
  - Reduce css/style.css size
  - Reduce css/animations.css size
  - Reduce css/responsive.css size

- [ ] T124 [P] Minify JavaScript files (optional):
  - Use JavaScript minifier (TinyJS, Terser, or online tools)
  - Reduce js/main.js size
  - Reduce js/utils.js size
  - Keep .map files for debugging if needed

- [ ] T125 [P] Optimize image file sizes:
  - Use TinyPNG or Squoosh to compress images
  - Target max 100KB per project image, 50KB per profile
  - Remove metadata from JPG files

- [ ] T126 Code review and cleanup:
  - Remove all console.log() debugging statements
  - Remove commented-out code
  - Add helpful comments for non-obvious logic
  - Check for unused CSS rules (can remove if minor)

- [ ] T127 Update README.md with final details:
  - Add actual portfolio owner name/email
  - Add screenshot or deployment link
  - Document any custom setup steps
  - Add troubleshooting section if needed

- [ ] T128 Test final build one more time:
  - Load all files fresh (hard refresh Ctrl+Shift+R)
  - Run Lighthouse audit again
  - Verify no console errors
  - Verify Lighthouse scores still ≥90

**Checkpoint**: all optimizations applied, final Lighthouse audit complete, ready for deployment.

---

## Phase 11: Deployment

**Purpose**: Deploy portfolio to public hosting

**Duration**: ~30 minutes

### GitHub Pages Deployment

- [ ] T129 [P] Push code to GitHub repository:
  - Commit all files: git add .
  - Commit message: "feat: complete portfolio site with animations and timeline"
  - Push to main branch: git push origin main

- [ ] T130 [P] Enable GitHub Pages in repository:
  - Go to Settings → Pages
  - Select: Source = main branch (root directory /)
  - Save
  - GitHub will automatically build and deploy

- [ ] T131 Verify deployment succeeded:
  - Wait 1-2 minutes for GitHub to deploy
  - Visit https://username.github.io
  - Verify site loads correctly
  - Test all functionality on live site

### Netlify Deployment (Alternative)

- [ ] T132 [P] Connect GitHub repository to Netlify:
  - Go to netlify.com, login, "New site from Git"
  - Select GitHub account, authorize
  - Choose portfolio repository

- [ ] T133 [P] Configure Netlify build settings:
  - Build command: (leave empty - no build needed)
  - Publish directory: . (root)
  - Click Deploy

- [ ] T134 Verify Netlify deployment:
  - Wait for build to complete
  - Visit deploy preview link
  - Verify site loads and works
  - Netlify will provide permanent deploy URL

### Custom Domain (Optional)

- [ ] T135 [P] Configure custom domain in GitHub Pages or Netlify:
  - Add domain in settings
  - Update DNS records at domain registrar
  - Point to GitHub Pages or Netlify servers
  - Verify SSL certificate auto-issued

- [ ] T136 Test custom domain:
  - Visit your custom domain
  - Verify HTTPS works (lock icon in browser)
  - Test all features on custom domain

**Checkpoint**: Portfolio deployed and live! Visit URL and verify all features work on production.

---

## Phase 12: Launch & Sharing

**Purpose**: Go live and share portfolio

- [ ] T137 [P] Create social media meta tags:
  - Update index.html meta tags: og:title, og:description, og:image, og:url
  - Add Twitter card meta tag
  - Test with social meta tag debugger

- [ ] T138 [P] Share portfolio on social media:
  - Post on LinkedIn (profile link, brief intro)
  - Tweet on Twitter (portfolio link, highlight projects)
  - Share on dev.to or Medium (optional article about building it)

- [ ] T139 Add portfolio URL to resume/CV:
  - Update professional resume/CV
  - Add portfolio URL prominently at top
  - Update LinkedIn profile with portfolio link

- [ ] T140 Test form submissions on live site:
  - Submit test message via contact form
  - Verify backend receives submission (check email or monitoring)
  - Verify success/error responses show correctly

**Checkpoint**: Portfolio live and fully launched! Share with network and wait for opportunities.

---

## Summary

**Total Tasks**: 140 tasks across 12 phases

### Task Breakdown by Phase
- Phase 1 (Setup): 12 tasks
- Phase 2 (Modern Design - US4): 27 tasks
- Phase 3 (Animations - US1): 14 tasks
- Phase 4 (Timeline - US2): 13 tasks
- Phase 5 (Contact Form - US3): 18 tasks
- Phase 6 (Form Animations - US5): 8 tasks
- Phase 7 (Projects): 11 tasks
- Phase 8 (Image Optimization): 4 tasks
- Phase 9 (Testing & QA): 23 tasks
- Phase 10 (Optimization & Polish): 6 tasks
- Phase 11 (Deployment): 8 tasks
- Phase 12 (Launch & Sharing): 4 tasks

### Execution Strategy

**Recommended Order**: Complete phases sequentially (1 → 2 → 3... → 12)

**Single Developer Timeline**:
- Phase 1: ~1 hour
- Phase 2: ~3 hours (foundational, affects everything)
- Phase 3: ~2 hours
- Phase 4: ~2 hours
- Phase 5: ~2 hours
- Phase 6: ~1 hour
- Phase 7: ~2 hours
- Phase 8: ~1 hour
- Phase 9: ~2 hours (important - don't skip!)
- Phase 10: ~1 hour
- Phase 11: ~0.5 hours
- Phase 12: ~0.5 hours

**Total: 17.5 hours over 2-3 weeks part-time**

### Parallel Opportunities

All tasks marked [P] can run in parallel:
- All Phase 1 tasks (except T012 which depends on others) can be done simultaneously
- All Phase 2 tasks marked [P] can be done simultaneously
- All Phase 9 test tasks marked [P] can be run in parallel
- Different sections (hero, timeline, projects, form) are independent and can be built separately

---

## Dependencies Summary

```
Phase 1 (Setup)
  ├─ Phase 2 (Foundation: Modern Design - blocks all others)
  │  ├─ Phase 3 (US1: Animations - can start after Phase 2)
  │  ├─ Phase 4 (US2: Timeline - can start after Phase 2)
  │  ├─ Phase 5 (US3: Contact Form - can start after Phase 2)
  │  ├─ Phase 6 (US5: Form Animations - depends on Phase 5)
  │  └─ Phase 7 (Projects - depends on Phase 2)
  │
  └─ Phase 8 (Images - can run anytime, used by multiple phases)
     └─ Phase 9 (Testing - runs after 1-8 are mostly complete)
        └─ Phase 10 (Polish)
           └─ Phase 11 (Deploy)
              └─ Phase 12 (Share)
```

---

## Quality Gates

Tasks should not proceed to next phase without:

✅ **After Phase 1**: All HTML, CSS, JS files created and linked  
✅ **After Phase 2**: Modern design foundation complete, site looks good at all breakpoints  
✅ **After Phase 3**: Hero animations working smoothly at 60 FPS  
✅ **After Phase 4**: Timeline displays correctly desktop/mobile, animations trigger on scroll  
✅ **After Phase 5**: Form validates, submits, shows success/error messages  
✅ **After Phase 6**: Form has polished animations  
✅ **After Phase 7**: Projects grid responsive, interactive  
✅ **After Phase 8**: All images optimized and lazy-loading  
✅ **After Phase 9**: All tests pass, Lighthouse ≥90 all metrics  
✅ **After Phase 10**: Final polish complete, no console errors  
✅ **After Phase 11**: Live on GitHub Pages or Netlify working correctly  
✅ **After Phase 12**: Portfolio shared and live!

---

## Notes

- Each task includes exact file paths for clarity
- All [P] tasks can be parallelized (different files)
- Tests are optional but highly recommended for catching bugs early
- Commit after each phase for easy rollback if needed
- Use Chrome DevTools throughout development (Lighthouse, Performance, Accessibility tabs)
- Consider pair programming or code review for learning

---

**Created**: 2026-02-21  
**Total Estimate**: 14-20 hours single developer  
**Status**: Ready to execute
