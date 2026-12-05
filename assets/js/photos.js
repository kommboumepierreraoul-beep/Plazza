/* =====================================================================
   PHOTOS : vraie photo si elle existe dans images/, sinon photo provisoire.
   Rien à modifier ici : déposez vos fichiers dans images/ (voir photos.html).
   ===================================================================== */
const PHOTO_DIR = 'images/', PHOTO_EXT = '.jpg';
const photoUrl = key => PHOTO_DIR + key + PHOTO_EXT;

/* Toutes les photos attendues : [{key, label, provisoire}] */
function photoList() {
  const out = Object.entries(PHOTOS_SITE).map(([key, v]) => ({ key, ...v }));
  PLATS.forEach(d => d.photos.forEach((p, n) => out.push({ key: `plats/${d.id}-${n + 1}`, label: `${d.name} · photo ${n + 1}${n ? '' : ' (principale)'}`, provisoire: p })));
  BOISSONS.forEach(b => out.push({ key: `boissons/${b.id}`, label: b.name, provisoire: null }));
  return out;
}

/* Résultat du test d'existence, partagé entre toutes les images d'une même clé */
const photoCache = {};
function probePhoto(key) {
  return photoCache[key] ??= new Promise(res => {
    const im = new Image();
    im.onload = () => res(true);
    im.onerror = () => res(false);
    im.src = photoUrl(key);
  });
}

/* Remplit une <img> : vraie photo, sinon provisoire, sinon callback (ex. dessin) */
function setPhoto(img, key, provisoire, onMissing) {
  img.dataset.photo = key;
  probePhoto(key).then(real => {
    if (PHOTO_DEBUG) tagPhoto(img.parentElement, key, real);
    img.dataset.real = real ? '1' : '0';
    if (real) img.src = photoUrl(key);
    else if (provisoire) img.src = provisoire;
    else onMissing ? onMissing(img) : img.remove();
  });
}

/* Applique le système à toutes les <img data-photo="..."> de la page */
function initPhotos(root = document) {
  root.querySelectorAll('img[data-photo]:not([src])').forEach(img => {
    const key = img.dataset.photo;
    setPhoto(img, key, PHOTOS_SITE[key]?.provisoire);
  });
}

/* Mode repérage : ajoutez ?photos à l'adresse pour voir le nom de fichier de chaque image */
const PHOTO_DEBUG = /[?&]photos\b/.test(location.search);
function tagPhoto(host, key, real) {
  if (!host || host.querySelector(`.photo-tag[data-k="${key}"]`)) return;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const t = document.createElement('span');
  t.className = 'photo-tag' + (real ? ' ok' : '');
  t.dataset.k = key;
  t.textContent = (real ? '✓ ' : '✗ ') + photoUrl(key);
  host.appendChild(t);
}
