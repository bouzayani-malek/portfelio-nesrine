// Nav background on scroll + mobile menu
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
});

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .skills').forEach(el => io.observe(el));

// Lightbox — navigates within the images of the same section
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCount = lb.querySelector('.lb-count');
let group = [], idx = 0;

function show(i) {
  idx = (i + group.length) % group.length;
  const a = group[idx];
  lbImg.src = a.getAttribute('href');
  lbImg.alt = a.dataset.cap || '';
  lbCount.textContent = `${a.dataset.cap ? a.dataset.cap + '  ·  ' : ''}${idx + 1} / ${group.length}`;
}
function open(a) {
  group = [...a.closest('section').querySelectorAll('a.lb')];
  show(group.indexOf(a));
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function close() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.removeAttribute('src');
}

document.querySelectorAll('a.lb').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(a); }));
lb.querySelector('.lb-close').addEventListener('click', close);
lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});
