/* Orbitoile : choisit avant le premier affichage entre le voyage animé et la version fixe
   (mouvement réduit demandé par l'ordinateur). Sans JavaScript, la page reste lisible en version fixe. */
(function (d) {
  var e = d.documentElement, still = false;
  try { still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (x) {}
  e.classList.add('js', still ? 'static' : 'live');
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (x) {}
})(document);
