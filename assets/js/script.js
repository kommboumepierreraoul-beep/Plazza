/* Le contenu (plats, boissons, horaires, photos) se modifie dans assets/js/contenu.js.
   Les photos se gèrent dans le dossier images/ (voir photos.html). */
const JOURS = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
initPhotos();

/* Titre lettre par lettre */
const title = document.getElementById('title');
[..."La Plazza"].forEach((c,i)=>{
  const s=document.createElement('span');
  s.textContent=c===' '?'\u00A0':c;
  s.style.animationDelay=(0.3+i*0.09)+'s';
  s.setAttribute('aria-hidden','true');
  title.appendChild(s);
});

/* Nav */
const nav=document.getElementById('nav'), links=document.getElementById('links'), burger=document.getElementById('burger');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});
function closeNav(){links.classList.remove('open');burger.classList.remove('x');nav.classList.remove('menu-open');burger.setAttribute('aria-expanded',false);document.body.classList.remove('nav-lock')}
burger.onclick=()=>{const o=links.classList.toggle('open');burger.classList.toggle('x',o);nav.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);document.body.classList.toggle('nav-lock',o)};
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('click',e=>{if(links.classList.contains('open')&&!nav.contains(e.target))closeNav()});
/* Statut ouvert / fermé */
(function(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{weekday:'short',hour:'numeric',minute:'numeric',hour12:false,timeZone:'Africa/Douala'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), now=(+p.hour%24)+(+p.minute)/60;
  const t=HOURS[day]; let open=false,text;
  if(t&&now>=t[0]&&now<t[1]){open=true;text='Ouvert · ferme à '+t[1]+'h00'}
  else if(t&&now<t[0]){text='Fermé · Ouvre à '+t[0]+':00'}
  else{
    for(let k=1;k<=7;k++){const n=HOURS[(day+k)%7];if(n){text='Fermé · Rouvre '+(k===1?'demain':JOURS[(day+k)%7])+' à '+n[0]+':00';break}}
  }
  document.getElementById('dot').classList.toggle('open',open);
  document.getElementById('state').textContent=text||'Fermé';
  const h=document.getElementById('hoursText');
  if(h){const today=HOURS[day];h.textContent=today?"Aujourd'hui : "+today[0]+'h00 – '+today[1]+'h00':'Fermé aujourd\'hui'}
})();

/* Apparition au scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* Espaces : « Réserver ici » pré-remplit le formulaire */
document.querySelectorAll('[data-space]').forEach(a=>a.addEventListener('click',()=>{const r=document.querySelector(`input[name=espace][value="${a.dataset.space}"]`);if(r)r.checked=true}));

/* Menu : la carte par rubriques */
const money=n=>n.toLocaleString('fr-FR')+' FCFA';
const fmt=n=>n.toLocaleString('fr-FR');
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sized=d=>typeof d.prix==='object';
/* tout ce qui peut aller dans « Ma sélection » (une pizza = une entrée par taille) */
const ITEMS={};
PLATS.forEach(d=>{
  if(sized(d))Object.entries(d.prix).forEach(([t,p])=>{if(p)ITEMS[`${d.id}:${t}`]={...d,name:`${d.name} (${t})`,price:p,kind:'plat'}});
  else ITEMS[d.id]={...d,price:d.prix,kind:'plat'};
});
BOISSONS.forEach(b=>ITEMS[b.id]={...b,kind:'boisson'});
const cart=new Map();
const list=$('menuList'), fEl=$('filters');
const priceTag=(n,from)=>`<span class="mi-price">${from?'<small>dès </small>':''}${fmt(n)}<small> F</small></span>`;
RUBRIQUES.forEach(r=>{
  const items=PLATS.filter(d=>d.cat===r.id);if(!items.length)return;
  const sec=document.createElement('section');
  sec.className='rub rub-'+r.id;sec.dataset.cat=r.id;sec.id='carte-'+r.id;
  sec.innerHTML=`<header class="rub-head"><div class="rub-pic" data-zoom="plats"><img alt="${esc(r.name)}" loading="lazy" decoding="async"></div>
    <div class="rub-txt"><span class="eyebrow">${items.length} choix</span><h3>${esc(r.name)}</h3>${r.intro?`<p>${esc(r.intro)}</p>`:''}
    ${r.id==='pizzas'?`<div class="sizes-legend">${Object.entries(TAILLES).map(([k,v])=>`<span><b>${k}</b>${v}</span>`).join('')}</div>`:''}</div></header>
    <ul class="mi-list"></ul>`;
  const img=sec.querySelector('.rub-pic img');
  if(img){img.addEventListener('load',()=>img.classList.add('ok'));setPhoto(img,`plats/${r.id}`,r.provisoire,()=>sec.querySelector('.rub-pic').remove())}
  const ul=sec.querySelector('ul');
  items.forEach(d=>{
    const li=document.createElement('li');li.className='mi'+(sized(d)?' mi-sized':'');li.dataset.id=d.id;
    const name=`<button class="mi-name" data-open="${d.id}">${esc(d.name)}</button>`;
    li.innerHTML=`<div class="mi-main"><div class="mi-line">${name}${sized(d)?'':`<i class="mi-dots" aria-hidden="true"></i>${priceTag(d.prix,d.aPartirDe)}`}</div>${d.desc?`<p class="mi-desc">${esc(d.desc)}</p>`:''}</div>`+
      (sized(d)
        ?`<div class="mi-sizes" role="group" aria-label="Tailles de la ${esc(d.name)}">${Object.entries(d.prix).map(([t,p])=>p
            ?`<button class="add sz" data-id="${d.id}:${t}" aria-label="Ajouter ${esc(d.name)}, ${TAILLES[t].toLowerCase()}, ${fmt(p)} FCFA"><b>${t}</b><span>${fmt(p)}</span></button>`
            :`<span class="sz off" aria-hidden="true"><b>${t}</b><span>—</span></span>`).join('')}</div>`
        :`<button class="add mi-add" data-id="${d.id}" aria-label="Ajouter ${esc(d.name)}">Ajouter</button>`);
    ul.appendChild(li);
  });
  list.appendChild(sec);
});
[{id:'all',name:'Toute la carte'},...RUBRIQUES.filter(r=>PLATS.some(d=>d.cat===r.id))].forEach((r,i)=>{
  const b=document.createElement('button'),n=r.id==='all'?PLATS.length:PLATS.filter(d=>d.cat===r.id).length;
  b.innerHTML=`${esc(r.name)}<small>${n}</small>`;b.setAttribute('aria-pressed',!i);if(!i)b.className='on';b.dataset.cat=r.id;
  b.onclick=()=>{
    fEl.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
    list.querySelectorAll('.rub').forEach(s=>s.classList.toggle('hide',!(r.id==='all'||s.dataset.cat===r.id)));
    b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
    if(list.getBoundingClientRect().top<0)list.scrollIntoView({behavior:'smooth'});
  };
  fEl.appendChild(b);
});

/* Cartes du restaurant : consulter et télécharger */
$('cardsGrid').innerHTML=CARTES.map(c=>{
  const f='la-plazza-'+c.file.split('/').pop();
  return `<figure class="card-dl"><button class="card-pic" aria-label="Agrandir la carte ${esc(c.name)}"><img src="${c.file}" alt="Carte ${esc(c.name)}" data-file="${f}" loading="lazy"></button>
    <figcaption><b>${esc(c.name)}</b><span><button class="card-zoom" type="button">Agrandir</button><a href="${c.file}" download="${f}">Télécharger</a></span></figcaption></figure>`;
}).join('');
$('cardsGrid').addEventListener('click',e=>{const z=e.target.closest('.card-zoom');if(z)z.closest('figure').querySelector('img').click()});
$('pdfDl').href=CARTE_PDF;

/* Boissons : carte façon « carte des vins » + vitrine */
let svgN=0;
function drinkSVG(b){
  const n=++svgN,c=b.color,g='#c9a24a';
  const shapes={
    verre:'M36 44h48l-5 124a9 9 0 0 1-9 8H50a9 9 0 0 1-9-8z',
    chope:'M38 34h44l-7 138a8 8 0 0 1-8 7H53a8 8 0 0 1-8-7z',
    bouteille:'M52 14h16v34c0 9 15 15 15 34v90a8 8 0 0 1-8 8H45a8 8 0 0 1-8-8V82c0-19 15-25 15-34z'
  };
  const s=b.shape in shapes?b.shape:'verre', P=shapes[s], top=s==='bouteille'?92:s==='chope'?52:68;
  const extra=s==='verre'?`<rect x="48" y="${top+16}" width="15" height="15" rx="2" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".35" transform="rotate(14 55 ${top+23})"/><rect x="62" y="${top+34}" width="13" height="13" rx="2" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".3" transform="rotate(-9 68 ${top+40})"/><path d="M74 20L64 ${top+40}" stroke="${g}" stroke-width="2.4" stroke-linecap="round"/><circle cx="84" cy="44" r="11" fill="none" stroke="${g}" stroke-width="1.4"/><path d="M84 33v22M73 44h22M76 36l16 16M92 36L76 52" stroke="${g}" stroke-width=".7" opacity=".7"/>`
    :s==='chope'?`<path d="M38 ${top-2}q6-9 12-2t11-3 11 2 10 0v10H38z" fill="#f7efd9"/>`
    :`<rect x="41" y="112" width="38" height="40" rx="3" fill="none" stroke="${g}" stroke-width="1"/><text x="60" y="136" text-anchor="middle" font-size="7" letter-spacing="1.5" fill="${g}" font-family="Manrope,sans-serif">${esc(b.name.split(' ')[0].toUpperCase())}</text><rect x="50" y="6" width="20" height="10" rx="2" fill="${g}"/>`;
  return `<svg viewBox="0 0 120 200" class="dsvg" role="img" aria-label="${esc(b.name)}"><defs><clipPath id="dc${n}"><path d="${P}"/></clipPath><linearGradient id="dg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity=".6"/></linearGradient></defs>
  <ellipse cx="60" cy="186" rx="34" ry="5" fill="${g}" opacity=".18"/>
  <path d="${P}" fill="#fff" fill-opacity=".05"/>
  <g clip-path="url(#dc${n})"><rect x="0" y="${top}" width="120" height="200" fill="url(#dg${n})"/><g class="bub"><circle cx="54" cy="160" r="1.6"/><circle cx="64" cy="150" r="1.2"/><circle cx="58" cy="170" r="1"/><circle cx="68" cy="165" r="1.4"/></g><path d="M44 ${top+6}v80" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/></g>
  ${extra}<path d="${P}" fill="none" stroke="${g}" stroke-width="1.4"/></svg>`;
}
/* vraie photo images/boissons/<id>.jpg, sinon le dessin */
function drinkVisual(b){
  const w=document.createElement('div');w.className='dv';
  const im=document.createElement('img');im.alt=b.name;im.decoding='async';im.loading='lazy';
  w.appendChild(im);
  setPhoto(im,`boissons/${b.id}`,null,()=>{im.remove();w.insertAdjacentHTML('beforeend',drinkSVG(b));w.classList.add('drawn')});
  return w;
}
const dList=$('drinkList'), scV=$('scVisual'), scVis={};
[...new Set(BOISSONS.map(b=>b.cat))].forEach(cat=>{
  const g=document.createElement('div');g.className='wl-group';
  g.innerHTML=`<h3 class="wl-cat"><span>${esc(cat)}</span></h3><ul></ul>`;
  const ul=g.querySelector('ul');
  BOISSONS.filter(b=>b.cat===cat).forEach(b=>{
    const li=document.createElement('li');li.className='wl-item';li.dataset.id=b.id;
    li.innerHTML=`<span class="wl-thumb"></span><div class="wl-main"><div class="wl-line"><span class="wl-name">${esc(b.name)}</span>${b.vol||b.price?`<i class="wl-dots" aria-hidden="true"></i><span class="wl-vol">${esc(b.vol)}</span>`:''}${b.price?`<span class="wl-price">${money(b.price)}</span>`:''}</div>${b.desc?`<p class="wl-desc">${esc(b.desc)}</p>`:''}</div><button class="add wl-add" data-id="${b.id}" aria-label="Ajouter ${esc(b.name)}">Ajouter</button>`;
    li.querySelector('.wl-thumb').appendChild(drinkVisual(b));
    const show=()=>showDrink(b.id);
    li.addEventListener('pointerenter',show);li.addEventListener('focusin',show);
    ul.appendChild(li);
  });
  dList.appendChild(g);
});
BOISSONS.forEach(b=>{const v=drinkVisual(b);scVis[b.id]=v;scV.appendChild(v)});
function showDrink(id){
  const b=ITEMS[id];
  Object.entries(scVis).forEach(([k,v])=>v.classList.toggle('on',k===id));
  dList.querySelectorAll('.wl-item').forEach(li=>li.classList.toggle('cur',li.dataset.id===id));
  $('showcase').style.setProperty('--c',b.color);
  $('scCat').textContent=b.cat;$('scName').textContent=b.name;$('scVol').textContent=b.vol+(b.price?' · '+money(b.price):'');
}
showDrink(BOISSONS[0].id);

/* Fiche détaillée d'un plat (modal) : prix, composition, taille pour les pizzas, accompagnements */
const modal=$('modal'), mMain=$('mMain'), mThumbs=$('mThumbs'), mGal=$('mGal');
let ms=0, mItems=[], mDish=null;
const vis=(el,on)=>{el.style.display=on?'':'none'};
const waMsg=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Bonjour La Plazza 👋 Je souhaite commander : ${t}. Est-ce disponible ?`)}`;
function slide(n){
  const els=[...mMain.querySelectorAll('img')];if(!els.length)return;
  ms=(n+els.length)%els.length;
  els.forEach((e,k)=>e.classList.toggle('on',k===ms));
  [...mThumbs.children].forEach((t,k)=>t.classList.toggle('on',k===ms));
  $('mCount').textContent=`${ms+1} / ${els.length}`;
}
function pickSize(t){
  const d=mDish;
  $('mFacts').querySelectorAll('.msz').forEach(x=>{const on=x.dataset.t===t;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
  $('mAdd').dataset.id=`${d.id}:${t}`;
  $('mPrice').textContent=money(d.prix[t]);
  $('mWa').href=waMsg(`une pizza ${d.name} (${TAILLES[t].toLowerCase()})`);
  renderCart();
}
async function openModal(id){
  const d=PLATS.find(p=>p.id===id);if(!d)return;
  const r=RUBRIQUES.find(x=>x.id===d.cat);mDish=d;
  $('mCat').textContent=r.name;$('mTitle').textContent=d.name;
  $('mTags').innerHTML=d.aPartirDe?'<span>Prix à partir de</span>':'';
  $('mLong').textContent=sized(d)?'Choisissez votre taille, puis ajoutez la pizza à votre sélection.':'';vis($('mLong'),sized(d));
  /* composition : ingrédients de la carte, ou éléments d'une formule (« Burger + Frites ») */
  const comp=d.desc?d.desc.split(/,\s*/):d.name.includes(' + ')?d.name.split(' + '):[];
  $('mCompH').textContent=d.desc?'Ingrédients':'Dans la formule';
  $('mComp').innerHTML=comp.map(x=>`<li>${esc(x)}</li>`).join('');
  vis($('mCompH'),comp.length);vis($('mComp'),comp.length);
  /* accompagnements proposés avec les grillades et le poulet (comme sur les cartes) */
  const sides=['grillades','poulet'].includes(d.cat)?PLATS.filter(p=>p.cat==='accompagnements'):[];
  $('mSidesList').innerHTML=sides.map(s=>`<button class="add mside" data-id="${s.id}" aria-label="Ajouter ${esc(s.name)}"><span>${esc(s.name)}</span><b>dès ${fmt(s.prix)} F</b></button>`).join('');
  $('mSides').hidden=!sides.length;
  $('mTipBox').hidden=true;
  if(sized(d)){
    const sizes=Object.entries(d.prix).filter(([,p])=>p);
    $('mFacts').setAttribute('role','radiogroup');$('mFacts').setAttribute('aria-label','Taille');
    $('mFacts').innerHTML=sizes.map(([t,p])=>`<div class="msz" data-t="${t}" role="radio" tabindex="0" aria-checked="false"><dt>${t} · ${TAILLES[t]}</dt><dd>${money(p)}</dd></div>`).join('');
    vis($('mFacts'),true);
    pickSize((sizes.find(([t])=>t==='MM')||sizes[0])[0]);
  }else{
    $('mFacts').innerHTML='';vis($('mFacts'),false);
    $('mAdd').dataset.id=d.id;
    $('mPrice').textContent=(d.aPartirDe?'à partir de ':'')+money(d.prix);
    $('mWa').href=waMsg(d.name);
    renderCart();
  }
  mItems=[];mMain.innerHTML=`<div class="mempty">${esc(d.name)}</div>`;mThumbs.innerHTML='';
  mGal.className='mgal single noimg';
  modal.querySelector('.minfo').scrollTop=0;modal.scrollTop=0;
  document.body.style.overflow='hidden';
  if(!modal.open)modal.showModal();
  /* photo du plat si elle existe (images/plats/<id>.jpg), sinon celle de la rubrique */
  const k=`plats/${d.id}`, kr=`plats/${r.id}`;
  const src=await probePhoto(k).then(ok=>ok?photoUrl(k):probePhoto(kr).then(ok2=>ok2?photoUrl(kr):r.provisoire));
  if(mDish!==d||!src)return;
  mItems=[{src,alt:d.name,cap:d.name,file:`la-plazza-${d.id}.jpg`}];
  mMain.innerHTML=`<img alt="${esc(d.name)}" src="${src}">`;
  mGal.className='mgal single';
  slide(0);
}
$('mFacts').addEventListener('click',e=>{const s=e.target.closest('.msz');if(s)pickSize(s.dataset.t)});
$('mFacts').addEventListener('keydown',e=>{const s=e.target.closest('.msz');if(s&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pickSize(s.dataset.t)}});
function closeModal(){modal.classList.add('out');setTimeout(()=>{modal.close();modal.classList.remove('out')},240)}
modal.addEventListener('close',()=>{document.body.style.overflow=''});
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
modal.querySelector('.mclose').onclick=closeModal;
$('gp').onclick=()=>slide(ms-1);$('gn').onclick=()=>slide(ms+1);
mMain.addEventListener('click',e=>{if(e.target.tagName==='IMG')openLB(mItems,ms)});
$('mZoom').onclick=()=>openLB(mItems,ms);
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o)openModal(o.dataset.open)});

/* Visionneuse : agrandir et télécharger les photos */
const lb=$('lb'), lbImg=$('lbImg'), lbStage=$('lbStage');
let lbList=[], lbI=0, swiped=false;
const big=s=>s.replace(/([?&])w=\d+/,'$1w=1800'); /* meilleure définition pour les photos provisoires */
function lbShow(){
  const it=lbList[lbI];
  lbImg.classList.remove('z');lbImg.src=it.src;lbImg.alt=it.alt||'';
  $('lbCap').textContent=it.cap||'';$('lbN').textContent=`${lbI+1} / ${lbList.length}`;
  lb.classList.toggle('single',lbList.length<2);
}
function openLB(list,i=0){
  if(!list.length)return;
  lbList=list.map(x=>({...x,src:big(x.src)}));lbI=Math.max(0,i);lbShow();
  if(!lb.open){lb.showModal();document.body.style.overflow='hidden'}
}
const lbGo=k=>{lbI=(lbI+k+lbList.length)%lbList.length;lbShow()};
$('lbP').onclick=()=>lbGo(-1);$('lbNx').onclick=()=>lbGo(1);$('lbX').onclick=()=>lb.close();
lb.addEventListener('close',()=>{if(!modal.open)document.body.style.overflow=''});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')lbGo(-1);if(e.key==='ArrowRight')lbGo(1)});
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbStage)lb.close()});
/* zoom : clic pour zoomer à l'endroit visé, la souris déplace la loupe */
const aim=e=>{const r=lbStage.getBoundingClientRect();lbImg.style.transformOrigin=`${(e.clientX-r.left-lbImg.offsetLeft)/lbImg.offsetWidth*100}% ${(e.clientY-r.top-lbImg.offsetTop)/lbImg.offsetHeight*100}%`};
lbImg.addEventListener('click',e=>{if(swiped){swiped=false;return}aim(e);lbImg.classList.toggle('z')});
lbImg.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&lbImg.classList.contains('z'))aim(e)});
/* glisser au doigt pour changer de photo */
let sx=null;
lbStage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')sx=e.clientX});
lbStage.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50&&!lbImg.classList.contains('z')&&lbList.length>1){swiped=true;lbGo(dx<0?1:-1)}});
/* téléchargement : fichier direct si possible, sinon ouverture dans un nouvel onglet */
function save(href,name,tab){const a=document.createElement('a');a.href=href;a.download=name;if(tab){a.target='_blank';a.rel='noopener'}lb.appendChild(a);a.click();a.remove()}
$('lbDl').onclick=async()=>{
  const it=lbList[lbI];
  try{const r=await fetch(it.src,{mode:'cors'});if(!r.ok)throw 0;const u=URL.createObjectURL(await r.blob());save(u,it.file);setTimeout(()=>URL.revokeObjectURL(u),5000)}
  catch{save(it.src,it.file,true)}
};
/* toutes les photos d'un bloc [data-zoom] s'ouvrent dans la visionneuse */
document.addEventListener('click',e=>{
  const img=e.target.closest('[data-zoom] img');if(!img||!img.src)return;
  const g=img.closest('[data-zoom]').dataset.zoom, seen=new Set();
  const list=[...document.querySelectorAll(`[data-zoom="${g}"] img`)].filter(i=>i.src&&!seen.has(i.src)&&seen.add(i.src))
    .map(i=>({src:i.currentSrc||i.src,alt:i.alt,cap:i.alt,file:i.dataset.file||'la-plazza-'+(i.dataset.photo||'photo').split('/').pop()+'.jpg'}));
  openLB(list,list.findIndex(x=>x.src===(img.currentSrc||img.src)));
});

/* Sélection / panier */
const fab=$('fab'), drawer=$('drawer'), scrim=$('scrim'), lines=$('lines');
function renderCart(){
  const items=[...cart.entries()];
  const count=items.reduce((s,[,q])=>s+q,0);
  fab.textContent='Ma sélection · '+count;
  fab.classList.toggle('on',count>0);
  document.querySelectorAll('.add').forEach(b=>{
    const q=cart.get(b.dataset.id)||0;
    b.classList.toggle('in',q>0);if(b.matches('.sz,.mside'))b.dataset.q=q||'';else b.textContent=q?'Ajouté · '+q:'Ajouter';
  });
  lines.innerHTML=items.length?'':'<p class="empty">Votre sélection est vide. Ajoutez des plats ou des boissons depuis la carte.</p>';
  items.forEach(([id,q])=>{
    const d=ITEMS[id], row=document.createElement('div');row.className='line';
    row.innerHTML=`<div>${esc(d.name)}${d.price?`<small>${money(d.price*q)}</small>`:''}</div><div class="qty"><button data-id="${id}" data-d="-1" aria-label="Retirer un">−</button>${q}<button data-id="${id}" data-d="1" aria-label="Ajouter un">+</button></div>`;
    lines.appendChild(row);
  });
  const priced=items.length&&items.every(([id])=>ITEMS[id].price);
  const total=items.reduce((s,[id,q])=>s+ITEMS[id].price*q,0), name=$('cname').value.trim(), note=$('cnote').value.trim();
  $('total').hidden=!priced;
  if(priced)$('totalVal').textContent=money(total);
  const msg="Bonjour La Plazza 👋\n"+(name?`Je m'appelle ${name}.\n`:'')+`Je souhaite commander (${$('mode').value}) :\n`+items.map(([id,q])=>`• ${q} × ${ITEMS[id].name}`).join('\n')+(priced?`\n\nTotal : ${money(total)}`:'\n\n(Prix à confirmer)')+(note?`\nRemarque : ${note}`:'')+"\n\nMerci de me confirmer la disponibilité.";
  $('send').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  $('send').style.display=items.length?'':'none';
  $('opts').hidden=!items.length;
}
function addItem(id){
  cart.set(id,(cart.get(id)||0)+1);renderCart();
  fab.classList.remove('bump');fab.offsetHeight;fab.classList.add('bump');
}
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(b&&b.dataset.id)addItem(b.dataset.id)});
lines.addEventListener('click',e=>{
  const b=e.target.closest('button[data-id]');if(!b)return;
  const id=b.dataset.id,q=(cart.get(id)||0)+(+b.dataset.d);
  q>0?cart.set(id,q):cart.delete(id);renderCart();
});
let lastFocus;
const openCart=o=>{
  drawer.classList.toggle('open',o);scrim.classList.toggle('on',o);drawer.setAttribute('aria-hidden',!o);drawer.inert=!o;
  document.body.classList.toggle('lock',o);
  if(o){lastFocus=document.activeElement;$('closeCart').focus()}else if(lastFocus)lastFocus.focus();
};
['mode','cname','cnote'].forEach(id=>$(id).addEventListener('input',renderCart));
fab.onclick=()=>openCart(true);scrim.onclick=$('closeCart').onclick=()=>openCart(false);
addEventListener('keydown',e=>{if(e.key==='Escape'){openCart(false);closeNav();setDial(false)}});
renderCart();

/* Surprenez-moi : un plat tiré au sort dans la carte */
let tt;
function toast(msg,label,fn){
  $('toastMsg').textContent=msg;const b=$('toastBtn');b.textContent=label||'';b.style.display=fn?'':'none';b.onclick=()=>{fn&&fn();$('toast').classList.remove('on')};
  $('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),7000);
}
$('surprise').onclick=function(){
  const btn=this;btn.disabled=true;
  fEl.firstChild.click();
  const rows=[...list.querySelectorAll('.mi')].filter(li=>!li.closest('.rub-accompagnements'));
  const win=rows[Math.floor(Math.random()*rows.length)];
  let n=0;
  (function tick(){
    rows.forEach(li=>li.classList.remove('glow'));
    if(n<10){rows[Math.floor(Math.random()*rows.length)].classList.add('glow');n++;setTimeout(tick,90+n*12);return}
    win.classList.add('glow');win.scrollIntoView({behavior:'smooth',block:'center'});
    const d=PLATS.find(p=>p.id===win.dataset.id);
    if(sized(d))toast("Aujourd'hui : "+d.name+' !','Choisir la taille',()=>openModal(d.id));
    else toast("Aujourd'hui : "+d.name+' !','Voir le plat',()=>openModal(d.id));
    btn.disabled=false;setTimeout(()=>win.classList.remove('glow'),6000);
  })();
};

/* Cloche d'accueil : appeler, réserver, itinéraire (survol sur ordinateur, toucher sur mobile) */
const dial=$('dial'), dialBtn=$('dialBtn'), canHover=matchMedia('(hover:hover) and (pointer:fine)');
function setDial(o){dial.classList.toggle('open',o);dialBtn.setAttribute('aria-expanded',o)}
dialBtn.addEventListener('click',e=>{e.stopPropagation();setDial(canHover.matches||!dial.classList.contains('open'))});
dial.addEventListener('mouseenter',()=>{if(canHover.matches)setDial(true)});
dial.addEventListener('mouseleave',()=>{if(canHover.matches)setDial(false)});
dial.addEventListener('focusout',e=>{if(!dial.contains(e.relatedTarget))setDial(false)});
document.addEventListener('click',e=>{if(!dial.contains(e.target))setDial(false)});
dial.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setDial(false)));

/* Avis */
const qs=[...document.querySelectorAll('.quote')], dots=document.getElementById('dots');let cur=0,timer;
qs.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Avis '+(i+1));b.onclick=()=>{show(i);restart()};dots.appendChild(b)});
function show(i){cur=i;qs.forEach((q,k)=>q.classList.toggle('on',k===i));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}
function restart(){clearInterval(timer);timer=setInterval(()=>show((cur+1)%qs.length),6500)}
show(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){restart();$('slider').onmouseenter=()=>clearInterval(timer);$('slider').onmouseleave=restart}

/* Réservation → WhatsApp */
const rf=$('resForm');
/* nombre de personnes : boutons − / + */
rf.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const p=$('rp');p.value=Math.min(+p.max,Math.max(+p.min,(+p.value||0)+(+b.dataset.step)))});
/* heures fréquentes */
const times=[...$('times').children], syncTimes=()=>times.forEach(t=>t.classList.toggle('on',t.textContent===$('rh').value));
times.forEach(t=>t.onclick=()=>{$('rh').value=t.textContent;syncTimes()});
$('rh').addEventListener('input',syncTimes);syncTimes();
/* plan Google Maps chargé seulement à la demande (cookies tiers) */
$('mapLoad').onclick=()=>{const f=$('map').querySelector('iframe');f.src=f.dataset.src;$('map').classList.add('on')};
$('rd').min=new Date().toISOString().slice(0,10);
rf.onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(rf);
  const d=new Date(f.get('date')+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  const note=(f.get('note')||'').trim();
  const msg=`Bonjour La Plazza 👋\nJe souhaite réserver une table :\n• Nom : ${f.get('nom')}\n• Date : ${d}\n• Heure : ${f.get('heure')}\n• Personnes : ${f.get('pers')}\n• Espace : ${f.get('espace')}`+(note?`\n• Remarque : ${note}`:'')+"\n\nMerci de me confirmer.";
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
};


/* Pourquoi La Plazza : sauce du chef + éléments flottants */
(function(){
  const sec=document.getElementById('why'),zig=document.getElementById('zig'),svg=document.getElementById('sauce');
  if(!sec||!zig||!svg)return;
  const paths=[...svg.querySelectorAll('.sp')],drop=document.getElementById('sdrop'),fls=[...sec.querySelectorAll('.fl')];
  if(!paths[0].getTotalLength)return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let len=1;
  function build(){
    const r=zig.getBoundingClientRect(),W=r.width,H=r.height,small=innerWidth<821;
    if(!W||!H)return;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const pts=[...zig.querySelectorAll('.ill')].map((el,i)=>{
      const b=el.getBoundingClientRect();let x=b.left-r.left+b.width/2;
      if(small)x=W/2+(i%2?1:-1)*W*0.2;
      return [x,b.top-r.top+b.height/2];
    });
    let d=`M${W/2} 0`,p=[W/2,0];
    pts.concat([[W/2,H]]).forEach(q=>{const m=(p[1]+q[1])/2;d+=`C${p[0]} ${m} ${q[0]} ${m} ${q[0]} ${q[1]}`;p=q});
    paths.forEach(el=>el.setAttribute('d',d));
    len=paths[0].getTotalLength();
    paths.forEach(el=>el.style.strokeDasharray=len);
    draw();
  }
  function draw(){
    const r=zig.getBoundingClientRect(),vh=innerHeight;
    const k=calm?1:Math.min(1,Math.max(0,(vh*0.8-r.top)/(r.height+vh*0.1)));
    paths.forEach(el=>el.style.strokeDashoffset=len*(1-k));
    const pt=paths[0].getPointAtLength(len*k);
    drop.setAttribute('cx',pt.x);drop.setAttribute('cy',pt.y);drop.style.opacity=k>0.005?1:0;
    const s=sec.getBoundingClientRect();
    if(!calm&&s.bottom>-200&&s.top<vh+200)fls.forEach(el=>{el.style.translate=`0 ${(-s.top*(+el.dataset.s)).toFixed(1)}px`});
  }
  let tk=false;
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{draw();tk=false})}},{passive:true});
  addEventListener('resize',build);addEventListener('load',build);
  document.fonts&&document.fonts.ready.then(build);
  build();
})();
