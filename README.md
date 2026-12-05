# La Plazza · site web

Site vitrine du restaurant La Plazza (Fin goudron Ndogbong, Douala).
HTML / CSS / JavaScript statique, sans dépendance ni étape de build.

En ligne : https://laplazza.vercel.app (déployé automatiquement par Vercel à chaque push sur `main`).

## Structure

```
/
├── index.html                 page d'accueil
├── mentions-legales.html      documents légaux (mentions [entre crochets] à compléter)
├── confidentialite.html
├── cookies.html
├── conditions.html
├── photos.html                outil : état des photos (en place / à fournir), non indexé
├── 404.html                   page « introuvable »
├── assets/
│   ├── css/style.css          tout le style du site
│   └── js/
│       ├── contenu.js         ← À MODIFIER : plats, boissons, prix, horaires, WhatsApp
│       ├── photos.js          système de photos (vraie photo sinon provisoire)
│       ├── commun.js          année + horaires du pied de page
│       └── script.js          interactions (menu, fiche plat, panier, réservation…)
├── images/
│   ├── site/  plats/  boissons/   vraies photos (.jpg, voir images/LISEZMOI.txt)
│   ├── cartes/                    cartes du restaurant (images + PDF complet) à télécharger
│   ├── qr/                        QR code du site (PNG, SVG, avec logo) + carte de table A6 à imprimer
│   └── logo/                      logo, monogramme, icônes
├── vercel.json                URLs propres (/cookies au lieu de /cookies.html), en-têtes
├── robots.txt, sitemap.xml    référencement
└── .vercelignore              fichiers non publiés (README, notices)
```

## Au quotidien

- **Changer la carte, les prix ou les horaires** : `assets/js/contenu.js` (RUBRIQUES, PLATS, BOISSONS, HOURS).
- **Nouvelle carte imprimée** : remplacer l'image dans `images/cartes/` et régénérer `carte-la-plazza.pdf`.
- **Ajouter une vraie photo** : la déposer dans `images/` avec le nom indiqué par `photos.html`
  (ou ouvrir le site avec `?photos` pour voir le nom attendu sur chaque image).
- **Le pied de page** est recopié dans `index.html` et les 4 pages légales :
  modifier les 5 fichiers en cas de changement.
- **Nom de domaine** : si le site passe sur un domaine personnalisé, remplacer
  `laplazza.vercel.app` dans `index.html` (canonical, og:url), `robots.txt` et `sitemap.xml`.
