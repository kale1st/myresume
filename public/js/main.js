/**
 * azizkale.com — page behaviour
 *
 * All content is plain HTML, so the page works without JavaScript.
 * This file only adds small enhancements:
 *   1. the mobile menu (burger button)
 *   2. the current year in the footer
 *
 * It is loaded with `defer`, so the HTML is fully parsed when it runs.
 */
'use strict';

/** Same breakpoint as in css/style.css: above it the normal nav is shown. */
const DESKTOP_QUERY = '(min-width: 901px)';

/**
 * Opens and closes the mobile menu.
 *
 * The button's `aria-expanded` attribute is the single source of truth:
 * CSS uses it to draw the "X", screen readers use it to announce the state.
 */
function setupMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  if (!toggle || !menu) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Choosing a link scrolls to its section, so the menu can close.
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // Escape closes the menu and gives focus back to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // When the window grows to desktop size the mobile menu is not needed any more.
  window.matchMedia(DESKTOP_QUERY).addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

/** Keeps "© <year>" in the footer up to date without editing the HTML every January. */
function showCurrentYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = year;
  });
}

setupMobileMenu();
showCurrentYear();
