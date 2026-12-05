/* Commun à toutes les pages : bandeau démo, année et horaires du pied de page (lus dans contenu.js) */

/* Bandeau « site de démonstration » (DEMO dans contenu.js) */
(function () {
  if (typeof DEMO === 'undefined' || !DEMO) return;
  const bar = document.createElement('div');
  bar.className = 'demo-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML = '<span class="demo-tag">Démo</span><p><span class="demo-long">Maquette de site proposée au restaurant <b>La Plazza</b> · <i>site non officiel</i></span><span class="demo-short">Maquette proposée à <b>La Plazza</b></span></p><button type="button" aria-label="Masquer le bandeau">&times;</button>';
  document.body.prepend(bar);
  document.documentElement.classList.add('has-demo');
  bar.querySelector('button').onclick = () => { bar.remove(); document.documentElement.classList.remove('has-demo'); };
})();

(function () {
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  const ul = document.getElementById('footHours');
  if (!ul || typeof HOURS === 'undefined') return;
  const J = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const fmt = h => h ? `${h[0]}h – ${h[1]}h` : 'Fermé';
  /* regroupe les jours consécutifs qui ont les mêmes horaires, du lundi au dimanche */
  const groups = [];
  [1, 2, 3, 4, 5, 6, 0].forEach(d => {
    const t = fmt(HOURS[d]), g = groups[groups.length - 1];
    if (g && g.t === t) g.days.push(d); else groups.push({ t, days: [d] });
  });
  ul.innerHTML = groups.map(g => {
    const a = J[g.days[0]], b = J[g.days[g.days.length - 1]];
    const label = g.days.length === 7 ? 'Tous les jours' : g.days.length === 1 ? a : `${a} – ${b}`;
    return `<li><span>${label}</span><b>${g.t}</b></li>`;
  }).join('');
})();
