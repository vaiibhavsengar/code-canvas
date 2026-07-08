/**
 * CodeCanvas — Theme Module
 * Handles dark / light mode with localStorage persistence.
 */

const Theme = (() => {
  const STORAGE_KEY = 'codecanvas-theme';
  const DARK  = 'dark';
  const LIGHT = 'light';

  /**
   * Determine the preferred theme: saved value → OS preference → dark.
   */
  function getPreferred() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === DARK || stored === LIGHT) return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? LIGHT : DARK;
  }

  /**
   * Apply a theme to the document and persist it.
   */
  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleIcon(theme);
  }

  /**
   * Swap visibility of the sun / moon icons inside the toggle button.
   */
  function updateToggleIcon(theme) {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const sunIcon  = toggle.querySelector('.icon-sun');
    const moonIcon = toggle.querySelector('.icon-moon');

    if (sunIcon && moonIcon) {
      // In dark mode show the sun (switch-to-light), in light show the moon.
      sunIcon.style.display  = theme === DARK  ? 'block' : 'none';
      moonIcon.style.display = theme === LIGHT ? 'block' : 'none';
    }
  }

  /**
   * Toggle between dark and light.
   */
  function toggle() {
    const current = document.documentElement.getAttribute('data-theme') || DARK;
    apply(current === DARK ? LIGHT : DARK);
  }

  /**
   * Initialise: apply saved theme and bind the toggle button.
   */
  function init() {
    apply(getPreferred());

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggle);
    }
  }

  return { init, toggle };
})();
