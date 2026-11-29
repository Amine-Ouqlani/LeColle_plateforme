/* Le Collé PT — entraînement : le parcours en cinq étapes, par chapitre, puis les évaluations communes */
'use strict';

cadre('pt', 'entrainement');

const ETAPES = [
  ['etape-1', 'Consolider le cours', 'fiche, questions rapides, exercice bilan, applications directes'],
  ['etape-2', 'Travailler les méthodes', 'exercices classiques, erreurs fréquentes'],
  ['etape-3', 'Les 5 problèmes', 'la sélection des séances, avec indications et corrections'],
  ['etape-4', 'Approfondir', 'synthèse, exercices difficiles'],
  ['etape-5', 'Se préparer aux évaluations', 'devoirs, examens blancs, annales']
];

const lienX = l => l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>` : `<a href="${lecteurUrl(l.doc, l.page || 1)}">${l.label}</a>`;
const sujet = s => {
  const total = s.parties ? s.parties.reduce((t, p) => t + p.points, 0) : s.bareme ? s.bareme.reduce((t, b) => t + b.points, 0) : null;
  const liens = s.liens ? s.liens.map(lienX).join('') : (s.sujetExterne ? `<a href="${s.sujetExterne.url}" target="_blank" rel="noopener">${s.sujetExterne.label}</a>` : '') +
    (s.enonce ? `<a href="${lecteurUrl(s.enonce.doc, s.enonce.page)}">${s.enonce.label || 'Sujet'}</a><a href="${lecteurUrl(s.corrige.doc, s.corrige.page)}">Corrigé</a>` : '');
  const infos = (s.seance || s.objectif) ? `<p class="small" style="margin-top:4px">${s.seance ? `<span class="badge-seance">Séance du ${s.seance.charAt(0).toLowerCase() + s.seance.slice(1)}</span> ` : ''}${s.typeTexte ? `<b>${s.typeTexte}</b>` : ''}${s.theme ? ` · thème : ${s.theme}` : ''}${s.objectif ? `<br><span class="muted">Objectif : ${s.objectif}</span>` : ''}</p>` : '';
  const ressources = s.ressources ? `<details class="plus"><summary>Ressources complémentaires</summary><ul class="small">${s.ressources.map(r =>
    `<li>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.label}</a>` : `<a href="${lecteurUrl(r.doc, r.page || 1)}">${r.label}</a>`}${r.detail ? ` <span class="muted">— ${r.detail}</span>` : ''}</li>`).join('')}</ul></details>` : '';
  const parties = s.parties ? `<details class="plus"><summary>Composition et barème</summary><ol class="small">${s.parties.map(p => {
    const a = LC.annales.find(x => x.id === p.annale);
    return `<li><a href="annale.html?id=${a.id}">${a.concours} ${a.annee}, ${a.partie}</a> — ${p.questions} <span class="tag">(${String(p.points).replace('.', ',')} pts : ${p.detail})</span></li>`;
  }).join('')}</ol></details>` : s.bareme ? `<details class="plus"><summary>Composition et barème</summary><ol class="small">${s.bareme.map(b =>
    `<li>${b.titre} <span class="tag">(${String(b.points).replace('.', ',')} pts : ${b.detail})</span></li>`).join('')}</ol></details>` : '';
  return `<li id="${s.id}"><div class="row"><div class="main">${s.titre}<br><span class="tag">${dureeTexte(s.duree)}${total ? ` · noté sur ${total}` : ''} · ${s.chapitres.map(id => chap(id).titre).join(', ')}</span></div><div class="side">${liens}</div></div>
    ${infos}<details class="plus"><summary>Contenu du sujet</summary><p class="small muted" style="margin-top:4px">${s.description}</p></details>${parties}${ressources}</li>`;
};

// rubriques de la page : chaque sujet va dans la rubrique de son champ « groupe », sinon selon son type
const RUBRIQUES = [
  ['en-cours', 'En ce moment : préparation au DS du 30 novembre', "À faire dans l'ordre : la fiche de remédiation, puis le DS blanc (avec l'exercice 2 du DS de l'an dernier), puis le DS de l'an dernier en entier."],
  ['seances', 'Séances d\'entraînement par chapitre', 'Sujets de concours travaillés en séance sur un chapitre, avec corrigé Le Collé.'],
  ['devoirs', 'Devoirs de la classe', 'Les devoirs de la classe, corrigés et commentés, et un problème type devoir.'],
  ['examens', 'Examens blancs', 'En conditions réelles : sans livre ni fiche ni calculatrice, chronomètre lancé. Corrige-toi avec la fiche, puis avec le corrigé.']
];
const rubrique = s => s.groupe || (s.type === 'examen' ? 'examens' : s.type === 'concours' ? 'seances' : 'devoirs');
const E = { ch: 'tous' };
const chapsUtiles = LC.chapitres.filter(c => LC.entrainement.some(s => s.chapitres.includes(c.id)));

function afficher() {
  const garde = s => E.ch === 'tous' || s.chapitres.includes(E.ch);
  const blocs = RUBRIQUES.map(([id, titre, texte]) => {
    const l = LC.entrainement.filter(s => rubrique(s) === id && garde(s));
    if (!l.length) return '';
    return `<section id="${id}"><h2>${titre} <span class="tag">(${l.length})</span></h2><p class="muted">${texte}</p><ul class="list">${l.map(sujet).join('')}</ul></section>`;
  }).join('');
  $('#rubriques').innerHTML = blocs || '<p class="muted">Aucun sujet pour ce chapitre pour l\'instant.</p>';
  $('#sommaire-ent').innerHTML = RUBRIQUES.filter(([id]) => LC.entrainement.some(s => rubrique(s) === id && garde(s)))
    .map(([id, titre]) => `<a href="#${id}">${titre.replace(/ :.*/, '')}</a>`).join('');
  document.querySelectorAll('.choix-chap button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ch === E.ch)));
  renderMath($('#rubriques'));
}

$('#contenu').innerHTML = `
  <h1>Entraînement</h1>
  <p class="intro">Les sujets à faire en conditions de devoir, classés par rubrique. Pour s'entraîner chapitre par chapitre (exercice bilan, 5 problèmes, TD corrigé), aller sur la page du chapitre.</p>
  <details class="plus"><summary>Le parcours en cinq étapes, sur chaque page de chapitre</summary>
    <ol class="etapes-def">${ETAPES.map(([, t, d]) => `<li><b>${t}</b> — <span class="muted">${d}</span></li>`).join('')}</ol></details>
  <nav class="choix-chap" aria-label="Filtrer par chapitre"><button type="button" data-ch="tous">Tous <span class="tag">(${LC.entrainement.length})</span></button>${chapsUtiles.map(c =>
    `<button type="button" data-ch="${c.id}">${c.titre} <span class="tag">(${LC.entrainement.filter(s => s.chapitres.includes(c.id)).length})</span></button>`).join('')}</nav>
  <p class="links small" id="sommaire-ent"></p>
  <div id="rubriques"></div>`;
document.querySelectorAll('.choix-chap button').forEach(b => b.addEventListener('click', () => { E.ch = b.dataset.ch; afficher(); }));
afficher();

if (location.hash) setTimeout(() => { const el = document.getElementById(location.hash.slice(1)); if (el) { el.querySelector('details')?.setAttribute('open', ''); el.scrollIntoView(); } }, 0);
