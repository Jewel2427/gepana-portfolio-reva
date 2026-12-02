// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fade sections in as they scroll into view
const revealEls = document.querySelectorAll('.section, .hero');
revealEls.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Highlight the menu link of the section on screen
const links = document.querySelectorAll('.nav-links a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function setActive() {
  let current = null;
  sections.forEach(s => { if (s.getBoundingClientRect().top < 140) current = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();
