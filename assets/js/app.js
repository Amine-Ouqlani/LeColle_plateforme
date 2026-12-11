/* Le Collé — fonctions communes (en-tête, liens vers le lecteur, formules) */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const params = new URLSearchParams(location.search);

const doc = id => LC.documents[id];
const chap = id => LC.chapitres.find(c => c.id === id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = s => String(s).replace(/\$([^$]*)\$/g, '$1').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}\\^_]/g, '').replace(/\s+/g, ' ').trim();

function lecteurUrl(docId, page, extra = {}) {
  const p = new URLSearchParams({ doc: docId, ...(page ? { page } : {}), ...extra });
  return 'lecteur.html?' + p.toString();
}
const slidesUrl = (docId, page) => lecteurUrl(docId, page, { mode: 'slides' });

function renderMath(root) {
  if (!window.renderMathInElement || !root) return;
  renderMathInElement(root, {
    delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    throwOnError: false,
    macros: { '\\ve': '\\vec{#1}', '\\vv': '\\overrightarrow{#1}', '\\R': '\\mathbb{R}', '\\C': '\\mathbb{C}', '\\K': '\\mathbb{K}', '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}', '\\Card': '\\operatorname{Card}', '\\ient': '\\llbracket #1,#2\\rrbracket', '\\dt': '\\left|\\begin{matrix}#1\\end{matrix}\\right|' }
  });
}

/* « 2.4 » ou « V2 2.1 » → page de la fiche (ou du livret des propriétés métriques).
   ids : chapitres concernés (ex. ceux d'une annale), pour lever l'ambiguïté des numéros internes §1.x */
function ficheRef(ref, ids) {
  const v2 = ref.startsWith('V2 ');
  const num = v2 ? ref.slice(3) : ref;
  if (v2) {
    const s = chap('metrique').cours.sections.find(s => s.num === num);
    return { url: lecteurUrl('volume2', s ? s.page : 4), label: `livret des propriétés métriques, §${num}` };
  }
  const pool = ids && ids.length ? LC.chapitres.filter(c => ids.includes(c.id)).concat(LC.chapitres.filter(c => !ids.includes(c.id))) : LC.chapitres;
  for (const c of pool) {
    const s = c.fiche && c.fiche.sections.find(s => s.num === num);
    if (s) return { url: lecteurUrl(c.fiche.doc, s.page), label: `fiche §${num}` };
  }
  return { url: lecteurUrl('fiche-determinants', 1), label: `fiche §${num}` };
}

function dureeTexte(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}` : `${m} min`;
}

/* filière d'un document, nom de fichier explicite au téléchargement */
const filiereDoc = d => d.filiere || 'pt';
const nomFichier = d => {
  const base = d.fichier.split('/').pop();
  return /^le-colle-(pt|mp)/.test(base) ? base : `le-colle-${filiereDoc(d)}-${base}`;
};
/* adresse d'un PDF avec son empreinte (data/empreintes.js) : un document mis à jour change d'adresse,
   le navigateur ne peut donc pas resservir l'ancienne version depuis son cache */
const urlFichier = f => { const h = ((window.LC || {}).empreintes || {})[f]; return h ? `${f}?v=${h}` : f; };
const lienPdf = (d, texte = 'PDF') => `<a class="dl" href="${urlFichier(d.fichier)}" download="${nomFichier(d)}">${texte}</a>`;

/* application installable : le service worker ne garde rien hors ligne ; il redemande chaque fichier
   au serveur (revalidation), pour que les mises à jour du site apparaissent tout de suite */
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

/* en-tête et pied de page communs : filière toujours visible (repère de couleur + étiquette) */
const FILIERES = {
  pt: { nom: 'Filière PT', court: 'PT', accueil: 'pt.html',
        nav: [['pt.html', 'Chapitres', 'chapitres'], ['entrainement.html', 'Entraînement', 'entrainement'], ['annales.html', 'Annales', 'annales'], ['pt.html#documents', 'Documents', 'documents']] },
  mp: { nom: 'Filière MP', court: 'MP', accueil: 'mp.html', nav: [['mp.html', 'Ouvrages', 'ouvrages']] }
};
function cadre(filiere, courant) {
  const F = FILIERES[filiere];
  if (F) document.body.dataset.filiere = filiere;
  const autre = filiere === 'pt' ? 'mp' : 'pt';
  const head = document.createElement('header');
  head.className = 'site-head';
  head.innerHTML = `<div class="wrap"><a class="logo" href="index.html">Le Collé</a>
    ${F ? `<a class="filiere" href="${F.accueil}">${F.nom}</a>
    <nav class="site-nav" aria-label="Navigation ${F.nom}">${F.nav.map(([h, l, id]) => `<a href="${h}" ${id === courant ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    <a class="switch" href="${FILIERES[autre].accueil}">Filière ${FILIERES[autre].court} →</a>` : ''}</div>`;
  document.body.prepend(head);
  const foot = document.createElement('footer');
  foot.className = 'site-foot';
  foot.innerHTML = `<div class="wrap"><span>Le Collé${F ? ' · ' + F.nom : ''} · Ahmed Amine Ouqlani</span>
    <span class="foot-links"><a href="index.html">Accueil</a>${F ? `<a href="${FILIERES[autre].accueil}">Filière ${FILIERES[autre].court}</a>` : ''}</span></div>`;
  document.body.append(foot);
}

/* les ressources d'un chapitre PT, dans un ordre unique pour tout le site (page du chapitre, documents, entraînement) :
   groupe « apprendre » puis « s'entraîner » ; chaque ressource a un document PDF et des actions de lecture */
function ressourcesChapitre(C) {
  const R = [];
  const d = id => LC.documents[id];
  R.push({ cle: 'livret', groupe: 'apprendre', nom: 'Livret', doc: C.cours.doc,
    desc: 'Le cours, les méthodes et des exercices corrigés.',
    actions: [['Lire', lecteurUrl(C.cours.doc, C.cours.debut)]] });
  if (C.presentation) R.push({ cle: 'presentation', groupe: 'apprendre', nom: 'Présentation', doc: C.presentation.doc,
    desc: `Les diapositives de la séance${C.presentation.exercices ? `, avec ${C.presentation.exercices} exercices` : ''}. <a href="${slidesUrl(C.presentation.statique.doc, C.presentation.statique.debut)}">Version sans animations</a>`,
    actions: [['Voir', slidesUrl(C.presentation.doc, C.presentation.debut)]] });
  if (C.fiche) R.push({ cle: 'fiche', groupe: 'apprendre', nom: 'Fiche', doc: C.fiche.doc,
    desc: `L'essentiel en ${d(C.fiche.doc).pages > 1 ? d(C.fiche.doc).pages + ' pages' : 'une page'}, à imprimer.`,
    actions: [['Lire', lecteurUrl(C.fiche.doc, 1)]] });
  if (C.bilan) R.push({ cle: 'bilan', groupe: 'entrainer', nom: 'Exercice bilan', doc: C.bilan.doc,
    desc: `${C.bilan.duree} min, sans document.`,
    actions: [['Énoncé', lecteurUrl(C.bilan.doc, 1)], ['Corrigé', lecteurUrl(C.bilan.doc, C.bilan.corrige)]] });
  const sel = LC.selection && LC.selection[C.id];
  if (sel) R.push({ cle: 'problemes', groupe: 'entrainer', nom: '5 problèmes', doc: sel.doc,
    desc: 'Du plus simple au niveau concours, avec indications.',
    actions: [['Voir les problèmes', `chapitre.html?id=${C.id}#etape-3`]] });
  if (C.td) {
    R.push({ cle: 'td', groupe: 'entrainer', nom: 'TD', doc: C.td.doc,
      desc: `${(LC.exercices || []).filter(e => e.chapitre === C.id).length || ''} exercices, énoncés seuls.`.trim(),
      actions: [['Lire', lecteurUrl(C.td.doc, 1)]] });
    R.push({ cle: 'corrections', groupe: 'entrainer', nom: 'Corrections du TD', court: 'Corrections', doc: C.td.corrections,
      desc: 'Tous les exercices du TD corrigés.',
      actions: [['Lire', lecteurUrl(C.td.corrections, 1)]] });
  }
  return R;
}

/* les chapitres PT, regroupés par partie du programme ; un chapitre absent de la liste va dans « Autres chapitres »
   (utilisé par la page PT et par le menu « Changer de chapitre » de la page chapitre) */
const GROUPES = [
  ['rappels', 'Rappels de première année', "Les outils de PTSI dont dépend toute l'année : à reprendre dès qu'un calcul bloque.", c => Number(c.num) < 1],
  ['algebre', 'Algèbre', 'Espaces vectoriels et matrices, le déterminant et la réduction, puis les espaces euclidiens et leurs isométries.', c => ['al', 'determinants', 'red', 'prehilbert', 'isometries'].includes(c.id)],
  ['analyse', 'Analyse', 'Séries numériques, séries entières et équations différentielles.', c => ['series', 'se', 'ed'].includes(c.id)],
  ['geometrie', 'Géométrie', 'Courbes paramétrées, propriétés métriques et enveloppes.', c => ['courbes', 'metrique'].includes(c.id)],
  ['probabilites', 'Probabilités', 'Espaces probabilisés, puis variables aléatoires discrètes.', c => ['probas', 'va'].includes(c.id)],
];
function groupesChapitres() {
  const groupes = GROUPES.map(([id, titre, desc]) => ({ id, titre, desc, chap: [] }));
  const autres = { id: 'autres-chap', titre: 'Autres chapitres', desc: '', chap: [] };
  LC.chapitres.forEach(c => (groupes.find((g, i) => GROUPES[i][3](c)) || autres).chap.push(c));
  if (autres.chap.length) groupes.push(autres);
  groupes.forEach(g => g.chap.sort((x, y) => Number(x.num) - Number(y.num)));
  return groupes;
}
