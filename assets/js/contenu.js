/* =====================================================================
   LA PLAZZA · CONTENU DU SITE (le seul fichier à modifier au quotidien)
   =====================================================================
   PHOTOS — rien à coder :
   déposez simplement vos vraies photos dans le dossier images/ avec le
   nom indiqué (format .jpg). Le site les utilise automatiquement ; tant
   qu'une photo manque, la photo provisoire ci-dessous reste affichée.
   ➜ Ouvrez photos.html pour voir la liste des photos attendues et
     celles qui sont déjà en place.
   ===================================================================== */

/* Photos provisoires (Unsplash), utilisées seulement si la vraie photo manque */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

/* Photos générales du site : 'dossier/nom' → photo provisoire */
const PHOTOS_SITE = {
  'site/accueil':          { label: "Grande photo d'accueil (fond)",        provisoire: U('1756156250833-b625fffd724c', 1600) },
  'site/cadre-1':          { label: 'Accueil · cadre 1 (portrait)',          provisoire: U('1741873826205-27710f241294', 700) },
  'site/cadre-2':          { label: 'Accueil · cadre 2 (carré)',             provisoire: U('1600093463592-8e36ae95ef56', 700) },
  'site/cadre-3':          { label: 'Accueil · cadre 3 (paysage)',           provisoire: U('1740018187559-fdc2480b88c7', 700) },
  'site/rez-de-chaussee':  { label: 'Espace · rez-de-chaussée',              provisoire: U('1741873826205-27710f241294', 1000) },
  'site/mezzanine':        { label: 'Espace · mezzanine',                    provisoire: U('1600093463592-8e36ae95ef56', 1000) },
  'site/galerie-1':        { label: 'Galerie · grande photo (portrait)',     provisoire: U('1729001195966-6ca581448b4e', 900) },
  'site/galerie-2':        { label: 'Galerie · photo 2',                     provisoire: U('1665332195309-9d75071138f0', 700) },
  'site/galerie-3':        { label: 'Galerie · photo 3',                     provisoire: U('1594999945795-e570338fdd12', 700) },
  'site/galerie-4':        { label: 'Galerie · bandeau (paysage large)',     provisoire: U('1740018187559-fdc2480b88c7', 1200) }
};

/* ====== LA CARTE ======
   id        = nom des photos : images/plats/<id>-1.jpg, <id>-2.jpg, ...
   photos    = photos provisoires (une par photo attendue ; null = pas de provisoire)
   price     = prix en FCFA (0 = non affiché)   spice = piment de 0 à 3 */
const Pp = { salade: U('1472926373053-51b220987527'), grill: U('1594999945795-e570338fdd12'), poulet: U('1773620494293-e9e075dd48fd'), poisson: U('1665332195309-9d75071138f0'), egusi: U('1763048443535-1243379234e2'), riz: U('1604329756574-bda1f2cada6f'), fruits: U('1723477554006-c69746a0d58e') };

const PLATS = [
  { id: 'salade-de-saison', cat: 'Entrées', name: 'Salade de saison', desc: 'Légumes frais et croquants, vinaigrette maison.', long: "Un mélange croquant de légumes frais, assaisonné d'une vinaigrette maison. Légère et rafraîchissante, elle ouvre le repas en douceur.", photos: [Pp.salade, Pp.riz], tags: ['Végétarien'], time: '10 min', spice: 0, portion: '1 personne', sides: 'Pain', comp: [['🥬', 'Laitue'], ['🍅', 'Tomate'], ['🥒', 'Concombre'], ['🧅', 'Oignon'], ['🍋', 'Citron']], tip: 'À partager en entrée avant un plat grillé.', price: 0 },
  { id: 'brochettes-de-boeuf', cat: 'Entrées', name: 'Brochettes de bœuf', desc: 'Marinées aux épices, grillées au charbon.', long: "Morceaux de bœuf marinés aux épices puis grillés au charbon jusqu'à une belle caramélisation. Servies bien chaudes, avec une sauce pimentée à part.", photos: [Pp.grill, Pp.poisson], tags: ['Grillé'], time: '20 min', spice: 2, portion: '1 à 2 personnes', sides: 'Oignons grillés, piment', comp: [['🥩', 'Bœuf'], ['🧄', 'Ail'], ['🌶️', 'Piment'], ['🧅', 'Oignon']], tip: 'Parfaites en apéritif, à partager à table.', price: 0 },
  { id: 'poulet-dg', cat: 'Plats', name: 'Poulet DG', desc: 'Poulet doré, plantains et légumes sautés. Notre plat signature.', long: 'Le grand classique : poulet doré, plantains mûrs et légumes sautés en une seule poêlée gourmande. Notre plat signature, généreux et parfait à partager.', photos: [Pp.poulet, Pp.grill, Pp.riz], tags: ['Signature'], time: '30 min', spice: 1, portion: '1 personne généreuse', sides: 'Plantains, riz ou frites', comp: [['🍗', 'Poulet'], ['🍌', 'Plantain'], ['🥕', 'Carotte'], ['🫑', 'Poivron'], ['🧅', 'Oignon']], tip: 'Demandez-le avec un supplément de plantains.', price: 0 },
  { id: 'poisson-braise', cat: 'Plats', name: 'Poisson braisé', desc: 'Poisson grillé, sauce pimentée, riz ou bâton de manioc.', long: 'Poisson entier braisé, relevé d\'une sauce pimentée à la tomate et à l\'oignon. Servi avec du riz ou du bâton de manioc selon votre envie.', photos: [Pp.poisson, Pp.grill, Pp.salade], tags: ['Épicé', 'Grillé'], time: '35 min', spice: 3, portion: '1 personne', sides: 'Riz, bâton de manioc ou miondo', comp: [['🐟', 'Poisson'], ['🌶️', 'Piment'], ['🍅', 'Tomate'], ['🧅', 'Oignon'], ['🍋', 'Citron']], tip: 'Dites-nous le niveau de piment que vous souhaitez.', price: 0 },
  { id: 'egusi-aux-viandes', cat: 'Plats', name: 'Egusi aux viandes', desc: "Sauce d'egusi mijotée avec viandes assorties.", long: "Une sauce d'egusi (graines de courge) mijotée lentement avec des viandes assorties et des feuilles. Un plat réconfortant, riche en saveurs.", photos: [Pp.egusi, Pp.poulet], tags: ['Mijoté'], time: '30 min', spice: 1, portion: '1 personne', sides: 'Bâton de manioc, plantain', comp: [['🥘', 'Egusi'], ['🥩', 'Viandes assorties'], ['🥬', 'Feuilles'], ['🌶️', 'Piment']], tip: 'À savourer chaud, avec du bâton de manioc.', price: 0 },
  { id: 'riz-saute', cat: 'Plats', name: 'Riz sauté tomate et œuf', desc: 'Riz parfumé, tomate fraîche et œuf.', long: 'Un riz sauté parfumé, relevé de tomate fraîche et coiffé d\'un œuf. Simple, rapide et réconfortant.', photos: [Pp.riz, Pp.poulet], tags: ['Léger'], time: '15 min', spice: 0, portion: '1 personne', sides: 'Salade', comp: [['🍚', 'Riz'], ['🍅', 'Tomate'], ['🥚', 'Œuf'], ['🧅', 'Oignon']], tip: 'Un bon choix pour un déjeuner rapide.', price: 0 },
  { id: 'fruits-frais', cat: 'Desserts', name: 'Fruits frais', desc: 'Fruits de saison et citron vert.', long: 'Une assiette de fruits de saison coupés à la minute et relevés d\'un trait de citron vert. Un dessert frais pour finir en légèreté.', photos: [Pp.fruits, Pp.salade], tags: ['Frais'], time: '5 min', spice: 0, portion: '1 personne', sides: '', comp: [['🍓', 'Fruits rouges'], ['🍍', 'Ananas'], ['🍋', 'Citron vert']], tip: 'Idéal après un plat épicé.', price: 0 }
];

/* ====== LES BOISSONS ======
   id     = nom de la photo : images/boissons/<id>.jpg (photo verticale, fond sombre ou neutre idéalement)
   cat    = rubrique de la carte   vol = contenance   color = teinte du dessin affiché sans photo
   shape  = dessin sans photo : 'verre', 'bouteille' ou 'chope' */
const BOISSONS = [
  { id: 'gingembre',  cat: 'Jus maison',     name: 'Jus de gingembre', vol: '33 cl', desc: 'Gingembre frais pressé, citron, une touche de sucre.', color: '#d9a33a', shape: 'verre', price: 0 },
  { id: 'ananas',     cat: 'Jus maison',     name: "Jus d'ananas",     vol: '33 cl', desc: 'Ananas pressé du jour, servi bien frais.',            color: '#e8c547', shape: 'verre', price: 0 },
  { id: 'bissap',     cat: 'Jus maison',     name: 'Bissap',           vol: '33 cl', desc: "Fleurs d'hibiscus infusées, feuilles de menthe.",      color: '#9a2f55', shape: 'verre', price: 0 },
  { id: 'citronnade', cat: 'Jus maison',     name: 'Citronnade',       vol: '40 cl', desc: 'Citron vert, menthe fraîche, eau glacée.',             color: '#b9d36b', shape: 'verre', price: 0 },
  { id: 'biere',      cat: 'Bières',         name: 'Bière fraîche',    vol: '33 cl · 65 cl', desc: 'Servie bien fraîche, en bouteille ou au verre.', color: '#d29a2a', shape: 'chope', price: 0 },
  { id: 'eau',        cat: 'Eaux & softs',   name: 'Eau minérale',     vol: '50 cl', desc: 'Plate ou gazeuse.',                                   color: '#b9dcec', shape: 'bouteille', price: 0 }
];

/* ====== CONTACT & HORAIRES (heure de Douala) ======
   Un créneau [ouverture, fermeture] par jour, de dimanche à samedi. null = fermé. */
const WHATSAPP = '237678184930';
const HOURS = [[10, 22], [10, 22], [10, 22], [10, 22], [10, 22], [10, 22], [10, 22]];
