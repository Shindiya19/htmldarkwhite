const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const label = document.querySelector('.theme-toggle__label');

const storageKey = 'elegant-switch-theme';

function getPreferredTheme() {
  const storedTheme = window.localStorage.getItem(storageKey);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';
  root.dataset.theme = nextTheme;
  toggle.setAttribute('aria-pressed', nextTheme === 'dark' ? 'true' : 'false');
  toggle.setAttribute('aria-label', nextTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  label.textContent = nextTheme === 'dark' ? 'Dark mode' : 'Light mode';
  window.localStorage.setItem(storageKey, nextTheme);
}

applyTheme(getPreferredTheme());

toggle.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});