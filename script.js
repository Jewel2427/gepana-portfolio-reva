// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fade section panels in as they scroll into view
const revealEls = document.querySelectorAll('.panel');
revealEls.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Highlight the menu link of the section on screen ("Home" when at the top)
const links = document.querySelectorAll('.nav-links a');
function setActive() {
  let current = 'top';
  links.forEach(a => {
    const id = a.getAttribute('href').slice(1);
    const el = id !== 'top' && document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 160) current = id;
  });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();

// Light / dark switch (choice is remembered on this device)
const root = document.documentElement;
const toggles = document.querySelectorAll('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function applyTheme(light) {
  if (light) root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
  themeMeta.setAttribute('content', light ? '#F7F4EC' : '#07131B');
  toggles.forEach(t => t.setAttribute('aria-label', light ? 'Switch to dark version' : 'Switch to light version'));
}
applyTheme(root.getAttribute('data-theme') === 'light');
toggles.forEach(t => t.addEventListener('click', () => {
  const light = root.getAttribute('data-theme') !== 'light';
  applyTheme(light);
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
}));

// Sidebar opens as a drawer on phones and tablets
const menuBtn = document.querySelector('.menu-btn');
function setMenu(open) {
  document.body.classList.toggle('side-open', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('side-open')));
document.querySelector('.side-scrim').addEventListener('click', () => setMenu(false));
document.querySelectorAll('.sidebar a[href^="#"]').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
