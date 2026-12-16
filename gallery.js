const gallery = document.querySelector('.gallery');
const slides = Array.from(gallery.querySelectorAll('img'));
const modal = document.querySelector('dialog');
let index = 0;
function show(i) {
  index = (i + slides.length) % slides.length;
  const target = modal.querySelector('img');
  target.src = slides[index].src;
  target.alt = slides[index].alt;
  modal.querySelector('div').textContent = target.alt + ' · ' + (index + 1) + ' / ' + slides.length;
  if (!modal.open) modal.showModal();
}
document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => show(Number(button.dataset.open));
});
function move(dir) {
  if (modal.open) return show(index + dir);
  const max = gallery.scrollWidth - gallery.clientWidth;
  const pos = gallery.scrollLeft;
  const step = slides[1].parentNode.offsetLeft - slides[0].parentNode.offsetLeft;
  const left = dir < 0 && pos < 2 ? max : dir > 0 && pos >= max - 2 ? 0 : pos + dir * step;
  gallery.scrollTo({left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
document.querySelectorAll('.prev,.next').forEach(button => {
  button.onclick = () => move(button.classList.contains('prev') ? -1 : 1);
});
modal.querySelector('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onkeydown = e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
};
let start;
modal.ontouchstart = e => {start = e.touches[0].clientX;};
modal.ontouchend = e => {
  const d = e.changedTouches[0].clientX - start;
  if (Math.abs(d) > 40) move(Math.sign(-d));
};
