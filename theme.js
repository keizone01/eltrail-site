// Sayfa çizilmeden önce temayı uygular; böylece karanlık temada beyaz ekran parlamaz.
// Anahtar src/lib/theme.ts ile aynıdır.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('eltrail-theme'); } catch (e) { /* depolama kapalı */ }
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
