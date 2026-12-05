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
  'site/galerie-2':        { label: 'Galerie · photo 2',                     provisoire: U('1513104890138-7c749659a591', 700) },
  'site/galerie-3':        { label: 'Galerie · photo 3',                     provisoire: U('1594999945795-e570338fdd12', 700) },
  'site/galerie-4':        { label: 'Galerie · bandeau (paysage large)',     provisoire: U('1740018187559-fdc2480b88c7', 1200) }
};

/* ====== LA CARTE (d'après les cartes du restaurant) ======
   RUBRIQUES : dans l'ordre d'affichage. Photo de la rubrique : images/plats/<id>.jpg
   PLATS     : cat = id de la rubrique · desc = composition (facultatif)
               prix = prix en FCFA, ou pour les pizzas { PM, MM, GM } (null = taille non proposée)
               aPartirDe: true affiche « à partir de » */
const TAILLES = { PM: 'Petit modèle', MM: 'Moyen modèle', GM: 'Grand modèle' };

const RUBRIQUES = [
  { id: 'pizzas',          name: 'Pizzas',          intro: 'Trois tailles au choix : petit (PM), moyen (MM) ou grand modèle (GM).', provisoire: U('1513104890138-7c749659a591', 1200) },
  { id: 'burgers',         name: 'Burgers & Tacos', intro: 'Burgers, formules avec frites et tacos.',                                provisoire: U('1568901346375-23c9450c58cd', 1200) },
  { id: 'grillades',       name: 'Grillades',       intro: 'Porc, bœuf et saucisses.',                                               provisoire: U('1594999945795-e570338fdd12', 1200) },
  { id: 'poulet',          name: 'Poulet',          intro: 'Pané, frit ou braisé, à la pièce ou entier.',                            provisoire: U('1626082927389-6cd097cdc6ec', 1200) },
  { id: 'autres',          name: 'Autre menu',      intro: 'Entrées et plats cuisinés.',                                             provisoire: U('1604329756574-bda1f2cada6f', 1200) },
  { id: 'accompagnements', name: 'Accompagnements', intro: 'Pour accompagner vos grillades et votre poulet.',                        provisoire: null }
];

const PLATS = [
  /* Pizzas */
  { id: 'plazza-jones',       cat: 'pizzas', name: 'Plazza Jones',       desc: "Sauce tomate, mozzarella, feuilles de basilic, un filet d'huile d'olive", prix: { PM: 1500, MM: 2500, GM: 4000 } },
  { id: 'plazza-cooper',      cat: 'pizzas', name: 'Plazza Cooper',      desc: 'Sauce tomate, mozzarella, jambon, fromage râpé, origan', prix: { PM: 2500, MM: 4500, GM: 6500 } },
  { id: 'van-der-woodsen',    cat: 'pizzas', name: 'Van der Woodsen',    desc: 'Sauce tomate, mozzarella, viande hachée assaisonnée, oignons, poivrons, origan / paprika', prix: { PM: 2500, MM: 5000, GM: 6500 } },
  { id: 'plazza-bass',        cat: 'pizzas', name: 'Plazza Bass',        desc: 'Sauce tomate ou sauce barbecue, mozzarella, poulet émincé, oignons, poivrons, origan / paprika', prix: { PM: 2500, MM: 5000, GM: 7000 } },
  { id: 'plazza-archibald',   cat: 'pizzas', name: 'Plazza Archibald',   desc: 'Sauce tomate, mozzarella, viande hachée assaisonnée, poivrons, oignons, maïs, haricots rouges, piment, origan / paprika', prix: { PM: 2500, MM: 5000, GM: 7000 } },
  { id: 'plazza-saint-clair', cat: 'pizzas', name: 'Plazza Saint Clair', desc: 'Sauce tomate ou crème, mozzarella, crevettes, oignons, poivrons, ail, persil, origan', prix: { PM: 3000, MM: 5500, GM: 7500 } },
  { id: 'plazza-waldorf',     cat: 'pizzas', name: 'Plazza Waldorf',     desc: 'Sauce tomate ou crème, mozzarella, champignons frais, oignons, ail / persil, origan', prix: { PM: 3000, MM: 5500, GM: 7500 } },
  { id: 'la-durosiere',       cat: 'pizzas', name: 'La Durosière',       desc: '', prix: { PM: null, MM: null, GM: 10000 } },
  /* Burgers & Tacos */
  { id: 'burger',                       cat: 'burgers', name: 'Burger',                                prix: 2000 },
  { id: 'cheese-burger',                cat: 'burgers', name: 'Cheese Burger',                         prix: 3500 },
  { id: 'chicken-burger',               cat: 'burgers', name: 'Chicken Burger',                        prix: 3500 },
  { id: 'burger-poulet-pane-frites',    cat: 'burgers', name: 'Burger + Poulet pané + Frites',         prix: 4500 },
  { id: 'burger-poulet-pane-frites-2',  cat: 'burgers', name: 'Burger poulet + Poulet pané + Frites',  prix: 5500 },
  { id: 'burger-saucisses-frites',      cat: 'burgers', name: 'Burger + Saucisses + Frites',           prix: 4000 },
  { id: 'burger-poulet-saucisses',      cat: 'burgers', name: 'Burger au poulet + Saucisses + Frites', prix: 5000 },
  { id: 'tacos-poulet',                 cat: 'burgers', name: 'Tacos au poulet',                       prix: 2000 },
  { id: 'tacos-viande',                 cat: 'burgers', name: 'Tacos à la viande hachée',              prix: 2000 },
  { id: 'tacos-mixte',                  cat: 'burgers', name: 'Tacos au poulet et à la viande hachée', prix: 2500 },
  /* Grillades */
  { id: 'saucisses-grillees-frites', cat: 'grillades', name: 'Saucisses grillées + Frites', prix: 2000 },
  { id: 'hot-dog',                   cat: 'grillades', name: 'Hot Dog',                     prix: 2000 },
  { id: 'hot-dog-frites',            cat: 'grillades', name: 'Hot Dog + Frites',            prix: 2500 },
  { id: 'porc-grille',               cat: 'grillades', name: 'Porc grillé',                 prix: 3000 },
  { id: 'cote-de-porc-braise',       cat: 'grillades', name: 'Côte de porc braisée',        prix: 4000 },
  { id: 'brochettes-de-porc',        cat: 'grillades', name: 'Brochettes de porc',          prix: 2500 },
  { id: 'steak-hache',               cat: 'grillades', name: 'Steak haché',                 prix: 2000 },
  { id: 'steak-grille',              cat: 'grillades', name: 'Steak grillé',                prix: 2000 },
  { id: 'brochettes-de-boeuf',       cat: 'grillades', name: 'Brochettes de bœuf',          prix: 2000 },
  /* Poulet */
  { id: 'poulet-pane',          cat: 'poulet', name: 'Poulet pané',          desc: 'ou pilon', prix: 1500 },
  { id: 'quart-poulet-pane',    cat: 'poulet', name: '¼ Poulet pané',        prix: 3000 },
  { id: 'demi-poulet-pane',     cat: 'poulet', name: '½ Poulet pané',        prix: 5500 },
  { id: 'poulet-pane-entier',   cat: 'poulet', name: 'Poulet pané entier',   prix: 10000 },
  { id: 'quart-poulet-frit',    cat: 'poulet', name: '¼ Poulet frit',        prix: 2500 },
  { id: 'demi-poulet-frit',     cat: 'poulet', name: '½ Poulet frit',        prix: 5000 },
  { id: 'poulet-braise-entier', cat: 'poulet', name: 'Poulet braisé entier', prix: 10000 },
  /* Autre menu */
  { id: 'nems',              cat: 'autres', name: 'Nems',                      prix: 500 },
  { id: 'jollof-rice',       cat: 'autres', name: 'Jollof Rice',               prix: 1500 },
  { id: 'gesiers-sautes',    cat: 'autres', name: 'Gésiers de poulet sautés',  prix: 1500 },
  { id: 'boeuf-bourguignon', cat: 'autres', name: 'Bœuf bourguignon',          prix: 2500 },
  { id: 'escargots-sautes',  cat: 'autres', name: 'Escargots sautés',          prix: 3000 },
  { id: 'crevettes-ail',     cat: 'autres', name: "Crevettes sautées à l'ail", prix: 5000 },
  /* Accompagnements */
  { id: 'plantains',       cat: 'accompagnements', name: 'Plantains',       prix: 500, aPartirDe: true },
  { id: 'pommes-de-terre', cat: 'accompagnements', name: 'Pommes de terre', prix: 500, aPartirDe: true },
  { id: 'miondo',          cat: 'accompagnements', name: 'Miondo',          prix: 500, aPartirDe: true },
  { id: 'riz',             cat: 'accompagnements', name: 'Riz',             prix: 500, aPartirDe: true }
];

/* ====== LES CARTES À TÉLÉCHARGER (dossier images/cartes/) ======
   La carte des boissons sera ajoutée ici dès qu'elle sera disponible en grand format. */
const CARTES = [
  { file: 'images/cartes/carte-pizza.webp',    name: 'Pizzas' },
  { file: 'images/cartes/carte-burger.webp',   name: 'Burgers & Autre menu' },
  { file: 'images/cartes/carte-grillade.webp', name: 'Grillades & Accompagnements' },
  { file: 'images/cartes/carte-poulet.webp',   name: 'Poulet & Accompagnements' }
];
const CARTE_PDF = 'images/cartes/carte-la-plazza.pdf';

/* ====== LES BOISSONS ======
   À COMPLÉTER : la carte des boissons reçue n'est qu'une miniature (112 px), les prix y sont illisibles.
   price = prix en FCFA (0 = non affiché) · vol = contenance (facultatif)
   credit = auteur et licence de la photo (photos libres Wikimedia Commons, à retirer quand vous mettez vos propres photos)
   id = nom de la photo : images/boissons/<id>.jpg · color / shape = dessin affiché sans photo ('verre', 'bouteille', 'chope') */
const BOISSONS = [
  { id: 'eau',              cat: 'Boissons naturelles', name: 'Eau minérale',           vol: '', desc: '',                                color: '#b9dcec', shape: 'bouteille', price: 0, credit: 'James Tamim · CC BY-SA 4.0' },
  { id: 'ananas-gingembre', cat: 'Boissons naturelles', name: "Jus d'ananas-gingembre", vol: '', desc: '',              color: '#e8c547', shape: 'verre',     price: 0, credit: 'B722N · CC BY-SA 4.0' },
  { id: 'chocolat-lait',    cat: 'Boissons naturelles', name: 'Chocolat au lait',       vol: '', desc: '',                              color: '#8a5a34', shape: 'verre',     price: 0, credit: 'stevepb · CC0' },
  { id: 'sodas',            cat: 'Boissons gazeuses',   name: 'Sodas',                  vol: '', desc: 'Grenadine, ananas, pamplemousse…',               color: '#c0392b', shape: 'bouteille', price: 0, credit: 'Paul Lowry · CC BY 4.0' },
  { id: 'bieres-1',         cat: 'Bières',              name: '33 Export · Castel · Booster · Origin · Kadji', vol: '', desc: '',      color: '#d29a2a', shape: 'chope',     price: 0, credit: 'LeeKeoma · CC0' },
  { id: 'bieres-2',         cat: 'Bières',              name: 'Mutzig · Beaufort · Petite Guinness', vol: '', desc: '',              color: '#c58a20', shape: 'chope',     price: 0, credit: 'Karim Abdellatif · CC BY-SA 4.0' },
  { id: 'bieres-3',         cat: 'Bières',              name: 'Isenbeck · Heineken · Grande Guinness', vol: '', desc: '',            color: '#5a3a1e', shape: 'chope',     price: 0, credit: 'Uttamstef12 · CC BY-SA 3.0' },
  { id: 'vin',              cat: 'Vins',                name: 'Vin blanc · Vin rouge',  vol: '', desc: '',                           color: '#7b1e3a', shape: 'verre',     price: 0, credit: 'André Karwath · CC BY-SA 2.5' }
];

/* ====== CONTACT & HORAIRES (heure de Douala) ======
   Un créneau [ouverture, fermeture] par jour, de dimanche à samedi. null = fermé. */
const WHATSAPP = '237678184930';
const HOURS = [[10, 22], [10, 22], [10, 22], [10, 22], [10, 22], [10, 22], [10, 22]];
