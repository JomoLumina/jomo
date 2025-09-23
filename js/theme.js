// theme.js
let vantaEffect;
const html = document.querySelector('html');

export const initTheme = () => {
  const savedTheme = localStorage.getItem('theme') ||
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  html.classList.add(savedTheme);

  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    updateVantaTheme();
  });

  updateVantaTheme();
};

export const updateVantaTheme = () => {
  const isDark = html.classList.contains('dark');
  if (vantaEffect) vantaEffect.destroy();
  vantaEffect = VANTA.NET({
    el: "#vanta-bg",
    color: isDark ? 0x7c3aed : 0x5b21b6,
    backgroundColor: isDark ? 0x111827 : 0xf3f4f6,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200,
    minWidth: 200,
    scale: 1,
    scaleMobile: 1,
    points: 12,
    maxDistance: 22,
    spacing: 17
  });
};

// Mobile Menu Toggle
export const initMobileMenu = () => {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuButton?.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
};
