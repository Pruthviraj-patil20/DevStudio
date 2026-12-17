/* ==========================================================================
   DevStudio Portfolio — Interactive JavaScript (ES6+)
   Author: Pruthviraj Patil
   Week 2: Mobile Navigation, Dynamic Project Cards, Filtering & Interactions
   ========================================================================== */

'use strict';

/**
 * Portfolio projects data source.
 * Adding a new object to this array automatically renders a new project card
 * and updates the filter results and project count.
 */
const projects = [
  {
    id: 'omnistore',
    title: 'OmniStore',
    description:
      'A modern e-commerce storefront web application featuring product browsing, category filtering, and an intuitive shopping cart experience.',
    image: 'images/projects/omnistore.svg',
    imageAlt: 'OmniStore e-commerce storefront interface illustration',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'JavaScript',
    link: 'https://pruthviraj-patil20.github.io/OmniStore/',
    github: 'https://github.com/Pruthviraj-patil20/OmniStore',
  },
  {
    id: 'studyflow',
    title: 'StudyFlow',
    description:
      'A student productivity and study planner interface designed to organize daily tasks, track study sessions, and manage learning goals efficiently.',
    image: 'images/projects/studyflow.svg',
    imageAlt: 'StudyFlow student planner and focus tracker illustration',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React JS'],
    category: 'React JS',
    link: '#',
    github: '#',
  },
  {
    id: 'carecircle',
    title: 'CareCircle',
    description:
      'A community healthcare coordination platform focused on connecting patients, caregivers, and local support resources in a clear, accessible interface.',
    image: 'images/projects/carecircle.svg',
    imageAlt: 'CareCircle community healthcare coordination illustration',
    tags: ['React JS', 'Node.js', 'Express.js'],
    category: 'Full Stack',
    link: '#',
    github: '#',
  },
  {
    id: 'kisan-suraksha',
    title: 'Kisan Suraksha',
    description:
      'An agricultural support web application built to help farmers access crop guidance, weather awareness, and essential advisory information.',
    image: 'images/projects/kisan-suraksha.svg',
    imageAlt: 'Kisan Suraksha agricultural advisory application illustration',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js'],
    category: 'Full Stack',
    link: '#',
    github: '#',
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description:
      'A real-time weather forecast application displaying current conditions, temperature metrics, and city-based search using live API data.',
    image: 'images/projects/weather-app.svg',
    imageAlt: 'Weather App forecast and temperature dashboard illustration',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    category: 'HTML & CSS',
    link: '#',
    github: '#',
  },
  {
    id: 'movie-search-app',
    title: 'Movie Search App',
    description:
      'An interactive movie discovery application allowing users to search titles, browse release details, and explore film summaries cleanly.',
    image: 'images/projects/movie-search.svg',
    imageAlt: 'Movie Search App film discovery catalog illustration',
    tags: ['React JS', 'JavaScript', 'CSS3'],
    category: 'React JS',
    link: '#',
    github: '#',
  },
];

const DESKTOP_BREAKPOINT = 768;
const FILTER_ALL = 'all';
const PREFERRED_CATEGORIES = ['HTML & CSS', 'JavaScript', 'React JS', 'Full Stack'];

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   1. Accessible Mobile Hamburger Menu
   ========================================================================== */

function initMobileMenu() {
  const siteHeader = document.querySelector('.site-header');
  const navToggleBtn = document.querySelector('#nav-toggle-btn');
  const primaryNav = document.querySelector('#primary-navigation');
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');

  if (!siteHeader || !navToggleBtn || !primaryNav) {
    return { closeMenu: () => {} };
  }

  const setMenuState = (shouldOpen) => {
    navToggleBtn.classList.toggle('open', shouldOpen);
    primaryNav.classList.toggle('open', shouldOpen);
    navToggleBtn.setAttribute('aria-expanded', String(shouldOpen));
  };

  const toggleMenu = () => {
    const isCurrentlyOpen = primaryNav.classList.contains('open');
    setMenuState(!isCurrentlyOpen);
  };

  const closeMenu = () => {
    if (primaryNav.classList.contains('open')) {
      setMenuState(false);
    }
  };

  navToggleBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (event) => {
    if (!siteHeader.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && primaryNav.classList.contains('open')) {
      closeMenu();
      navToggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= DESKTOP_BREAKPOINT) {
      closeMenu();
    }
  });

  return { closeMenu };
}

/* ==========================================================================
   2. Dynamic Project Rendering & Filtering
   ========================================================================== */

function matchesCategory(project, filterKey) {
  if (filterKey === FILTER_ALL) {
    return true;
  }

  const tags = Array.isArray(project.tags) ? project.tags : [];

  if (project.category === filterKey) {
    return true;
  }

  switch (filterKey) {
    case 'HTML & CSS':
      return tags.includes('HTML5') && tags.includes('CSS3');
    case 'JavaScript':
      return tags.includes('JavaScript');
    case 'React JS':
      return tags.includes('React JS');
    case 'Full Stack':
      return tags.includes('Node.js') || tags.includes('Express.js');
    default:
      return tags.includes(filterKey);
  }
}

function getAvailableFilters(projectList) {
  const filters = [{ id: FILTER_ALL, label: 'All Projects' }];
  const addedKeys = new Set([FILTER_ALL]);

  PREFERRED_CATEGORIES.forEach((categoryName) => {
    const hasMatches = projectList.some((project) =>
      matchesCategory(project, categoryName)
    );
    if (hasMatches && !addedKeys.has(categoryName)) {
      filters.push({ id: categoryName, label: categoryName });
      addedKeys.add(categoryName);
    }
  });

  projectList.forEach((project) => {
    if (project.category && !addedKeys.has(project.category)) {
      filters.push({ id: project.category, label: project.category });
      addedKeys.add(project.category);
    }
  });

  return filters;
}

function createActionLink(label, href, variantClass, placeholderLabel) {
  const link = document.createElement('a');
  link.className = `btn ${variantClass}`;
  link.textContent = label;

  if (href && href !== '#') {
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.href = '#';
    link.setAttribute('aria-label', placeholderLabel);
    link.addEventListener('click', (event) => {
      event.preventDefault();
    });
  }

  return link;
}

function createProjectCard(project, index) {
  const card = document.createElement('article');
  card.className = 'project-card project-card-animate';
  if (!prefersReducedMotion()) {
    card.style.animationDelay = `${Math.min(index, 8) * 55}ms`;
  }

  const media = document.createElement('div');
  media.className = 'project-media';

  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.imageAlt || `${project.title} project preview`;
  img.className = 'project-image';
  img.width = 600;
  img.height = 360;
  img.loading = 'lazy';
  media.appendChild(img);

  const body = document.createElement('div');
  body.className = 'project-body';

  const title = document.createElement('h3');
  title.className = 'project-title';
  title.textContent = project.title;

  const description = document.createElement('p');
  description.className = 'project-description';
  description.textContent = project.description;

  const tagList = document.createElement('ul');
  tagList.className = 'project-tags';
  tagList.setAttribute('aria-label', `Technologies used in ${project.title}`);

  (project.tags || []).forEach((tagName) => {
    const tagItem = document.createElement('li');
    tagItem.className = 'tag';
    tagItem.textContent = tagName;
    tagList.appendChild(tagItem);
  });

  body.append(title, description, tagList);

  const actions = document.createElement('div');
  actions.className = 'project-actions';

  const viewBtn = createActionLink(
    'View Project',
    project.link,
    'btn-primary',
    `View Project: ${project.title} (placeholder link)`
  );
  const githubBtn = createActionLink(
    'GitHub',
    project.github,
    'btn-outline',
    `${project.title} GitHub repository (placeholder link)`
  );

  actions.append(viewBtn, githubBtn);
  card.append(media, body, actions);

  return card;
}

function updateProjectCount(visibleCount, totalCount) {
  const projectCountEl = document.querySelector('#project-count');
  if (!projectCountEl) {
    return;
  }

  const noun = totalCount === 1 ? 'project' : 'projects';
  projectCountEl.replaceChildren();

  const prefix = document.createTextNode('Showing ');
  const highlight = document.createElement('strong');
  highlight.textContent = String(visibleCount);
  const suffix = document.createTextNode(` of ${totalCount} ${noun}`);

  projectCountEl.append(prefix, highlight, suffix);
}

/**
 * Renders an array of project objects into the #projects-grid container.
 * Deduplicates by project id and renders a helpful empty state if no projects match.
 */
function renderProjects(projectList, onResetFilter) {
  const projectsGrid = document.querySelector('#projects-grid');
  if (!projectsGrid) {
    return;
  }

  const safeList = Array.isArray(projectList) ? projectList : [];
  const seenIds = new Set();
  const uniqueProjects = safeList.filter((project) => {
    if (!project || seenIds.has(project.id)) {
      return false;
    }
    seenIds.add(project.id);
    return true;
  });

  projectsGrid.replaceChildren();
  updateProjectCount(uniqueProjects.length, projects.length);

  if (uniqueProjects.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'projects-empty';

    const emptyTitle = document.createElement('h3');
    emptyTitle.className = 'projects-empty-title';
    emptyTitle.textContent = 'No matching projects found';

    const emptyText = document.createElement('p');
    emptyText.className = 'projects-empty-text';
    emptyText.textContent =
      'No projects currently match the selected category filter. Reset the filter to view all projects.';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-secondary';
    resetBtn.textContent = 'Show All Projects';
    resetBtn.addEventListener('click', () => {
      if (typeof onResetFilter === 'function') {
        onResetFilter();
      } else {
        renderProjects(projects);
      }
    });

    emptyState.append(emptyTitle, emptyText, resetBtn);
    projectsGrid.appendChild(emptyState);
    return;
  }

  const cards = uniqueProjects.map((project, index) =>
    createProjectCard(project, index)
  );
  projectsGrid.append(...cards);
}

function initProjectsSection() {
  const filterContainer = document.querySelector('#project-filters');
  if (!filterContainer) {
    renderProjects(projects);
    return;
  }

  let activeFilter = FILTER_ALL;
  const availableFilters = getAvailableFilters(projects);

  const setActiveFilter = (filterId) => {
    activeFilter = filterId;

    const buttons = filterContainer.querySelectorAll('.filter-btn');
    buttons.forEach((button) => {
      const isSelected = button.dataset.filter === activeFilter;
      button.classList.toggle('active', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
    });

    const filteredProjects =
      activeFilter === FILTER_ALL
        ? projects
        : projects.filter((project) => matchesCategory(project, activeFilter));

    renderProjects(filteredProjects, () => setActiveFilter(FILTER_ALL));
  };

  filterContainer.replaceChildren();

  availableFilters.forEach((filterItem) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.dataset.filter = filterItem.id;
    button.textContent = filterItem.label;
    const isInitial = filterItem.id === FILTER_ALL;
    button.classList.toggle('active', isInitial);
    button.setAttribute('aria-pressed', String(isInitial));

    button.addEventListener('click', () => {
      if (activeFilter !== filterItem.id) {
        setActiveFilter(filterItem.id);
      }
    });

    filterContainer.appendChild(button);
  });

  // Keyboard navigation (Left/Right/Home/End) across filter pills
  filterContainer.addEventListener('keydown', (event) => {
    const buttons = Array.from(filterContainer.querySelectorAll('.filter-btn'));
    const currentIndex = buttons.indexOf(document.activeElement);
    if (currentIndex === -1 || buttons.length === 0) {
      return;
    }

    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = buttons.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      buttons[nextIndex].focus();
    }
  });

  renderProjects(projects, () => setActiveFilter(FILTER_ALL));
}

/* ==========================================================================
   3. Active Navigation Highlighting, Smooth Scroll, Scroll-to-Top & Reveals
   ========================================================================== */

function initActiveNavOnScroll() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));

  if (sections.length === 0 || navLinks.length === 0) {
    return;
  }

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      const isMatch = targetId === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  setActiveNav(sections[0].id);

  if (!('IntersectionObserver' in window)) {
    return;
  }

  const visibleSections = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.set(entry.target.id, entry.intersectionRatio);
        } else {
          visibleSections.delete(entry.target.id);
        }
      });

      if (visibleSections.size > 0) {
        const topVisible = Array.from(visibleSections.entries()).sort(
          (a, b) => b[1] - a[1]
        )[0][0];
        setActiveNav(topVisible);
      }
    },
    {
      rootMargin: '-25% 0px -45% 0px',
      threshold: [0.1, 0.25, 0.5, 0.75],
    }
  );

  sections.forEach((section) => observer.observe(section));

  window.addEventListener(
    'scroll',
    () => {
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (reachedBottom) {
        setActiveNav(sections[sections.length - 1].id);
      } else if (window.scrollY < 80) {
        setActiveNav(sections[0].id);
      }
    },
    { passive: true }
  );
}

function initSmoothAnchors() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    const targetSelector = link.getAttribute('href');
    if (!targetSelector || targetSelector === '#') {
      return;
    }

    link.addEventListener('click', (event) => {
      const targetEl = document.querySelector(targetSelector);
      if (!targetEl) {
        return;
      }

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  });
}

function initScrollToTop() {
  const scrollTopBtn = document.querySelector('#scroll-top-btn');
  if (!scrollTopBtn) {
    return;
  }

  const toggleVisibility = () => {
    const shouldShow = window.scrollY > 360;
    scrollTopBtn.classList.toggle('visible', shouldShow);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
}

function initScrollReveal() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    return;
  }

  const revealTargets = document.querySelectorAll(
    '.about-layout, .skill-group, .contact-card'
  );

  if (revealTargets.length === 0) {
    return;
  }

  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealTargets.forEach((el) => {
    el.classList.add('reveal-item');
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });
}

/* ==========================================================================
   4. Application Bootstrap
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initProjectsSection();
  initActiveNavOnScroll();
  initSmoothAnchors();
  initScrollToTop();
  initScrollReveal();
});
