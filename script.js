/* ==========================================================================
   DevStudio Portfolio — Interactive JavaScript (ES6+)
   Author: Pruthviraj Patil
   Week 2: Mobile Navigation, Dynamic Project Cards, Filtering & Interactions
   Week 3: Live GitHub Repositories (Fetch API / Async-Await), Language Filter,
           Dark & Light Mode with LocalStorage Persistence
   Week 4: Contact Form Validation, Accessibility Improvements, SEO & Polish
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

const THEME_STORAGE_KEY = 'devstudio-theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';

const GITHUB_REPOS_ENDPOINT =
  'https://api.github.com/users/Pruthviraj-patil20/repos?sort=updated&per_page=100';
const REPOS_PAGE_SIZE = 6;
const UNSPECIFIED_LANGUAGE = 'Not specified';

const LANGUAGE_COLORS = {
  JavaScript: '#F1E05A',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Python: '#3572A5',
  'C++': '#F34B7D',
  C: '#555555',
  Java: '#B07219',
  Shell: '#89E051',
  'Jupyter Notebook': '#DA5B0B',
  Go: '#00ADD8',
  Rust: '#DEA584',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  Vue: '#41B883',
  SCSS: '#C6538C',
};

const repoState = {
  allRepos: [],
  selectedLanguage: FILTER_ALL,
  visibleCount: REPOS_PAGE_SIZE,
  isLoading: false,
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   0. Dark & Light Mode Theme Persistence
   ========================================================================== */

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === THEME_LIGHT || saved === THEME_DARK) {
      return saved;
    }
  } catch (error) {
    /* Gracefully ignore when localStorage is blocked or unavailable */
  }
  return THEME_DARK;
}

function saveStoredTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    /* Gracefully ignore when localStorage is blocked or unavailable */
  }
}

function applyTheme(theme) {
  const isDark = theme !== THEME_LIGHT;
  const themeToggleBtn = document.querySelector('#theme-toggle-btn');

  document.body.classList.toggle('dark', isDark);
  document.documentElement.classList.remove('theme-preload-light');

  if (themeToggleBtn) {
    const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggleBtn.setAttribute('aria-label', nextLabel);
    themeToggleBtn.setAttribute('title', nextLabel);
  }
}

function initThemeToggle() {
  const themeToggleBtn = document.querySelector('#theme-toggle-btn');
  const initialTheme = getStoredTheme();

  applyTheme(initialTheme);

  if (typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-ready');
    });
  } else {
    document.documentElement.classList.add('theme-ready');
  }

  if (!themeToggleBtn) {
    return;
  }

  themeToggleBtn.addEventListener('click', () => {
    const isCurrentlyDark = document.body.classList.contains('dark');
    const nextTheme = isCurrentlyDark ? THEME_LIGHT : THEME_DARK;
    applyTheme(nextTheme);
    saveStoredTheme(nextTheme);
  });
}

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
    link.setAttribute('aria-disabled', 'true');
    link.title = 'Demo link coming soon';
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
  img.decoding = 'async';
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
    `View Project — ${project.title} (coming soon)`
  );
  const githubBtn = createActionLink(
    'GitHub',
    project.github,
    'btn-outline',
    `GitHub — ${project.title} repository (coming soon)`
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
   2B. Live GitHub Repositories (Fetch API, Async/Await & Language Filter)
   ========================================================================== */

function createSvgIcon(viewBox, childrenSpec, isStrokeIcon = true) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');

  if (isStrokeIcon) {
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
  } else {
    svg.setAttribute('fill', 'currentColor');
  }

  childrenSpec.forEach(({ tag, attrs }) => {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
    svg.appendChild(el);
  });

  return svg;
}

function getLanguageColor(language) {
  if (!language) {
    return '#94A3B8';
  }
  return LANGUAGE_COLORS[language] || '#94A3B8';
}

function formatRepoDate(isoDate) {
  if (!isoDate) {
    return 'Recently';
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Recently';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

function sanitizeHttpsUrl(url) {
  if (typeof url === 'string' && url.startsWith('https://')) {
    return url;
  }
  return 'https://github.com/Pruthviraj-patil20';
}

function updateRepoCount(visibleCount, filteredCount, totalCount) {
  const repoCountEl = document.querySelector('#repo-count');
  if (!repoCountEl) {
    return;
  }

  repoCountEl.replaceChildren();

  if (totalCount === 0) {
    repoCountEl.textContent = '0 repositories';
    return;
  }

  const noun = filteredCount === 1 ? 'repository' : 'repositories';
  const prefix = document.createTextNode('Showing ');
  const highlight = document.createElement('strong');
  highlight.textContent = String(visibleCount);
  const middle = document.createTextNode(` of ${filteredCount} ${noun}`);
  repoCountEl.append(prefix, highlight, middle);

  if (filteredCount !== totalCount) {
    const totalNote = document.createTextNode(` (${totalCount} total)`);
    repoCountEl.appendChild(totalNote);
  }
}

function renderLoadingState() {
  const statusEl = document.querySelector('#repos-status');
  const gridEl = document.querySelector('#repos-grid');
  const selectEl = document.querySelector('#repo-language-filter');
  const showMoreBtn = document.querySelector('#repos-show-more-btn');
  const countEl = document.querySelector('#repo-count');

  if (selectEl) {
    selectEl.disabled = true;
  }
  if (showMoreBtn) {
    showMoreBtn.hidden = true;
  }
  if (countEl) {
    countEl.textContent = 'Loading repositories...';
  }

  if (statusEl) {
    statusEl.replaceChildren();
    const banner = document.createElement('div');
    banner.className = 'repos-loading-banner';

    const spinner = document.createElement('span');
    spinner.className = 'loading-spinner';
    spinner.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = 'Loading repositories...';

    banner.append(spinner, text);
    statusEl.appendChild(banner);
  }

  if (gridEl) {
    gridEl.replaceChildren();
    const skeletonCards = Array.from({ length: REPOS_PAGE_SIZE }, () => {
      const card = document.createElement('div');
      card.className = 'repo-skeleton-card';
      card.setAttribute('aria-hidden', 'true');

      const header = document.createElement('div');
      header.className = 'skeleton-header';
      const iconBox = document.createElement('div');
      iconBox.className = 'skeleton-box';
      const titleLine = document.createElement('div');
      titleLine.className = 'skeleton-line skeleton-line-title';
      header.append(iconBox, titleLine);

      const line1 = document.createElement('div');
      line1.className = 'skeleton-line';
      const line2 = document.createElement('div');
      line2.className = 'skeleton-line skeleton-line-short';

      const meta = document.createElement('div');
      meta.className = 'skeleton-meta';
      const pill1 = document.createElement('div');
      pill1.className = 'skeleton-pill';
      const pill2 = document.createElement('div');
      pill2.className = 'skeleton-pill';
      meta.append(pill1, pill2);

      const btn = document.createElement('div');
      btn.className = 'skeleton-line skeleton-btn';

      card.append(header, line1, line2, meta, btn);
      return card;
    });

    gridEl.append(...skeletonCards);
  }
}

function clearReposStatus() {
  const statusEl = document.querySelector('#repos-status');
  if (statusEl) {
    statusEl.replaceChildren();
  }
}

function renderReposError(message, titleText = 'Repository Sync Interrupted') {
  const gridEl = document.querySelector('#repos-grid');
  const selectEl = document.querySelector('#repo-language-filter');
  const showMoreBtn = document.querySelector('#repos-show-more-btn');
  const countEl = document.querySelector('#repo-count');

  clearReposStatus();

  if (selectEl) {
    selectEl.disabled = true;
  }
  if (showMoreBtn) {
    showMoreBtn.hidden = true;
  }
  if (countEl) {
    countEl.textContent = 'Repositories unavailable';
  }
  if (!gridEl) {
    return;
  }

  gridEl.replaceChildren();

  const errorCard = document.createElement('div');
  errorCard.className = 'repos-error-card';
  errorCard.setAttribute('role', 'alert');

  const iconWrap = document.createElement('div');
  iconWrap.className = 'repos-error-icon';
  iconWrap.appendChild(
    createSvgIcon('0 0 24 24', [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
      { tag: 'path', attrs: { d: 'M12 8v4M12 16h.01' } },
    ])
  );

  const heading = document.createElement('h3');
  heading.className = 'repos-error-title';
  heading.textContent = titleText;

  const text = document.createElement('p');
  text.className = 'repos-error-text';
  text.textContent = message;

  const retryBtn = document.createElement('button');
  retryBtn.type = 'button';
  retryBtn.className = 'btn btn-primary';
  retryBtn.textContent = 'Retry';
  retryBtn.addEventListener('click', () => {
    loadRepos();
  });

  errorCard.append(iconWrap, heading, text, retryBtn);
  gridEl.appendChild(errorCard);
}

function populateLanguageFilter(repos) {
  const selectEl = document.querySelector('#repo-language-filter');
  if (!selectEl) {
    return;
  }

  const languageSet = new Set();
  let hasUnspecified = false;

  repos.forEach((repo) => {
    if (repo.language && typeof repo.language === 'string') {
      languageSet.add(repo.language);
    } else {
      hasUnspecified = true;
    }
  });

  const sortedLanguages = Array.from(languageSet).sort((a, b) =>
    a.localeCompare(b)
  );
  if (hasUnspecified) {
    sortedLanguages.push(UNSPECIFIED_LANGUAGE);
  }

  selectEl.replaceChildren();

  const allOption = document.createElement('option');
  allOption.value = FILTER_ALL;
  allOption.textContent = 'All Languages';
  selectEl.appendChild(allOption);

  sortedLanguages.forEach((lang) => {
    const option = document.createElement('option');
    option.value = lang;
    option.textContent = lang;
    selectEl.appendChild(option);
  });

  if (
    repoState.selectedLanguage !== FILTER_ALL &&
    !sortedLanguages.includes(repoState.selectedLanguage)
  ) {
    repoState.selectedLanguage = FILTER_ALL;
  }

  selectEl.value = repoState.selectedLanguage;
  selectEl.disabled = repos.length === 0;
}

function createRepoCard(repo, index) {
  const card = document.createElement('article');
  card.className = 'repo-card repo-card-animate';
  if (!prefersReducedMotion()) {
    card.style.animationDelay = `${Math.min(index, 8) * 50}ms`;
  }

  const header = document.createElement('div');
  header.className = 'repo-card-header';

  const iconBadge = document.createElement('span');
  iconBadge.className = 'repo-icon-badge';
  iconBadge.appendChild(
    createSvgIcon('0 0 24 24', [
      {
        tag: 'path',
        attrs: {
          d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z',
        },
      },
    ])
  );

  const titleWrap = document.createElement('div');
  titleWrap.className = 'repo-title-wrap';

  const nameEl = document.createElement('h3');
  nameEl.className = 'repo-name';
  nameEl.textContent = repo.name || 'Untitled Repository';
  titleWrap.appendChild(nameEl);

  header.append(iconBadge, titleWrap);

  const descriptionEl = document.createElement('p');
  descriptionEl.className = 'repo-description';
  const rawDescription =
    typeof repo.description === 'string' ? repo.description.trim() : '';
  descriptionEl.textContent = rawDescription || 'No description provided.';

  const metaRow = document.createElement('div');
  metaRow.className = 'repo-meta-row';

  const languageLabelText =
    typeof repo.language === 'string' && repo.language.trim()
      ? repo.language.trim()
      : UNSPECIFIED_LANGUAGE;

  const langBadge = document.createElement('span');
  langBadge.className = 'repo-language-badge';

  const langDot = document.createElement('span');
  langDot.className = 'lang-dot';
  langDot.style.backgroundColor = getLanguageColor(repo.language);
  langDot.setAttribute('aria-hidden', 'true');

  const langText = document.createElement('span');
  langText.textContent = languageLabelText;

  langBadge.append(langDot, langText);

  const statsWrap = document.createElement('div');
  statsWrap.className = 'repo-stats';

  const starCount = Number(repo.stargazers_count) || 0;
  const starStat = document.createElement('span');
  starStat.className = 'repo-stat';
  starStat.setAttribute('aria-label', `${starCount} stars`);
  starStat.title = `${starCount} stars`;
  starStat.appendChild(
    createSvgIcon('0 0 24 24', [
      {
        tag: 'polygon',
        attrs: {
          points:
            '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
        },
      },
    ])
  );
  const starText = document.createElement('span');
  starText.textContent = String(starCount);
  starStat.appendChild(starText);

  const forkCount = Number(repo.forks_count) || 0;
  const forkStat = document.createElement('span');
  forkStat.className = 'repo-stat';
  forkStat.setAttribute('aria-label', `${forkCount} forks`);
  forkStat.title = `${forkCount} forks`;
  forkStat.appendChild(
    createSvgIcon('0 0 24 24', [
      { tag: 'circle', attrs: { cx: '12', cy: '18', r: '3' } },
      { tag: 'circle', attrs: { cx: '6', cy: '6', r: '3' } },
      { tag: 'circle', attrs: { cx: '18', cy: '6', r: '3' } },
      { tag: 'path', attrs: { d: 'M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9M12 12v3' } },
    ])
  );
  const forkText = document.createElement('span');
  forkText.textContent = String(forkCount);
  forkStat.appendChild(forkText);

  statsWrap.append(starStat, forkStat);
  metaRow.append(langBadge, statsWrap);

  const updatedEl = document.createElement('p');
  updatedEl.className = 'repo-updated';
  updatedEl.appendChild(
    createSvgIcon('0 0 24 24', [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
      { tag: 'path', attrs: { d: 'M12 6v6l4 2' } },
    ])
  );
  const updatedText = document.createElement('span');
  updatedText.textContent = `Updated ${formatRepoDate(repo.updated_at)}`;
  updatedEl.appendChild(updatedText);

  const actions = document.createElement('div');
  actions.className = 'repo-actions';

  const viewRepoBtn = document.createElement('a');
  viewRepoBtn.className = 'btn btn-outline';
  viewRepoBtn.href = sanitizeHttpsUrl(repo.html_url);
  viewRepoBtn.target = '_blank';
  viewRepoBtn.rel = 'noopener noreferrer';

  const btnLabel = document.createElement('span');
  btnLabel.textContent = 'View Repository';

  const externalIcon = createSvgIcon('0 0 24 24', [
    { tag: 'path', attrs: { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' } },
    { tag: 'polyline', attrs: { points: '15 3 21 3 21 9' } },
    { tag: 'line', attrs: { x1: '10', y1: '14', x2: '21', y2: '3' } },
  ]);
  externalIcon.classList.add('btn-icon');

  viewRepoBtn.append(btnLabel, externalIcon);
  actions.appendChild(viewRepoBtn);

  card.append(header, descriptionEl, metaRow, updatedEl, actions);
  return card;
}

function getFilteredRepos() {
  if (repoState.selectedLanguage === FILTER_ALL) {
    return repoState.allRepos;
  }
  if (repoState.selectedLanguage === UNSPECIFIED_LANGUAGE) {
    return repoState.allRepos.filter(
      (repo) => !repo.language || !repo.language.trim()
    );
  }
  return repoState.allRepos.filter(
    (repo) => repo.language === repoState.selectedLanguage
  );
}

function renderFilteredRepos() {
  const gridEl = document.querySelector('#repos-grid');
  const showMoreBtn = document.querySelector('#repos-show-more-btn');
  const selectEl = document.querySelector('#repo-language-filter');

  if (!gridEl) {
    return;
  }

  const filteredRepos = getFilteredRepos();
  const visibleRepos = filteredRepos.slice(0, repoState.visibleCount);

  gridEl.replaceChildren();
  updateRepoCount(
    visibleRepos.length,
    filteredRepos.length,
    repoState.allRepos.length
  );

  if (filteredRepos.length === 0) {
    if (showMoreBtn) {
      showMoreBtn.hidden = true;
    }

    const emptyState = document.createElement('div');
    emptyState.className = 'repos-empty';

    const emptyTitle = document.createElement('h3');
    emptyTitle.className = 'repos-empty-title';
    emptyTitle.textContent = 'No repositories match this language';

    const emptyText = document.createElement('p');
    emptyText.className = 'repos-empty-text';
    emptyText.textContent =
      repoState.allRepos.length === 0
        ? 'No public repositories were returned from GitHub right now.'
        : 'No public repositories match the selected programming language. Reset the filter to view all repositories.';

    emptyState.append(emptyTitle, emptyText);

    if (repoState.selectedLanguage !== FILTER_ALL) {
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-secondary';
      resetBtn.textContent = 'Show All Languages';
      resetBtn.addEventListener('click', () => {
        repoState.selectedLanguage = FILTER_ALL;
        repoState.visibleCount = REPOS_PAGE_SIZE;
        if (selectEl) {
          selectEl.value = FILTER_ALL;
        }
        renderFilteredRepos();
      });
      emptyState.appendChild(resetBtn);
    }

    gridEl.appendChild(emptyState);
    return;
  }

  const cards = visibleRepos.map((repo, index) => createRepoCard(repo, index));
  gridEl.append(...cards);

  if (showMoreBtn) {
    const hasMore = visibleRepos.length < filteredRepos.length;
    showMoreBtn.hidden = !hasMore;
    showMoreBtn.textContent = 'Show More';
  }
}

async function loadRepos() {
  if (repoState.isLoading) {
    return;
  }

  repoState.isLoading = true;
  renderLoadingState();

  try {
    const response = await fetch(GITHUB_REPOS_ENDPOINT, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    if (!response.ok) {
      const remaining = response.headers.get('X-RateLimit-Remaining');
      let apiMessage = '';
      try {
        const errPayload = await response.json();
        apiMessage =
          errPayload && typeof errPayload.message === 'string'
            ? errPayload.message
            : '';
      } catch (parseError) {
        apiMessage = '';
      }

      const isRateLimited =
        response.status === 429 ||
        (response.status === 403 &&
          (remaining === '0' ||
            apiMessage.toLowerCase().includes('rate limit')));

      const requestError = new Error(
        isRateLimited ? 'GitHub API rate limit exceeded.' : `HTTP ${response.status}`
      );
      requestError.isRateLimit = isRateLimited;
      throw requestError;
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) {
      throw new Error('Unexpected GitHub API response format.');
    }

    const sortedRepos = [...repos].sort((a, b) => {
      const dateA = new Date(a.updated_at || 0).getTime();
      const dateB = new Date(b.updated_at || 0).getTime();
      return dateB - dateA;
    });

    repoState.allRepos = sortedRepos;
    repoState.visibleCount = REPOS_PAGE_SIZE;

    populateLanguageFilter(sortedRepos);
    renderFilteredRepos();
  } catch (error) {
    if (error && error.isRateLimit) {
      renderReposError(
        'GitHub API rate limit exceeded. Please wait a few minutes and try again.',
        'GitHub Rate Limit Reached'
      );
    } else {
      renderReposError(
        'Unable to load GitHub repositories. Please check your connection and try again.'
      );
    }
  } finally {
    repoState.isLoading = false;
    clearReposStatus();
  }
}

function initGitHubSection() {
  const selectEl = document.querySelector('#repo-language-filter');
  const showMoreBtn = document.querySelector('#repos-show-more-btn');

  if (selectEl) {
    selectEl.addEventListener('change', (event) => {
      repoState.selectedLanguage = event.target.value || FILTER_ALL;
      repoState.visibleCount = REPOS_PAGE_SIZE;
      renderFilteredRepos();
    });
  }

  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      repoState.visibleCount += REPOS_PAGE_SIZE;
      renderFilteredRepos();
    });
  }

  loadRepos();
}

/* ==========================================================================
   2C. Contact Form Validation, Live Character Counter & Accessible Feedback
   ========================================================================== */

const MIN_MESSAGE_LENGTH = 20;
const CONTACT_MESSAGES = {
  nameError: 'Please enter your full name.',
  emailError: 'Please enter a valid email address.',
  messageError: 'Your message must contain at least 20 characters.',
  success: 'Form validated successfully. This is a demo form and no email was sent.',
};

function isValidEmail(rawEmail) {
  const email = String(rawEmail || '').trim();
  if (!email || email.length > 254) {
    return false;
  }

  const emailPattern =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  if (!emailPattern.test(email)) {
    return false;
  }

  const parts = email.split('@');
  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domainPart] = parts;
  if (
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..') ||
    domainPart.includes('..')
  ) {
    return false;
  }

  const domainLabels = domainPart.split('.');
  const tld = domainLabels[domainLabels.length - 1];
  if (!/^[a-zA-Z]{2,}$/.test(tld)) {
    return false;
  }

  return domainLabels.every(
    (label) => label.length > 0 && !label.startsWith('-') && !label.endsWith('-')
  );
}

function setFieldValidationState(inputEl, errorEl, errorMessage) {
  if (!inputEl || !errorEl) {
    return;
  }

  if (errorMessage) {
    inputEl.setAttribute('aria-invalid', 'true');
    inputEl.classList.add('is-invalid');
    inputEl.classList.remove('is-valid');
    errorEl.textContent = errorMessage;
  } else {
    inputEl.setAttribute('aria-invalid', 'false');
    inputEl.classList.remove('is-invalid');
    errorEl.textContent = '';
    if (inputEl.value.trim().length > 0) {
      inputEl.classList.add('is-valid');
    } else {
      inputEl.classList.remove('is-valid');
    }
  }
}

function updateCharacterCounter(messageInput, counterEl) {
  if (!messageInput || !counterEl) {
    return;
  }

  const trimmedLength = messageInput.value.trim().length;
  const isMet = trimmedLength >= MIN_MESSAGE_LENGTH;
  counterEl.textContent = isMet
    ? `${trimmedLength} characters (${MIN_MESSAGE_LENGTH} min met)`
    : `${trimmedLength} / ${MIN_MESSAGE_LENGTH} min characters`;
  counterEl.classList.toggle('is-met', isMet);
}

function showFormSuccess(statusEl, messageText) {
  if (!statusEl) {
    return;
  }

  statusEl.replaceChildren();
  const icon = createSvgIcon('0 0 24 24', [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
    { tag: 'path', attrs: { d: 'M9 12l2 2 4-4' } },
  ]);
  icon.classList.add('form-status-icon');

  const text = document.createElement('span');
  text.textContent = messageText;

  statusEl.append(icon, text);
  statusEl.hidden = false;
}

function hideFormSuccess(statusEl) {
  if (!statusEl || statusEl.hidden) {
    return;
  }
  statusEl.hidden = true;
  statusEl.replaceChildren();
}

function initContactForm() {
  const form = document.querySelector('#contact-form');
  const nameInput = document.querySelector('#contact-name');
  const emailInput = document.querySelector('#contact-email');
  const messageInput = document.querySelector('#contact-message');
  const nameError = document.querySelector('#contact-name-error');
  const emailError = document.querySelector('#contact-email-error');
  const messageError = document.querySelector('#contact-message-error');
  const messageCounter = document.querySelector('#contact-message-counter');
  const statusBanner = document.querySelector('#contact-status');
  const submitBtn = document.querySelector('#contact-submit-btn');

  if (
    !form ||
    !nameInput ||
    !emailInput ||
    !messageInput ||
    !nameError ||
    !emailError ||
    !messageError
  ) {
    return;
  }

  let isSubmitting = false;
  let submitCooldownId = null;

  const validateName = () => {
    const isValid = nameInput.value.trim().length > 0;
    setFieldValidationState(
      nameInput,
      nameError,
      isValid ? '' : CONTACT_MESSAGES.nameError
    );
    return isValid;
  };

  const validateEmail = () => {
    const isValid = isValidEmail(emailInput.value);
    setFieldValidationState(
      emailInput,
      emailError,
      isValid ? '' : CONTACT_MESSAGES.emailError
    );
    return isValid;
  };

  const validateMessage = () => {
    const isValid = messageInput.value.trim().length >= MIN_MESSAGE_LENGTH;
    setFieldValidationState(
      messageInput,
      messageError,
      isValid ? '' : CONTACT_MESSAGES.messageError
    );
    return isValid;
  };

  const fieldConfigs = [
    { input: nameInput, error: nameError, validate: validateName },
    { input: emailInput, error: emailError, validate: validateEmail },
    { input: messageInput, error: messageError, validate: validateMessage },
  ];

  fieldConfigs.forEach(({ input, validate }) => {
    input.addEventListener('input', () => {
      hideFormSuccess(statusBanner);

      if (input === messageInput) {
        updateCharacterCounter(messageInput, messageCounter);
      }

      if (
        input.classList.contains('is-invalid') ||
        input.getAttribute('aria-invalid') === 'true'
      ) {
        validate();
      }
    });

    input.addEventListener('blur', () => {
      if (
        input.value.length > 0 ||
        input.classList.contains('is-invalid') ||
        input.getAttribute('aria-invalid') === 'true'
      ) {
        validate();
      }
    });
  });

  updateCharacterCounter(messageInput, messageCounter);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const results = fieldConfigs.map(({ input, validate }) => ({
      input,
      isValid: validate(),
    }));

    const firstInvalid = results.find((item) => !item.isValid);
    if (firstInvalid) {
      hideFormSuccess(statusBanner);
      firstInvalid.input.focus();
      return;
    }

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
    }

    showFormSuccess(statusBanner, CONTACT_MESSAGES.success);
    form.reset();

    fieldConfigs.forEach(({ input, error }) => {
      setFieldValidationState(input, error, '');
    });
    updateCharacterCounter(messageInput, messageCounter);

    if (submitCooldownId) {
      window.clearTimeout(submitCooldownId);
    }
    submitCooldownId = window.setTimeout(() => {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
      }
    }, 450);
  });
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
    '.about-layout, .skill-group, .contact-info-panel, .contact-form-panel'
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
  initThemeToggle();
  initMobileMenu();
  initProjectsSection();
  initGitHubSection();
  initContactForm();
  initActiveNavOnScroll();
  initSmoothAnchors();
  initScrollToTop();
  initScrollReveal();
});
