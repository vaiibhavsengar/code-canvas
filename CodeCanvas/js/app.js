/**
 * CodeCanvas — App Module
 * Main initialisation and shared interaction logic.
 */

const App = (() => {

  /**
   * Bootstrap every module and bind global event handlers.
   */
  function init() {
    Theme.init();
    Search.init();
    initMobileMenu();
    initSmoothScroll();
    initCopyButtons();
    initScrollHeader();
  }

  /* ---- Mobile Menu ---- */
  function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu   = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('active');
      toggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close the menu when a link inside it is clicked */
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Smooth Scroll for anchor links ---- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80; /* header height + padding */
          const top    = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* ---- Copy-to-clipboard on snippet cards ---- */
  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const codeBlock = btn.closest('.snippet-card')?.querySelector('code');
        if (!codeBlock) return;

        try {
          await navigator.clipboard.writeText(codeBlock.textContent);
          const original = btn.textContent;
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('copied');
          }, 2000);
        } catch (err) {
          /* Fallback for older browsers or insecure contexts */
          const textarea = document.createElement('textarea');
          textarea.value = codeBlock.textContent;
          textarea.style.position = 'fixed';
          textarea.style.opacity  = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);

          const original = btn.textContent;
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('copied');
          }, 2000);
        }
      });
    });
  }

  /* ---- Add a shadow to the header once the user scrolls ---- */
  function initScrollHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.pageYOffset > 20);
    }, { passive: true });
  }

  /* ---- Boot ---- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { init };
})();
