const gallery = [
  { src: 'assets/dj-crowd-street_d2edfd28.jpg', label: 'Fiestas Patronales · Calle llena', categories: ['outdoor'] },
  { src: 'assets/club1_cropped_dc641c4c.jpg', label: 'Club Night · Red Bull', categories: ['club'] },
  { src: 'assets/club3_cropped_3d4713c0.jpg', label: 'Club Night · Vibes', categories: ['club'] },
  { src: 'assets/dj-silhouette-smoke_b1d64ba2.jpg', label: 'Club Night · Humo y Luces', categories: ['club'] },
  { src: 'assets/dj-outdoor-yellow1_928b5bfe.jpg', label: 'Fiestas Patronales · Agosto 2025', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow2_2525c0b6.jpg', label: 'Fiestas Patronales · En el mix', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow3_decb004d.jpg', label: 'Fiestas Patronales · Concentración', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow4_e28898b9.jpg', label: 'Fiestas Patronales · Detalle', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow5_581d958d.jpg', label: 'Fiestas Patronales · Perfil', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow6_156346c3.jpg', label: 'Fiestas Patronales · Setup', categories: ['outdoor'] },
  { src: 'assets/dj-outdoor-yellow7_b70832bd.jpg', label: 'Fiestas Patronales · Auricular', categories: ['outdoor'] },
  { src: 'assets/club2_cropped_ed49cae8.jpg', label: 'Club · Red Bull Stage', categories: ['club'] },
  { src: 'assets/dj-purple-mixing_b81394d4.jpg', label: 'Club · Luces Moradas', categories: ['club'] },
  { src: 'assets/dj-blue-intense_2b89ba7e.jpg', label: 'Club · Intensidad Azul', categories: ['club'] },
  { src: 'assets/dj-pioneer-mixing_af09eecf.jpg', label: 'Club · Pioneer DJ', categories: ['club'] },
  { src: 'assets/dj-live-blue_441244a4.jpg', label: 'Club · Actuación en Vivo', categories: ['club'] },
  { src: 'assets/club1_cropped_dc641c4c.jpg', label: 'Club · Buenas Vibras', categories: ['club'] },
  { src: 'assets/dj-red-portrait_60a1ee57.jpg', label: 'Retrato · Luz Roja', categories: ['studio'] },
  { src: 'assets/dj-black-tshirt_c6a24f01.jpg', label: 'Estudio · Black', categories: ['studio'] },
  { src: 'assets/dj-headphones-hands_138a23cc.jpg', label: 'Auriculares', categories: ['studio'] },
  { src: 'assets/dj-jacket-side_36467e03.jpg', label: 'Perfil', categories: ['studio'] }
];

const byId = (id) => document.getElementById(id);
const galleryGrid = byId('galleryGrid');
const galleryModal = byId('galleryModal');
const modalImage = byId('modalImage');
const modalCaption = byId('modalCaption');
let visibleGallery = gallery;
let activePhoto = 0;

function renderGallery(filter = 'all') {
  visibleGallery = filter === 'all' ? gallery.filter((item) => !item.categories.includes('studio')) : gallery.filter((item) => item.categories.includes(filter));
  galleryGrid.innerHTML = visibleGallery.map((item, index) => `<button type="button" class="gallery-item" data-index="${index}" aria-label="Ampliar ${item.label}"><img src="${item.src}" alt="${item.label}" loading="lazy"><span>${item.label}</span></button>`).join('');
  galleryGrid.querySelectorAll('.gallery-item').forEach((button) => button.addEventListener('click', () => openPhoto(Number(button.dataset.index))));
}

function openPhoto(index) {
  activePhoto = index;
  const item = visibleGallery[activePhoto];
  modalImage.src = item.src;
  modalImage.alt = item.label;
  modalCaption.textContent = `${item.label} · ${activePhoto + 1} / ${visibleGallery.length}`;
  galleryModal.classList.add('open');
  galleryModal.setAttribute('aria-hidden', 'false');
}

function movePhoto(direction) { openPhoto((activePhoto + direction + visibleGallery.length) % visibleGallery.length); }

document.querySelectorAll('.gallery-filters button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.gallery-filters button').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    renderGallery(button.dataset.filter);
  });
});

byId('prevPhoto').addEventListener('click', (event) => { event.stopPropagation(); movePhoto(-1); });
byId('nextPhoto').addEventListener('click', (event) => { event.stopPropagation(); movePhoto(1); });
galleryModal.addEventListener('click', (event) => { if (event.target === galleryModal || event.target.matches('[data-close-modal]')) closeGallery(); });
function closeGallery() { galleryModal.classList.remove('open'); galleryModal.setAttribute('aria-hidden', 'true'); }

const menuToggle = byId('menuToggle');
const navLinks = byId('navLinks');
menuToggle.addEventListener('click', () => { const open = navLinks.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.textContent = open ? '×' : '☰'; });
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰'; }));

window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 45));

const downloadModal = byId('downloadModal');
const followStep = byId('followStep');
const confirmStep = byId('confirmStep');
document.querySelectorAll('.open-download').forEach((button) => button.addEventListener('click', () => { downloadModal.classList.add('open'); downloadModal.setAttribute('aria-hidden', 'false'); }));
byId('alreadyFollow').addEventListener('click', () => { followStep.hidden = true; confirmStep.hidden = false; });
document.querySelector('[data-close-download]').addEventListener('click', closeDownload);
downloadModal.addEventListener('click', (event) => { if (event.target === downloadModal) closeDownload(); });
function closeDownload() { downloadModal.classList.remove('open'); downloadModal.setAttribute('aria-hidden', 'true'); followStep.hidden = false; confirmStep.hidden = true; byId('followCheck').checked = false; updateDownload(); }
function updateDownload() { const enabled = byId('followCheck').checked; const link = byId('downloadLink'); link.classList.toggle('disabled', !enabled); link.setAttribute('aria-disabled', String(!enabled)); }
byId('followCheck').addEventListener('change', updateDownload);

document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeGallery(); closeDownload(); } if (galleryModal.classList.contains('open') && event.key === 'ArrowLeft') movePhoto(-1); if (galleryModal.classList.contains('open') && event.key === 'ArrowRight') movePhoto(1); });

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (!entry.isIntersecting) return; const element = entry.target; const end = Number(element.dataset.count); const suffix = element.dataset.suffix || ''; const duration = 1500; const start = performance.now(); function update(now) { const progress = Math.min((now - start) / duration, 1); element.textContent = `${Math.floor(progress * end)}${suffix}`; if (progress < 1) requestAnimationFrame(update); } requestAnimationFrame(update); observer.unobserve(element); }), { threshold: .5 });
counters.forEach((counter) => counterObserver.observe(counter));

const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

byId('bookingForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Solicitud de reserva · ${data.get('event') || 'Evento'}`);
  const body = encodeURIComponent(`Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\nTeléfono: ${data.get('phone')}\nFecha: ${data.get('date') || 'Sin especificar'}\nTipo de evento: ${data.get('event')}\n\nMensaje:\n${data.get('message') || 'Sin mensaje'}`);
  byId('formNote').textContent = 'Abriendo tu gestor de correo para enviar la solicitud a BookingRoblesDJ@gmail.com.';
  window.location.href = `mailto:BookingRoblesDJ@gmail.com?subject=${subject}&body=${body}`;
});

renderGallery();
