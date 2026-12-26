/* Orbitoile : boutons aimantés, grain et icône d'onglet animée. */
const d = document, still = d.documentElement.classList.contains('static');

if (!still) {
  /* boutons aimantés, à la souris seulement */
  const mags = [...d.querySelectorAll('.btn')];
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; for (const b of mags) { const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, near = r.width && Math.abs(x) < r.width / 2 + 46 && Math.abs(y) < r.height / 2 + 46; b.style.translate = near ? `${(x * .14).toFixed(1)}px ${(y * .22).toFixed(1)}px` : ''; } }, { passive: true });

  /* icône d'onglet : le satellite orange tourne autour du globe */
  const ic = d.querySelector('link[rel=icon]'), im = new Image(), cv = d.createElement('canvas'), c = cv.getContext('2d'); cv.width = cv.height = 32; let a = 0;
  im.onload = () => setInterval(() => { if (d.hidden) return; a += .42; const x = 16 + Math.cos(a) * 13, y = 16 + Math.sin(a) * 5.5 - Math.cos(a) * 3, dot = () => { c.fillStyle = '#ff7a1a'; c.beginPath(); c.arc(x, y, 4.2, 0, 7); c.fill(); };
    c.clearRect(0, 0, 32, 32); if (Math.sin(a) < 0) dot(); c.drawImage(im, 3, 3, 26, 26); if (Math.sin(a) >= 0) dot(); try { ic.href = cv.toDataURL(); } catch (e) { /* image protégée */ } }, 220);
  im.src = ic.href;
}

/* grain très léger sur toute la page */
{ const g = d.createElement('canvas'), x = g.getContext('2d'); g.width = g.height = 160; const i = x.createImageData(160, 160); for (let k = 0; k < i.data.length; k += 4) { i.data[k] = i.data[k + 1] = i.data[k + 2] = Math.random() * 255; i.data[k + 3] = 8; } x.putImageData(i, 0, 0); const e = d.createElement('div'); e.className = 'grain'; e.setAttribute('aria-hidden', 'true'); e.style.backgroundImage = `url(${g.toDataURL()})`; d.body.append(e); }

/* menu sur téléphone */
{ const b = d.querySelector('.menu-b'), m = d.querySelector('.menu'); if (b) { const set = o => { b.setAttribute('aria-expanded', o); m.classList.toggle('open', o); }; b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true')); m.addEventListener('click', e => { if (e.target.closest('a')) set(false); }); d.addEventListener('click', e => { if (!e.target.closest('.top')) set(false); }); d.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); } }); } }
