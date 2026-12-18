# DevStudio — Personal Developer Portfolio

A modern, responsive, and accessible personal developer portfolio built by **Pruthviraj Patil** for the **SkillMe Web Development Internship** using semantic HTML5, mobile-first CSS3, and Vanilla JavaScript (ES6+).

- **Live Website**: [https://pruthviraj-patil20.github.io/DevStudio/](https://pruthviraj-patil20.github.io/DevStudio/)
- **GitHub Repository**: [https://github.com/Pruthviraj-patil20/DevStudio](https://github.com/Pruthviraj-patil20/DevStudio)

---

## Project Introduction

**DevStudio** presents the developer profile, technical skills, featured web projects, live GitHub repositories, and interactive contact experience of **Pruthviraj Patil** (Frontend Developer & B.Tech Student). Engineered without external CSS or JavaScript frameworks, the portfolio pairs an indigo-and-cyan dual-theme design system with keyboard-accessible navigation, client-side form validation, live GitHub REST API data fetching, and search-engine-ready metadata.

---

## Technology Stack

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`), accessible form controls, Open Graph / Twitter metadata, canonical URL, and JSON-LD structured data.
- **CSS3**: Custom properties (`:root` Light Mode and `body.dark` Dark Mode), mobile-first `min-width` media queries (`480px`, `600px`, `768px`, `1024px`), Flexbox, CSS Grid, glassmorphism navigation, shimmer skeleton loaders, and `prefers-reduced-motion: reduce` support.
- **Vanilla JavaScript (ES6+)**: Modular, dependency-free interactivity loaded with `defer`, including `fetch()` + `async`/`await`, DOM manipulation via `createElement` / `textContent`, `localStorage` persistence, `IntersectionObserver`, and client-side contact form validation.
- **Browser & Web APIs**: GitHub REST API v3, Web Storage API (`localStorage`), `IntersectionObserver` API, `Intl.DateTimeFormat`, and `window.matchMedia()`.
- **Typography & Graphics**: `Space Grotesk` & `Inter` (preconnected & non-render-blocking via `media="print" onload`), plus inline & local SVG icons and illustrations.

---

## Website Features

- **Sticky Glassmorphism Header & Skip Link**: Includes a keyboard-accessible **Skip to main content** link, custom `PP` brand monogram, active section highlighting on scroll, theme toggle, and mobile hamburger menu.
- **Hero Section**: Eyebrow badge, animated gradient name highlight, role subtitle, primary action buttons (`Explore Projects`, `Contact Me`, `GitHub Profile`), and framed portrait (`images/profile.jpg`) with eager high-priority loading (`fetchpriority="high"`).
- **About & Technical Skills**: Two-column About layout paired with categorized skill groups covering 12 technologies (`HTML5`, `CSS3`, `JavaScript`, `React JS`, `C++`, `Python`, `NumPy`, `Pandas`, `Node.js`, `Express.js`, `Git`, `GitHub`).
- **Featured Projects Showcase**: Six dynamically rendered project cards (`OmniStore`, `StudyFlow`, `CareCircle`, `Kisan Suraksha`, `Weather App`, `Movie Search App`) with interactive category filter pills (`All Projects`, `HTML & CSS`, `JavaScript`, `React JS`, `Full Stack`), live result counter, keyboard arrow navigation, and lazy-loaded SVG previews.
- **Live GitHub Repositories**: Fetches public repositories directly from GitHub, supports dynamic programming language filtering, `Show More` pagination, skeleton shimmer loading states, and graceful rate-limit/network error recovery with a `Retry` button.
- **Dual Dark & Light Mode**: Defaults to Dark Mode and persists user selection under `devstudio-theme` in `localStorage` with an inline pre-paint script to prevent flash of unstyled theme.
- **Two-Column Contact Section & Demo Form**: Balanced desktop two-column layout (single-column on mobile) combining direct developer profile links with an accessible, client-side validated contact form.

---

## Four-Week Internship Progress

### Week 1: Semantic HTML, CSS and Portfolio Layout
- Built the semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and sticky glassmorphism navigation bar with custom `PP` monogram.
- Designed the two-column hero with framed portrait (`images/profile.jpg`), About Me pillars, Technical Skills grid, Featured Projects cards, and footer layout.

### Week 2: Responsive Design, JavaScript Interactions and Dynamic Project Filters
- Refactored `style.css` with mobile-first `min-width` breakpoints supporting `320px` to `1920px` without horizontal overflow.
- Replaced the CSS toggle with an accessible JavaScript mobile hamburger menu (`aria-expanded`, `aria-controls`, `Escape` handling, outside-click dismissal).
- Moved project cards into a structured `projects` array in `script.js` with `renderProjects()`, category pill filtering, keyboard arrow navigation, active nav highlighting via `IntersectionObserver`, and scroll-reveal animations.

### Week 3: Live GitHub Repositories, Dark Mode and LocalStorage Persistence
- Integrated the GitHub REST API (`loadRepos()`) using `fetch()` and `async`/`await` to display live public repositories with star/fork counts, formatted update dates, and language badges.
- Added a dynamically populated programming language `<select>` filter, `Show More` pagination, animated skeleton loading cards, and error/rate-limit handling with `Retry`.
- Implemented CSS custom-property theming for Light and Dark modes with `localStorage` persistence (`devstudio-theme`) and pre-paint anti-flash support.

### Week 4: Contact Form Validation, Accessibility, SEO and Final Deployment
- Upgraded `#contact` into a balanced two-column desktop layout featuring real GitHub/repository links on the left and a modern contact form on the right.
- Implemented Vanilla JavaScript form validation (`addEventListener()`, `event.preventDefault()`, `String.trim()`, email format verification, 20-character trimmed message minimum, live character counter, inline error messages, first-invalid-field focus, duplicate-submit guard, and honest demo confirmation).
- Completed accessibility, SEO, performance, and Lighthouse audits achieving **100** in Accessibility, Best Practices, and SEO across Desktop and Mobile, and **100** (Desktop) / **94** (Mobile) in Performance.

---

## Project Architecture

```text
DevStudio/
├── index.html
├── style.css
├── script.js
├── sitemap.xml
├── README.md
├── docs/
│   └── screenshots/
│       ├── homepage.png
│       ├── about-and-skills.png
│       ├── technical-skills.png
│       ├── featured-projects.png
│       ├── github-repositories.png
│       ├── dark-mode.png
│       ├── light-mode.png
│       ├── contact-form.png
│       ├── contact-form-validated.png
│       ├── mobile-view.png
│       └── lighthouse-report.png
└── images/
    ├── favicon.svg
    ├── profile.jpg
    └── projects/
        ├── omnistore.svg
        ├── studyflow.svg
        ├── carecircle.svg
        ├── kisan-suraksha.svg
        ├── weather-app.svg
        └── movie-search.svg
```

---

## Installation & How to Run Locally

No package installation or build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Pruthviraj-patil20/DevStudio.git
   ```
2. Navigate into the project directory:
   ```bash
   cd DevStudio
   ```
3. Serve the site locally (recommended for testing `fetch()` and relative paths cleanly):
   ```bash
   python3 -m http.server 8080
   ```
4. Open `http://localhost:8080` in your browser (or open `index.html` directly).

---

## Key Implementations

### GitHub API Integration
`loadRepos()` in [script.js](script.js) fetches `https://api.github.com/users/Pruthviraj-patil20/repos?sort=updated&per_page=100`, checks `response.ok` and GitHub rate-limit headers (`X-RateLimit-Remaining`), sorts repositories by `updated_at`, populates unique languages in `#repo-language-filter`, and renders cards via safe DOM APIs (`createElement`, `createElementNS`, `textContent`) without `innerHTML`.

### Theme Persistence
An inline pre-paint script in [index.html](index.html) reads `localStorage.getItem('devstudio-theme')` before CSS paints to prevent theme flashing, while `initThemeToggle()` in [script.js](script.js) synchronizes `body.dark`, button `aria-label` / `title` attributes, and `localStorage` updates with `try`/`catch` fallbacks.

### Contact Form Validation
`initContactForm()` in [script.js](script.js) validates `#contact-form` (`novalidate`) on `submit` using `event.preventDefault()`:
- **Full Name**: Rejects empty and whitespace-only values (`"Please enter your full name."`).
- **Email Address**: Validates trimmed email structure and TLD (`"Please enter a valid email address."`).
- **Message**: Requires at least 20 trimmed characters (`"Your message must contain at least 20 characters."`) with a live `#contact-message-counter`.
- **UX & Error Recovery**: Highlights invalid fields (`aria-invalid="true"`), focuses the first invalid field, preserves user input on invalid submit, clears inline errors immediately upon correction, prevents duplicate submissions, resets form/counter on valid submit, and displays an honest demo confirmation: `"Form validated successfully. This is a demo form and no email was sent."`

### Accessibility Improvements
- Added a keyboard-visible **Skip to main content** link targeting `#main-content` (`tabindex="-1"`).
- Resolved `label-content-name-mismatch` in the header and footer `.brand` links by replacing overriding `aria-label` attributes with visible text + `.sr-only` context, and cleaned up project action `aria-label` prefixes and `<select>` labeling.
- Verified dark and light theme color contrast (including updating Dark Mode `--gradient-brand` to `#818CF8 -> #22D3EE` for AA+ contrast with `#070B14` button text and high-contrast validation tokens).
- Applied `aria-live="polite"`, `aria-invalid`, `aria-describedby`, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-current="location"`, visible `:focus-visible` outlines, `44px+` touch targets, and `prefers-reduced-motion` support.

### SEO Improvements
- Configured `<html lang="en">`, descriptive `<title>`, `<meta name="description">`, `<meta name="author">`, `<meta name="robots">`, `<meta name="theme-color">`, and `<link rel="canonical" href="https://pruthviraj-patil20.github.io/DevStudio/">`.
- Added Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`) and Twitter Card metadata referencing the live GitHub Pages URL and existing `images/profile.jpg`.
- Added Schema.org JSON-LD `Person` structured data and [sitemap.xml](sitemap.xml), using relative asset paths compatible with GitHub Pages (`/DevStudio/`).

---

## Lighthouse Audit Results

Audited locally against `http://localhost:8765/` using Lighthouse CLI (Google Chrome 159):

| Form Factor | Performance | Accessibility | Best Practices | SEO | Key Metrics |
| --- | :---: | :---: | :---: | :---: | --- |
| **Desktop** | **100** | **100** | **100** | **100** | FCP `0.3 s` · LCP `0.6 s` · TBT `0 ms` · CLS `0` |
| **Mobile** | **94** | **100** | **100** | **100** | FCP `1.1 s` · LCP `3.1 s` · TBT `0 ms` · CLS `0.017` |

![Lighthouse Report](docs/screenshots/lighthouse-report.png)

---

## Screenshots

### Homepage (Dark Mode)
![DevStudio Homepage](docs/screenshots/homepage.png)

### About & Technical Skills
![About Me Section](docs/screenshots/about-and-skills.png)
![Technical Skills Section](docs/screenshots/technical-skills.png)

### Featured Projects
![Featured Projects Section](docs/screenshots/featured-projects.png)

### Live GitHub Repositories
![GitHub Repositories Section](docs/screenshots/github-repositories.png)

### Dark Mode & Light Mode
![Dark Mode Theme](docs/screenshots/dark-mode.png)
![Light Mode Theme](docs/screenshots/light-mode.png)

### Contact Form & Validation Feedback
![Contact Form Two-Column Layout](docs/screenshots/contact-form.png)
![Contact Form Validation Success](docs/screenshots/contact-form-validated.png)

### Mobile View (375px)
![Mobile Viewport Layout](docs/screenshots/mobile-view.png)

---

## Learning Outcomes

- Designing a cohesive, framework-free design system with CSS custom properties across Dark and Light themes.
- Building accessible interactive components (mobile drawer, filter toolbar, live region updates, and validated forms) compliant with WCAG 2.1 AA standards.
- Integrating third-party REST APIs cleanly with `fetch()`, `async`/`await`, loading skeletons, and resilient error handling.
- Auditing real browser performance, SEO metadata, responsive breakpoints, and Lighthouse scores.

## Future Improvements

- Add live deployment links and repository URLs for upcoming projects (`StudyFlow`, `CareCircle`, `Kisan Suraksha`, `Weather App`, `Movie Search App`).
- Connect a serverless or static form endpoint (such as Formspree or Web3Forms) when ready to transition the demo contact form to live email delivery.
- Add direct email and LinkedIn profile URLs once finalized.

---

## Author

**Pruthviraj Patil**  
GitHub: [https://github.com/Pruthviraj-patil20](https://github.com/Pruthviraj-patil20)  
Live Portfolio: [https://pruthviraj-patil20.github.io/DevStudio/](https://pruthviraj-patil20.github.io/DevStudio/)
