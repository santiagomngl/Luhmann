import './styles.css';

const deck = document.getElementById('deck');
const slides = [...deck.querySelectorAll('.slide')];
const count = document.getElementById('count');
const progress = document.getElementById('progress');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const fsBtn = document.getElementById('fs');
const nav = document.getElementById('nav');
const last = slides.length - 1;

// ---- Halftone dot pattern used on the template slides (0 = small square) ----
const DOT_ROWS = [
  [0, 0, 4, 8, 11, 14, 17, 13, 10, 8],
  [0, 5, 8, 11, 14, 17, 19, 17, 14, 11],
  [0, 0, 4, 8, 11, 14, 17, 13, 11, 8],
  [0, 0, 0, 5, 8, 11, 14, 11, 8, 5],
];
const dotSvg = DOT_ROWS.map((row, y) =>
  row.map((r, x) => {
    const cx = 20 + x * 58;
    const cy = 22 + y * 50;
    return r
      ? `<circle cx="${cx}" cy="${cy}" r="${r}"/>`
      : `<rect x="${cx - 4}" y="${cy - 4}" width="8" height="8"/>`;
  }).join(''),
).join('');
document.querySelectorAll('[data-dots]').forEach((svg) => {
  svg.setAttribute('viewBox', '0 0 580 200');
  svg.setAttribute('fill', '#3d8bf2');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = dotSvg;
});

// ---- Scale the fixed 1600x900 stage to the viewport ----
const fit = () => {
  const s = Math.min(innerWidth / 1600, innerHeight / 900) * 0.96;
  document.documentElement.style.setProperty('--s', s);
};
fit();
addEventListener('resize', fit);

// ---- Slide position ----
const clamp = (i) => Math.max(0, Math.min(last, i));
const current = () => clamp(Math.round(deck.scrollLeft / deck.clientWidth));

const go = (i, smooth = true) => {
  deck.scrollTo({ left: clamp(i) * deck.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
};

let shown = -1;
const update = () => {
  const i = current();
  if (i === shown) return;
  shown = i;
  count.textContent = `${i + 1} / ${slides.length}`;
  progress.style.width = `${((i + 1) / slides.length) * 100}%`;
  prevBtn.disabled = i === 0;
  nextBtn.disabled = i === last;
  slides.forEach((s, n) => s.setAttribute('aria-hidden', String(n !== i)));
  // Shareable deep link to the current slide: #3, #4, ...
  const hash = i === 0 ? location.pathname + location.search : `#${i + 1}`;
  history.replaceState(null, '', hash);
  const title = slides[i].dataset.title;
  document.title = title ? `${title} · Niklas Luhmann and the Zettelkasten` : 'Niklas Luhmann and the Zettelkasten';
};

const slideFromHash = () => {
  const n = parseInt(location.hash.slice(1), 10);
  return Number.isFinite(n) ? clamp(n - 1) : 0;
};

deck.addEventListener('scroll', update, { passive: true });
// Keep the same slide in view when the window is resized or rotated.
addEventListener('resize', () => go(shown < 0 ? 0 : shown, false));
addEventListener('hashchange', () => go(slideFromHash()));

prevBtn.addEventListener('click', () => go(current() - 1));
nextBtn.addEventListener('click', () => go(current() + 1));

// ---- Full screen ----
const toggleFullscreen = () => {
  try {
    const p = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    p?.catch(() => {});
  } catch {
    /* Full screen not available (e.g. iOS Safari) */
  }
};
if (!document.documentElement.requestFullscreen) fsBtn.hidden = true;
fsBtn.addEventListener('click', toggleFullscreen);

// ---- Keyboard ----
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return;
  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ':
      e.preventDefault(); go(current() + 1); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault(); go(current() - 1); break;
    case 'Home': e.preventDefault(); go(0); break;
    case 'End': e.preventDefault(); go(last); break;
    case 'f': case 'F': toggleFullscreen(); break;
    default: break;
  }
});

// ---- Fade the controls out while presenting; show again on pointer movement ----
let idleTimer;
const wake = () => {
  nav.classList.remove('idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => nav.classList.add('idle'), 2500);
};
['pointermove', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, wake, { passive: true }));
wake();

// ---- Start on the slide named in the URL ----
go(slideFromHash(), false);
update();
