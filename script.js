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

// Retractable sidebar on laptops and desktops (choice is remembered on this device)
(() => {
  const root = document.documentElement;
  const btn = document.querySelector(".collapse-btn");
  if (!btn) return;
  document.querySelectorAll(".side-links a").forEach((a) => a.setAttribute("title", a.textContent.trim()));
  const sync = () => {
    const collapsed = root.classList.contains("side-collapsed");
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    btn.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
    btn.setAttribute("title", collapsed ? "Expand sidebar" : "Collapse sidebar");
  };
  sync();
  btn.addEventListener("click", () => {
    const collapsed = root.classList.toggle("side-collapsed");
    try { localStorage.setItem("sidebar", collapsed ? "collapsed" : "open"); } catch (e) {}
    sync();
  });
})();
