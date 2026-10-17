document.documentElement.classList.remove('no-js');

const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const header = document.querySelector('.site-header');

/* ---------- Menú móvil ---------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menuToggle.innerHTML = `<svg class="i" aria-hidden="true"><use href="#i-${open ? 'x' : 'menu'}"/></svg>`;
  document.body.classList.toggle('no-scroll', open);
}
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
$$('a', navLinks).forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuToggle.focus(); }
});
window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

/* ---------- Cabecera y botón flotante ---------- */
const whatsappFloat = document.querySelector('.whatsapp-float');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 45);
  whatsappFloat.classList.toggle('show', y > window.innerHeight * 0.6);
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
requestAnimationFrame(onScroll);

/* ---------- Apariciones ---------- */
const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((element) => revealObserver.observe(element));

document.getElementById('year').textContent = new Date().getFullYear();
