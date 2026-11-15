import './styles/styles.scss';

// Mobile navbar toggle functionality
document.addEventListener('DOMContentLoaded', () => {
  const navToggleBtn = document.querySelector('[data-nav-toggle-btn]');
  const navbar = document.querySelector('[data-navbar]');
  const overlay = document.querySelector('[data-overlay]');
  const navLinks = document.querySelectorAll('.navbar-link');

  if (navToggleBtn && navbar && overlay) {
    const toggleNav = () => {
      navbar.classList.toggle('active');
      overlay.classList.toggle('active');
    };

    navToggleBtn.addEventListener('click', toggleNav);
    overlay.addEventListener('click', toggleNav);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navbar.classList.remove('active');
        overlay.classList.remove('active');
      });
    });
  }
});
