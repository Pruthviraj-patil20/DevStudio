# DevStudio — Personal Developer Portfolio

A modern, dark-themed personal developer portfolio website built for the **SkillMe Web Development Internship (Week 1 Assignment)** using pure semantic HTML5 and CSS3.

## Project Overview

**DevStudio** showcases the profile, technical skills, featured projects, and contact channels of **Pruthviraj Patil** (Frontend Developer & B.Tech Student). The site is crafted with a custom CSS design system featuring reusable CSS variables, glassmorphism navigation, Flexbox and CSS Grid layouts, custom local SVG project illustrations, and responsive design across desktop, tablet, and mobile devices—without any JavaScript or CSS frameworks.

## Features

- **Sticky Glassmorphism Navigation**: Translucent sticky header with backdrop blur, custom `PP` monogram, animated underline hover transitions, smooth scrolling, and a pure-CSS responsive mobile menu.
- **Two-Column Hero Section**: Introduction badge, animated gradient name highlight, role title, call-to-action buttons (`Explore Projects`, `Contact Me`, `GitHub Profile`), and a framed portrait of `images/profile.jpg` with soft ambient glow and floating animation.
- **About Me Section**: Balanced two-column layout highlighting core development focus areas alongside comfortable-width reading typography.
- **Technical Skills Grid**: Categorized skill cards for 12 technologies (`HTML5`, `CSS3`, `JavaScript`, `React JS`, `Node.js`, `Express.js`, `C++`, `Python`, `NumPy`, `Pandas`, `Git`, `GitHub`) with custom SVG icons and hover border glow effects.
- **Featured Projects Showcase**: Six uniform-height Flexbox project cards (`OmniStore`, `StudyFlow`, `CareCircle`, `Kisan Suraksha`, `Weather App`, `Movie Search App`) with custom local SVG illustrations, hover zoom effects, technology badges, and aligned action buttons.
- **Contact & Minimalist Footer**: Interactive contact cards (`GitHub`, `LinkedIn`, `Email`), social media links, quick navigation, a `Back to Top` button, and copyright notice.
- **Accessibility & Motion Care**: Keyboard `:focus-visible` outlines, descriptive `alt` attributes, semantic landmarks, and `@media (prefers-reduced-motion: reduce)` support.

## Technologies Used

- **HTML5**: Semantic document structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`)
- **CSS3**: Custom properties (`:root`), Flexbox, CSS Grid, keyframe animations, backdrop-filter glassmorphism, and responsive media queries
- **Google Fonts**: `Space Grotesk` (headings) and `Inter` (body text)
- **SVG**: Custom inline technology/social icons and local project illustrations

## Folder Structure

```text
DevStudio/
├── index.html
├── style.css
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

## Week 1 Learning Outcomes

- Structuring accessible, SEO-friendly web pages with semantic HTML5 landmarks and heading hierarchy
- Designing a scalable dark-mode design system using CSS custom properties (`:root`)
- Building responsive layouts with Flexbox (navigation and equal-height project cards) and CSS Grid
- Implementing pure-CSS interactivity, micro-animations, and mobile navigation without JavaScript
- Ensuring visual polish, image aspect-ratio preservation, and keyboard accessibility across screen sizes

## Author

**Pruthviraj Patil**  
GitHub: [https://github.com/Pruthviraj-patil20](https://github.com/Pruthviraj-patil20)
# DevStudio
