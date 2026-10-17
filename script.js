document.documentElement.classList.remove('no-js');

const byId = (id) => document.getElementById(id);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.site-header');

/* ---------- Bloqueo de scroll compartido por menú y modales ---------- */
const scrollLocks = new Set();
function lockScroll(key, locked) {
  if (locked) scrollLocks.add(key); else scrollLocks.delete(key);
  document.body.classList.toggle('no-scroll', scrollLocks.size > 0);
}

/* ---------- Modales accesibles (foco atrapado y restaurado) ---------- */
let lastFocus = null;
function openModal(modal) {
  lastFocus = document.activeElement;
  modal.hidden = false;
  lockScroll(modal.id, true);
  const focusable = modal.querySelector('button:not([disabled]), a[href]:not([tabindex="-1"])');
  if (focusable) focusable.focus({ preventScroll: true });
}
function closeModal(modal) {
  if (modal.hidden) return;
  modal.hidden = true;
  lockScroll(modal.id, false);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
function trapFocus(event) {
  const modal = document.querySelector('.modal:not([hidden])');
  if (!modal || event.key !== 'Tab') return;
  const items = $$('button:not([disabled]), a[href]:not([tabindex="-1"]), input', modal).filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

/* ---------- Galería: filtros ---------- */
const galleryItems = $$('.gallery-item');
const galleryModal = byId('galleryModal');
const modalImage = byId('modalImage');
const modalCaption = byId('modalCaption');
let visibleGallery = galleryItems;
let activePhoto = 0;

$$('.gallery-filters button').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $$('.gallery-filters button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    galleryItems.forEach((item) => { item.hidden = filter !== 'all' && item.dataset.category !== filter; });
    visibleGallery = galleryItems.filter((item) => !item.hidden);
  });
});

/* ---------- Galería: visor ---------- */
function preload(src) { const img = new Image(); img.src = src; }
function showPhoto(index) {
  activePhoto = (index + visibleGallery.length) % visibleGallery.length;
  const item = visibleGallery[activePhoto];
  const thumb = item.querySelector('img');
  modalImage.classList.add('loading');
  modalImage.onload = () => modalImage.classList.remove('loading');
  modalImage.src = item.dataset.full;
  modalImage.alt = thumb ? thumb.alt : item.dataset.label;
  modalCaption.textContent = `${item.dataset.label} · ${activePhoto + 1} / ${visibleGallery.length}`;
  [1, -1].forEach((step) => preload(visibleGallery[(activePhoto + step + visibleGallery.length) % visibleGallery.length].dataset.full));
}
galleryItems.forEach((item) => item.addEventListener('click', () => {
  showPhoto(visibleGallery.indexOf(item));
  openModal(galleryModal);
}));
byId('prevPhoto').addEventListener('click', (event) => { event.stopPropagation(); showPhoto(activePhoto - 1); });
byId('nextPhoto').addEventListener('click', (event) => { event.stopPropagation(); showPhoto(activePhoto + 1); });
galleryModal.addEventListener('click', (event) => {
  if (event.target === galleryModal || event.target.closest('[data-close-modal]')) closeModal(galleryModal);
});

let touchX = null;
galleryModal.addEventListener('touchstart', (event) => { touchX = event.changedTouches[0].clientX; }, { passive: true });
galleryModal.addEventListener('touchend', (event) => {
  if (touchX === null) return;
  const delta = event.changedTouches[0].clientX - touchX;
  if (Math.abs(delta) > 50) showPhoto(activePhoto + (delta < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

/* ---------- Menú móvil ---------- */
const menuToggle = byId('menuToggle');
const navLinks = byId('navLinks');
const menuIcon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menuToggle.innerHTML = menuIcon(open ? 'x' : 'menu');
  lockScroll('menu', open);
}
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
$$('a', navLinks).forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

/* ---------- Cabecera, botón flotante y enlace activo ---------- */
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

const navMap = new Map($$('a[href^="#"]', navLinks).filter((a) => !a.classList.contains('button')).map((a) => [a.getAttribute('href').slice(1), a]));
const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  navMap.forEach((link, id) => link.classList.toggle('active', id === entry.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
navMap.forEach((_, id) => { const section = byId(id); if (section) sectionObserver.observe(section); });

/* ---------- Modal de descarga ---------- */
const downloadModal = byId('downloadModal');
const followStep = byId('followStep');
const confirmStep = byId('confirmStep');
const followCheck = byId('followCheck');
const downloadLink = byId('downloadLink');
function updateDownload() {
  const enabled = followCheck.checked;
  downloadLink.classList.toggle('disabled', !enabled);
  downloadLink.setAttribute('aria-disabled', String(!enabled));
  downloadLink.tabIndex = enabled ? 0 : -1;
}
function closeDownload() {
  closeModal(downloadModal);
  followStep.hidden = false;
  confirmStep.hidden = true;
  followCheck.checked = false;
  updateDownload();
}
$$('.open-download').forEach((button) => button.addEventListener('click', () => openModal(downloadModal)));
byId('alreadyFollow').addEventListener('click', () => { followStep.hidden = true; confirmStep.hidden = false; followCheck.focus(); });
document.querySelector('[data-close-download]').addEventListener('click', closeDownload);
downloadModal.addEventListener('click', (event) => { if (event.target === downloadModal) closeDownload(); });
followCheck.addEventListener('change', updateDownload);

/* ---------- Teclado ---------- */
document.addEventListener('keydown', (event) => {
  trapFocus(event);
  if (event.key === 'Escape') {
    closeModal(galleryModal);
    closeDownload();
    if (navLinks.classList.contains('open')) { setMenu(false); menuToggle.focus(); }
  }
  if (!galleryModal.hidden && event.key === 'ArrowLeft') showPhoto(activePhoto - 1);
  if (!galleryModal.hidden && event.key === 'ArrowRight') showPhoto(activePhoto + 1);
});

/* ---------- Contadores y apariciones ---------- */
if ('IntersectionObserver' in window && !reduceMotion) {
  const counterObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const end = Number(element.dataset.count);
    const suffix = element.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = `${Math.round(ease(progress) * end)}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    observer.unobserve(element);
  }), { threshold: 0.5 });
  $$('[data-count]').forEach((counter) => {
    counter.textContent = `0${counter.dataset.suffix || ''}`;
    counterObserver.observe(counter);
  });
}

const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((element) => revealObserver.observe(element));

/* ---------- Formulario de reserva ---------- */
const bookingForm = byId('bookingForm');
const formNote = byId('formNote');
const eventDate = byId('eventDate');
eventDate.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  bookingForm.classList.add('was-validated');
  if (!bookingForm.checkValidity()) {
    formNote.classList.add('error');
    formNote.textContent = 'Revisa los campos obligatorios marcados con *.';
    const firstInvalid = bookingForm.querySelector(':invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  formNote.classList.remove('error');
  const data = new FormData(bookingForm);
  const date = data.get('date') ? new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Sin especificar';
  const text = `Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\nTeléfono: ${data.get('phone')}\nFecha: ${date}\nTipo de evento: ${data.get('event')}\n\nMensaje:\n${data.get('message') || 'Sin mensaje'}`;
  const channel = event.submitter ? event.submitter.dataset.channel : 'email';

  if (channel === 'whatsapp') {
    formNote.textContent = 'Abriendo WhatsApp con tu solicitud…';
    window.open(`https://wa.me/34637404337?text=${encodeURIComponent(`Hola Robles, quiero reservar una fecha.\n\n${text}`)}`, '_blank', 'noopener');
    return;
  }
  const subject = encodeURIComponent(`Solicitud de reserva · ${data.get('event') || 'Evento'}`);
  formNote.textContent = 'Abriendo tu gestor de correo para enviar la solicitud a BookingRoblesDJ@gmail.com.';
  window.location.href = `mailto:BookingRoblesDJ@gmail.com?subject=${subject}&body=${encodeURIComponent(text)}`;
});

byId('year').textContent = new Date().getFullYear();
