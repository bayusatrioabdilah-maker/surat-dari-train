// Scroll reveal: show each section gently as it enters the viewport.
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Photo lightbox for the three Uut portraits.
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
let lastFocusedElement = null;

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll('.photo-card').forEach((card) => {
  card.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lastFocusedElement = card;
    lightboxImage.src = card.dataset.full || '';
    lightboxImage.alt = card.querySelector('img')?.alt || 'Foto Uut';
    lightboxCaption.textContent = card.dataset.caption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('is-open')) {
    closeLightbox();
  }
});

// A small closing note. Nothing is stored or sent anywhere.
const sealButton = document.getElementById('sealButton');
const finalResponse = document.getElementById('finalResponse');
sealButton?.addEventListener('click', () => {
  if (finalResponse) {
    finalResponse.textContent = 'Kalau kamu tersenyum saat membaca ini, berarti suratnya sampai. ♡';
  }
  sealButton.textContent = 'Pesan sudah sampai ♥';
  sealButton.disabled = true;
});
