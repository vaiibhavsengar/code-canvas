/**
 * CodeCanvas — Search Module
 * Real-time filtering of .searchable items across the page.
 */

const Search = (() => {
  let searchInput;
  let searchableItems;
  let sections;
  let noResultsEl;

  /**
   * Initialise the search module.
   */
  function init() {
    searchInput    = document.getElementById('searchInput');
    searchableItems = document.querySelectorAll('.searchable');
    sections       = document.querySelectorAll('.searchable-section');
    noResultsEl    = document.getElementById('noResults');

    if (!searchInput) return;

    searchInput.addEventListener('input', debounce(handleSearch, 150));

    /* If the URL contains ?q=..., pre-fill and run the search */
    const params = new URLSearchParams(window.location.search);
    const query  = params.get('q');
    if (query) {
      searchInput.value = query;
      handleSearch();
    }
  }

  /**
   * Filter visible items based on the search input value.
   */
  function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();

    if (!query) {
      showAll();
      return;
    }

    let totalVisible = 0;

    searchableItems.forEach(item => {
      const keywords = (item.dataset.keywords || '').toLowerCase();
      const text     = item.textContent.toLowerCase();
      const isMatch  = keywords.includes(query) || text.includes(query);

      item.style.display = isMatch ? '' : 'none';
      if (isMatch) totalVisible++;
    });

    /* Hide section wrappers that contain no visible items */
    sections.forEach(section => {
      const visible = section.querySelectorAll('.searchable:not([style*="display: none"])');
      section.style.display = visible.length > 0 ? '' : 'none';
    });

    /* Show / hide the "no results" message */
    if (noResultsEl) {
      noResultsEl.style.display = totalVisible === 0 ? 'flex' : 'none';
    }
  }

  /**
   * Reset all items and sections to visible.
   */
  function showAll() {
    searchableItems.forEach(item  => (item.style.display = ''));
    sections.forEach(section      => (section.style.display = ''));
    if (noResultsEl) noResultsEl.style.display = 'none';
  }

  /**
   * Simple debounce utility.
   */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  return { init };
})();
