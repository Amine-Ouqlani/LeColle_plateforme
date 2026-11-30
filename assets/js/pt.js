/* Le Collé — accueil de la filière PT : les chapitres, puis tous les documents à télécharger */
'use strict';

/* anciennes adresses (onglets) */
const ancien = { annales: 'annales.html', entrainement: 'entrainement.html', bibliotheque: 'pt.html#documents' }[location.hash.slice(1)];
if (ancien) location.replace(ancien);

cadre('pt', 'chapitres');

/* les chapitres, regroupés par partie du programme ; un chapitre absent de la liste va dans « Autres chapitres » */
const GROUPES = [
  ['rappels', 'Rappels de première année', "Les outils de PTSI dont dépend toute l'année : à reprendre dès qu'un calcul bloque.", c => Number(c.num) < 1],
  ['algebre', 'Algèbre', 'Espaces vectoriels et matrices, puis le déterminant et la réduction.', c => ['al', 'determinants', 'red'].includes(c.id)],
  ['analyse', 'Analyse', 'Séries numériques, séries entières et équations différentielles.', c => ['series', 'se', 'ed'].includes(c.id)],
  ['geometrie', 'Géométrie', 'Courbes paramétrées, propriétés métriques et enveloppes.', c => ['courbes', 'metrique'].includes(c.id)],
];
const groupes = GROUPES.map(([id, titre, desc, test]) => ({ id, titre, desc, chap: [] }));
const autres = { id: 'autres-chap', titre: 'Autres chapitres', desc: '', chap: [] };
LC.chapitres.forEach(c => (groupes.find((g, i) => GROUPES[i][3](c)) || autres).chap.push(c));
if (autres.chap.length) groupes.push(autres);
groupes.forEach(g => g.chap.sort((x, y) => Number(x.num) - Number(y.num)));
const pluriel = n => `${n} chapitre${n > 1 ? 's' : ''}`;

const ligneChapitre = c => {
  const R = ressourcesChapitre(c);
  const acces = ['livret', 'fiche', 'bilan', 'problemes'].map(k => R.find(r => r.cle === k)).filter(Boolean)
    .map(r => `<a href="chapitre.html?id=${c.id}#res-${r.cle}">${r.nom}</a>`).join('');
  return `<li><span class="n">${c.num}</span><div>
    <h3><a href="chapitre.html?id=${c.id}">${c.titre}</a></h3>
    <p>${c.accroche.replace(/^Rappels de première année : (.)/, (m, l) => l.toUpperCase())}</p>
    <p class="links"><a href="chapitre.html?id=${c.id}"><b>Ouvrir le chapitre →</b></a>${acces}</p></div></li>`;
};
const chapitres = groupes.map(g => `<section class="groupe-chap" id="${g.id}">
    <h2>${g.titre} <span class="tag">${pluriel(g.chap.length)}</span></h2>
    ${g.desc ? `<p class="muted">${g.desc}</p>` : ''}
    <ol class="chapters">${g.chap.map(ligneChapitre).join('')}</ol></section>`).join('');

/* documents : un PDF par ressource et par chapitre, dans l'ordre des pages de chapitre */
const pdf = (id, nom) => { const d = doc(id); return `<a href="${urlFichier(d.fichier)}" download="${nomFichier(d)}" title="${esc(d.titre)} · ${d.pages} pages">${nom}</a>`; };
const ligneDl = c => `<li><span class="n">${c.num}</span><div>
    <a class="t" href="chapitre.html?id=${c.id}#ressources">${c.titre}</a>
    <p class="dl-chips">${ressourcesChapitre(c).map(r => pdf(r.doc, r.court || r.nom)).join('')}</p></div></li>`;
const parChapitre = groupes.map(g => `<h4 class="dl-groupe">${g.titre}</h4><ol class="dl-chap">${g.chap.map(ligneDl).join('')}</ol>`).join('');

const ligneDoc = id => {
  const d = doc(id);
  const lire = d.type === 'presentation' || /^presentations-/.test(id) ? slidesUrl(id, 1) : lecteurUrl(id, 1);
  return `<li class="row"><div class="main">${d.titre}<br><span class="tag">${d.sousTitre} · ${d.pages} pages</span></div>
    <div class="side"><a href="${lire}">Lire</a>${lienPdf(d)}</div></li>`;
};
const statiques = LC.chapitres.filter(c => c.presentation).map(c => c.presentation.statique.doc);
const sources = [...new Set(Object.values(LC.documents).filter(d => d.source).map(d => d.source))];

$('#contenu').innerHTML = `
  <h1>Mathématiques PT</h1>
  <p class="intro">Chaque chapitre a sa page : le cours (livret, présentation, fiche), puis les exercices pour s'entraîner (exercice bilan, cinq problèmes, TD corrigé). Ouvre le chapitre que tu travailles. Les rappels de première année sont là pour reprendre une notion de PTSI qui manque.</p>

  <nav class="sommaire-pt" id="chapitres" aria-label="Parties">${groupes.map(g => `<a href="#${g.id}">${g.titre} <span class="tag">${g.chap.length}</span></a>`).join('')}<a href="#documents">Documents à télécharger</a></nav>

  ${chapitres}

  <h2 id="documents">Documents à télécharger</h2>
  <p class="muted">Tous les PDF de la filière. Pour les lire en ligne, passe par la page du chapitre.</p>

  <h3>Tous les chapitres en un document</h3>
  <ul class="list">${['livret-pt', 'presentations-pt', 'presentations-pt-statique'].map(ligneDoc).join('')}</ul>

  <h3>Par chapitre</h3>
  ${parChapitre}

  <details class="plus" id="autres"><summary>Autres documents <span class="tag">(${statiques.length + 3})</span></summary>
    <ul class="list">${statiques.map(ligneDoc).join('')}${['revision', 'dl3', 'archive'].map(ligneDoc).join('')}</ul>
  </details>
  <details class="plus"><summary>Sources LaTeX <span class="tag">(${sources.length})</span></summary>
    <ul class="list">${sources.map(s => `<li class="row"><div class="main"><a href="${s}" download>${s.split('/').pop()}</a></div></li>`).join('')}</ul>
  </details>`;
renderMath($('#contenu'));
if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 0);
