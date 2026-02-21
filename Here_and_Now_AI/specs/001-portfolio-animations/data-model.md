# Data Model: Portfolio Content Structure

**Phase**: 1 - Design & Structure  
**Date**: 2026-02-21  
**Purpose**: Define all content entities and data structures for the portfolio

---

## Overview

This document defines the data structures used throughout the portfolio website. All data is stored in JavaScript and displayed via HTML templates. No database required for MVP.

---

## Entities

### 1. Timeline Entry

Represents a single education, work experience, or project milestone in the career timeline.

**Entity Name**: `TimelineEntry`

**Fields**:
| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `id` | string | Yes | Unique identifier | "entry-001" |
| `date` | string | Yes | Date or date range | "2023 - Present" |
| `title` | string | Yes | Job title, degree, or project name | "Senior Developer" |
| `organization` | string | Yes | Company, university, or client name | "Tech Corp" |
| `description` | string | Yes | 50-200 char summary of role or achievement | "Led frontend team..." |
| `type` | enum | Yes | Category: "work", "education", "project" | "work" |
| `icon` | string | Yes | Emoji or icon identifier | "💼" |
| `color` | string | No | CSS color override (optional) | "#2563eb" |

**Validation Rules**:
- `title`: 5-50 characters, non-empty
- `organization`: 2-50 characters
- `description`: 50-200 characters
- `date`: Regex pattern: `\d{4}\s*-\s*(Present\|\d{4})`
- `type`: Must be one of ["work", "education", "project"]

**Example**:
```javascript
{
  id: "entry-2024-001",
  date: "2023 - Present",
  title: "Senior Frontend Developer",
  organization: "TechCorp",
  description: "Led redesign of customer dashboard, improved performance by 40%",
  type: "work",
  icon: "💼",
  color: "#2563eb"
}
```

**Relationships**:
- Timeline Entry → Timeline Section (one-to-many)
- Display order: Chronological (newest first)

---

### 2. Portfolio Project

Represents a single project showcased in the portfolio.

**Entity Name**: `PortfolioProject`

**Fields**:
| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `id` | string | Yes | Unique identifier | "project-001" |
| `title` | string | Yes | Project title | "E-Commerce Platform" |
| `description` | string | Yes | 75-150 char summary | "Modern e-commerce platform..." |
| `thumbnail` | string | Yes | Image filename in assets/images/projects/ | "ecommerce.jpg" |
| `technologies` | array | Yes | Array of tech stack tags | ["React", "Node.js", "PostgreSQL"] |
| `link` | string | No | URL to live project or GitHub | "https://github.com/..." |
| `featured` | boolean | No | Whether to highlight this project | true |

**Validation Rules**:
- `title`: 5-50 characters
- `description`: 75-150 characters
- `technologies`: Array of 1-6 items, each 2-20 characters
- `link`: Valid URL (http/https)

**Example**:
```javascript
{
  id: "project-2024-001",
  title: "E-Commerce Platform Redesign",
  description: "Redesigned and rebuilt legacy e-commerce platform with modern React architecture",
  thumbnail: "ecommerce-redesign.jpg",
  technologies: ["React", "Node.js", "PostgreSQL", "Docker"],
  link: "https://example-ecommerce.com",
  featured: true
}
```

**Relationships**:
- Portfolio Project → Portfolio Section (one-to-many)
- Display order: Featured first, then chronological (newest first)

---

### 3. Contact Form Submission

Represents a single form submission from a visitor.

**Entity Name**: `FormSubmission`

**Fields** (captured from form):
| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `name` | string | Yes | Visitor's name | "John Doe" |
| `email` | string | Yes | Visitor's email | "john@example.com" |
| `subject` | string | Yes | Message topic | "Project Inquiry" |
| `message` | string | Yes | Message body | "I'm interested in..." |
| `timestamp` | datetime | Auto | Server-generated submission time | "2026-02-21T14:30:00Z" |

**Validation Rules** (Client-side):
- `name`: Required, 2-50 characters
- `email`: Required, valid email format (HTML5 type="email")
- `subject`: Required, 5-100 characters
- `message`: Required, 10-1000 characters

**Validation Rules** (Server-side, TBD):
- Spam filter (CAPTCHA or rate limiting)
- Email domain verification
- Content filtering (no malicious scripts)

**Example**:
```javascript
{
  name: "Jane Smith",
  email: "jane@company.com",
  subject: "Freelance Project Opportunity",
  message: "I have an exciting project that matches your skills...",
  timestamp: "2026-02-21T14:30:00Z"
}
```

**Relationships**:
- Form Submission → Contact Section (form receives input)
- Display order: N/A (sent to backend API)

---

### 4. Animation State

Tracks user preferences and animation configuration.

**Entity Name**: `AnimationState`

**Fields**:
| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `enabled` | boolean | Yes | Whether animations are enabled | true |
| `prefersReducedMotion` | boolean | Yes | User's prefers-reduced-motion setting | false |
| `duration` | number | No | Animation duration in ms (override) | 600 |
| `easing` | string | No | Default easing function | "ease-out" |

**Behavior**:
- Read from `prefers-reduced-motion` CSS media query on page load
- If `prefersReducedMotion = true`, disable all animations (set `enabled = false`)
- Animations toggle classes but don't apply if `enabled = false`

**Example**:
```javascript
const animationState = {
  enabled: true,
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  duration: 600,
  easing: 'ease-out'
};
```

**Relationships**:
- Animation State → All animated elements (zero-to-many)
- Scope: Global application state

---

## Content Configuration

### Portfolio Metadata

Site-level configuration stored in JavaScript:

```javascript
const portfolioConfig = {
  ownerName: "Your Name",
  ownerTitle: "Full Stack Developer",
  ownerBio: "Passionate about creating modern web experiences...",
  email: "your.email@example.com",
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/..." },
    { platform: "LinkedIn", url: "https://linkedin.com/..." }
  ]
};
```

### Timeline Data (Hard-coded)

```javascript
const timelineEntries = [
  {
    id: "entry-2023",
    date: "2023 - Present",
    title: "Senior Developer",
    organization: "Current Company",
    description: "Achievements and key responsibilities",
    type: "work",
    icon: "💼"
  },
  // More entries...
];
```

### Portfolio Projects (Hard-coded)

```javascript
const portfolioProjects = [
  {
    id: "project-001",
    title: "Project Name",
    description: "Short description...",
    thumbnail: "project.jpg",
    technologies: ["Tech1", "Tech2"],
    link: "https://...",
    featured: true
  },
  // More projects...
];
```

---

## Data Constraints

### Size Limits

| Entity | Min | Max | Reason |
|--------|-----|-----|--------|
| Timeline Entries | 1 | 20 | Reasonable career history |
| Portfolio Projects | 1 | 12 | Featured projects to showcase |
| Form Message | 10 chars | 1000 chars | Prevent spam, capture detailed inquiry |
| Tech Stack Tags | 1 | 6 per project | Readability, avoid clutter |

### Performance Constraints

- **Total JSON data**: <20KB (timeline + projects)
- **Initial load**: All data loaded with HTML (no API calls for content)
- **Form submission**: Every 3 seconds per client (rate limiting)

---

## Future Considerations (Not MVP)

These are out-of-scope for MVP but noted for future enhancement:

- [ ] CMS integration (Contentful, Notion API)
- [ ] Dynamic data fetching from JSON file
- [ ] Backend API for timeline/projects
- [ ] Admin dashboard for content management
- [ ] Database (PostgreSQL, MongoDB)
- [ ] User comments/interactions
- [ ] Analytics tracking

---

## Summary

**Total Data Structures**: 4 (Timeline Entry, Project, Form Submission, Animation State)

**Total Content Items** (MVP):
- Timeline Entries: 8-12 items
- Portfolio Projects: 3-6 items
- Form Submissions: Dynamic (sent to backend)

**Data Storage**: All hard-coded in JavaScript (index.html or main.js)

**Data Format**: JavaScript objects, no XML/JSON files for MVP

---

**Status**: ✅ Data model defined and ready for implementation  
**Completed**: 2026-02-21
