(() => {
  'use strict';

  const root = document.documentElement;
  const get = (id) => document.getElementById(id);
  const media = matchMedia('(max-width: 720px)');
  const sidebar = get('sidebar');
  const lessonNav = get('lesson-nav');
  const menu = get('mobile-menu');
  const menuToggle = get('menu-toggle');

  function updateNavigation() {
    if (media.matches) {
      menu.append(lessonNav);
    } else {
      menu.close();
      sidebar.append(lessonNav);
      const active = lessonNav.querySelector('[aria-current="page"]');
      if (active && active.getBoundingClientRect().bottom > sidebar.getBoundingClientRect().bottom) {
        sidebar.scrollTop = active.offsetTop - sidebar.clientHeight + active.offsetHeight + 14;
      }
    }
  }

  menuToggle.addEventListener('click', () => menu.showModal());
  get('menu-close').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    if (media.matches) menuToggle.focus();
  });
  media.addEventListener('change', updateNavigation);
  menuToggle.hidden = false;
  root.classList.add('js');
  updateNavigation();

  function readTheme() {
    try {
      return localStorage.getItem('learn-supernova-theme');
    } catch {
      return null;
    }
  }

  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeToggle = get('theme-toggle');

  function darkTheme() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  }

  function setThemeLabel() {
    themeToggle.setAttribute('aria-label', darkTheme() ? 'Use light theme' : 'Use dark theme');
    themeToggle.firstElementChild.textContent = darkTheme() ? '☀' : '☾';
  }

  const theme = readTheme();
  if (theme === 'dark' || theme === 'light') root.dataset.theme = theme;
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = darkTheme() ? 'light' : 'dark';
    try {
      localStorage.setItem('learn-supernova-theme', root.dataset.theme);
    } catch {
      // The current page can still use the selected theme.
    }
    setThemeLabel();
  });
  systemTheme.addEventListener('change', setThemeLabel);
  setThemeLabel();
  themeToggle.hidden = false;

  const search = get('search-dialog');
  const openSearch = get('search-open');
  const searchInput = get('search-input');
  const searchResults = get('search-results');
  const searchStatus = get('search-status');

  function renderSearch() {
    const terms = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = window.LESSONS.filter((lesson) => {
      const haystack = [lesson.title, lesson.description, lesson.keywords].join(' ').toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
    searchStatus.textContent = matches.length ? '' : 'No matching lessons.';
    searchResults.replaceChildren();

    for (const lesson of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('strong');
      const description = document.createElement('span');
      link.href = document.body.dataset.root + lesson.path;
      title.textContent = lesson.title;
      description.textContent = lesson.description;
      link.append(title, description);
      item.append(link);
      searchResults.append(item);
    }
  }

  function showSearch() {
    if (menu.open || search.open) return;
    renderSearch();
    search.showModal();
    searchInput.focus();
  }

  openSearch.addEventListener('click', showSearch);
  get('search-close').addEventListener('click', () => search.close());
  search.addEventListener('close', () => openSearch.focus());
  searchInput.addEventListener('input', renderSearch);
  searchInput.addEventListener('keydown', (event) => {
    const first = searchResults.querySelector('a');
    if (first && event.key === 'Enter') first.click();
    if (first && event.key === 'ArrowDown') {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !menu.open) {
      event.preventDefault();
      showSearch();
    }
  });
  openSearch.hidden = false;

  for (const block of document.querySelectorAll('pre.copyable')) {
    const container = document.createElement('div');
    container.className = 'code-panel';
    const actions = document.createElement('div');
    actions.className = 'code-actions';
    const button = document.createElement('button');
    button.className = 'copy-button';
    button.type = 'button';
    button.textContent = 'Copy code';
    button.addEventListener('click', async () => {
      const code = block.querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Text selected';
      }
      setTimeout(() => { button.textContent = 'Copy code'; }, 1600);
    });
    block.tabIndex = 0;
    block.before(container);
    actions.append(button);
    container.append(actions, block);
  }

  const filter = get('atlas-filter');
  if (filter) {
    const groups = [...document.querySelectorAll('.atlas-group')];
    const counter = get('atlas-count');
    const priorOpenStates = new Map();
    let filtering = false;
    filter.hidden = false;
    filter.addEventListener('input', () => {
      const query = filter.value.trim().toLowerCase();
      if (query && !filtering) {
        for (const group of groups) priorOpenStates.set(group, group.open);
      }
      let count = 0;
      for (const group of groups) {
        let visible = 0;
        for (const item of group.querySelectorAll('li')) {
          item.hidden = !item.textContent.toLowerCase().includes(query);
          if (!item.hidden) visible++;
        }
        group.hidden = visible === 0;
        if (query) group.open = visible > 0;
        else if (filtering) group.open = priorOpenStates.get(group);
        count += visible;
      }
      filtering = Boolean(query);
      counter.textContent = `${count} tracked ${count === 1 ? 'path' : 'paths'}`;
    });
  }
})();
