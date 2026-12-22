export function initNavigation() {
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  if (!sidebar) return;

  const closeMenu = () => {
    sidebar.classList.add('-translate-x-full');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Buka menu');
  };

  menuToggle?.addEventListener('click', () => {
    const wasClosed = sidebar.classList.contains('-translate-x-full');
    sidebar.classList.toggle('-translate-x-full');
    menuToggle.setAttribute('aria-expanded', String(wasClosed));
    menuToggle.setAttribute('aria-label', wasClosed ? 'Tutup menu' : 'Buka menu');
  });

  sidebar.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) sidebar.classList.remove('-translate-x-full');
    else closeMenu();
  });

  const links = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }
}
