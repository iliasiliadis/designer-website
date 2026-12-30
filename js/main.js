// Full-screen menu
const root = document.documentElement;
const menuBtn = document.querySelector('.menu-btn');
const setMenu = (open) => {
  root.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  // Keep keyboard focus inside the menu while it is open
  document.querySelectorAll('main, footer').forEach((el) => (el.inert = open));
};
menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

// Solid header once the page scrolls
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Fade sections in as they appear
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

// Contact form: opens the visitor's email app with the enquiry filled in.
// Replace with a form service or your own server to receive messages directly.
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `${d.get('type')} enquiry from ${d.get('name')}`;
    const body = `${d.get('message')}\n\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone') || '-'}`;
    window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector('.form-note').textContent =
      `Your email app should now open with the message ready to send. If it does not, write to ${form.dataset.to}.`;
  });
}
