# DevStudio — Personal Developer Portfolio

A modern, dark-themed personal developer portfolio website built by **Pruthviraj Patil** for the **SkillMe Web Development Internship** using semantic HTML5, mobile-first CSS3, and Vanilla JavaScript (ES6+).

- **Live Website**: [https://pruthviraj-patil20.github.io/DevStudio/](https://pruthviraj-patil20.github.io/DevStudio/)
- **GitHub Repository**: [https://github.com/Pruthviraj-patil20/DevStudio](https://github.com/Pruthviraj-patil20/DevStudio)

## Project Overview

**DevStudio** showcases the profile, technical skills, featured projects, and contact channels of **Pruthviraj Patil** (Frontend Developer & B.Tech Student). Built without external CSS or JavaScript frameworks, the portfolio pairs a custom dark-mode design system (`#070B14`, `#0F172A`, `#6366F1`, `#22D3EE`) with responsive mobile-first layouts and modular Vanilla JavaScript interactivity.

## Internship Progress

### Week 1 — Completed Features (HTML5 & CSS3 Foundation)

- **Sticky Glassmorphism Navigation**: Translucent sticky header with backdrop blur, custom `PP` monogram logo, and animated underline hover transitions.
- **Two-Column Hero Section**: Introduction eyebrow badge, animated gradient name highlight, role subtitle, action buttons (`Explore Projects`, `Contact Me`, `GitHub Profile`), and framed portrait (`images/profile.jpg`) with ambient glow and floating animation.
- **About Me Section**: Balanced two-column layout pairing core focus pillars with readable bio copy.
- **Technical Skills Grid**: Categorized skill cards for 12 technologies (`HTML5`, `CSS3`, `JavaScript`, `React JS`, `Node.js`, `Express.js`, `C++`, `Python`, `NumPy`, `Pandas`, `Git`, `GitHub`) with custom inline SVG icons.
- **Featured Projects Showcase**: Six project cards (`OmniStore`, `StudyFlow`, `CareCircle`, `Kisan Suraksha`, `Weather App`, `Movie Search App`) with custom local SVG illustrations and aligned action buttons.
- **Contact & Footer**: Interactive contact cards (`GitHub`, `LinkedIn`, `Email`), social links, quick navigation, `Back to Top` link, and copyright notice.

### Week 2 — Completed Features (Responsive Design & Dynamic JavaScript)

- **Mobile-First Responsive Web Design**: Refactored `style.css` using mobile-first `min-width` media queries (`480px`, `600px`, `768px`, `1024px`) supporting viewports from `320px` up to `1920px` with zero horizontal overflow:
  - **Mobile (`< 768px`)**: Single-column hero layout, centered profile portrait, 1 project card per row, touch-friendly `44px+` buttons, and hamburger navigation.
  - **Tablet (`768px – 1023px`)**: Balanced hero layout, 2 project cards per row, and responsive 2-column skill lists.
  - **Desktop (`1024px+`)**: Two-column hero layout, 3 project cards per row, 4-column wide skill groups, and full horizontal navigation bar.
- **JavaScript Hamburger Menu**: Upgraded the Week 1 CSS checkbox toggle to an accessible `<button>` (`aria-expanded`, `aria-controls`) toggled via the `.open` class with animated hamburger-to-X transformation. Automatically closes on link click, outside click, `Escape` key press, and desktop resize.
- **Dynamic Project Rendering**: Moved all six hardcoded HTML project cards into a structured `projects` array of objects in `script.js` (`id`, `title`, `description`, `image`, `imageAlt`, `tags`, `category`, `link`, `github`) and implemented a reusable `renderProjects(projectList)` function using `document.createElement()`, deduplication, and an empty-state fallback.
- **Category Filtering**: Dynamically generated pill-shaped category filter buttons (`All Projects`, `HTML & CSS`, `JavaScript`, `React JS`, `Full Stack`) from project data with `Array.prototype.filter()`, `aria-pressed` states, keyboard arrow navigation, dynamic project count (`Showing X of Y projects`), and smooth card fade-in animations.
- **Premium Interactions & Accessibility**: Active navigation highlighting on scroll via `IntersectionObserver`, smooth section scrolling, floating scroll-to-top button, progressive scroll-reveal animations, and full `prefers-reduced-motion: reduce` support.

## JavaScript Concepts Used

- ES6+ syntax (`const`, `let`, arrow functions, template literals, destructuring/spread)
- Data modeling with arrays of objects (`projects`)
- Higher-order array methods (`.filter()`, `.map()`, `.forEach()`, `.some()`) and `Set` deduplication
- DOM selection and manipulation (`document.querySelector()`, `document.querySelectorAll()`, `document.createElement()`, `replaceChildren()`, `classList.toggle()`)
- Event handling (`addEventListener()`, event delegation/outside-click detection, keyboard `Escape` & arrow navigation, `resize` and `scroll` listeners)
- `IntersectionObserver` API for active section tracking and progressive scroll reveals
- Accessibility attributes (`aria-expanded`, `aria-controls`, `aria-pressed`, `aria-live`, `aria-current`) and `window.matchMedia()` for reduced motion

## Technologies Used

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`)
- **CSS3**: Custom properties (`:root`), mobile-first media queries, Flexbox, CSS Grid, keyframe animations, and `backdrop-filter`
- **Vanilla JavaScript (ES6+)**: Modular, dependency-free interactivity loaded with `defer`
- **Google Fonts & SVG**: `Space Grotesk`, `Inter`, and custom local SVG icons/illustrations

## Folder Structure

```text
DevStudio/
├── index.html
├── style.css
├── script.js
├── README.md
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

## How to Run Locally

1. Clone or open the project folder:
   ```bash
   cd DevStudio
   ```
2. Open `index.html` directly in your browser, **or** serve it with a local static server:
   ```bash
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080` in your browser.

## Author

**Pruthviraj Patil**  
GitHub: [https://github.com/Pruthviraj-patil20](https://github.com/Pruthviraj-patil20)  
Portfolio: [https://pruthviraj-patil20.github.io/DevStudio/](https://pruthviraj-patil20.github.io/DevStudio/)
