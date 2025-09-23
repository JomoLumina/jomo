// main.js
import { initSections } from './partials.js';
import { initTheme, initMobileMenu } from './theme.js';
import { initContactForm } from './contact.js';

// Load all HTML sections
initSections();

// Initialize Theme & Mobile Menu
initTheme();
initMobileMenu();

// Initialize Charts and Skill Animations
document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

// Initialize AOS
AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
