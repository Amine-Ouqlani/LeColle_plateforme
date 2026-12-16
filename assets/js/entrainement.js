/* Le Collé PT — entraînement : devoirs, séances et examens blancs */
'use strict';

cadre('pt', 'entrainement');


const lienX = l => l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>` : `<a href="${lecteurUrl(l.doc, l.page || 1)}">${l.label}</a>`;
const sujet = s => {
  const total = s.parties ? s.parties.reduce((t, p) => t + p.points, 0) : s.bareme ? s.bareme.reduce((t, b) => t + b.points, 0) : null;
  const liens = s.liens ? s.liens.map(lienX).join('') : (s.sujetExterne ? `<a href="${s.sujetExterne.url}" target="_blank" rel="noopener">${s.sujetExterne.label}</a>` : '') +
    (s.enonce ? `<a href="${lecteurUrl(s.enonce.doc, s.enonce.page)}">${s.enonce.label || 'Sujet'}</a><a href="${lecteurUrl(s.corrige.doc, s.corrige.page)}">Corrigé</a>` : '');
  const seance = s.seance ? ' · séance du ' + s.seance.charAt(0).toLowerCase() + s.seance.slice(1) : '';
  const ressources = s.ressources ? `<p class="small"><b>Pour aller plus loin.</b></p><ul class="small">${s.ressources.map(r =>
    `<li>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.label}</a>` : `<a href="${lecteurUrl(r.doc, r.page || 1)}">${r.label}</a>`}${r.detail ? ` <span class="muted">— ${r.detail}</span>` : ''}</li>`).join('')}</ul>` : '';
  const compo = s.parties ? `<p class="small"><b>Composition et barème.</b></p><ol class="small">${s.parties.map(p => {
    const a = LC.annales.find(x => x.id === p.annale);
    return `<li><a href="annale.html?id=${a.id}">${a.concours} ${a.annee}, ${a.partie}</a> — ${p.questions} <span class="tag">(${String(p.points).replace('.', ',')} pts : ${p.detail})</span></li>`;
  }).join('')}</ol>` : s.bareme ? `<p class="small"><b>Composition et barème.</b></p><ol class="small">${s.bareme.map(b =>
    `<li>${b.titre} <span class="tag">(${String(b.points).replace('.', ',')} pts : ${b.detail})</span></li>`).join('')}</ol>` : '';
  const objectif = s.objectif ? `<p class="small">${s.objectif.charAt(0).toUpperCase() + s.objectif.slice(1)}</p>` : '';
  return `<li id="${s.id}"><div class="row"><div class="main">${s.titre}<br><span class="tag">${dureeTexte(s.duree)}${total ? ` · noté sur ${total}` : ''}${seance} · ${s.chapitres.map(id => chap(id).titre).join(', ')}</span></div><div class="side">${liens}</div></div>
    <details class="plus"><summary>Détails</summary><div class="detail-sujet">${objectif}<p class="small muted">${s.description}</p>${compo}${ressources}</div></details></li>`;
};

// rubriques de la page : chaque sujet va dans la rubrique de son champ « groupe », sinon selon son type
const RUBRIQUES = [
  ['vacances', 'Vacances de Noël : deux sujets de révision', "Deux sujets de 4 h 30 composés à partir de la Banque PT, sur tous les chapitres déjà vus. Un sujet tous les deux ou trois jours, en temps réel, puis la correction le lendemain."],
  ['en-cours', 'Le dernier DS : DS 3 du 30 novembre', "Refais d'abord les questions que tu n'as pas traitées, puis compare ta rédaction avec le corrigé, question par question."],
  ['seances', 'Séances', 'Ce qui a été travaillé en séance, du plus récent au plus ancien.'],
  ['devoirs', 'Devoirs de la classe', 'Corrigés et commentés.'],
  ['examens', 'Examens blancs', 'Sans document ni calculatrice, en temps limité.']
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
  renderMath($('#rubriques'));
}

$('#contenu').innerHTML = `
  <h1>Entraînement</h1>
  <p class="intro">Les devoirs, les séances et les examens blancs. Les exercices d'un chapitre sont sur sa page.</p>
  <div class="filtre-ent">
    <label for="filtre-chap">Chapitre</label>
    <select id="filtre-chap"><option value="tous">Tous (${LC.entrainement.length})</option>${chapsUtiles.map(c =>
      `<option value="${c.id}">${c.num} · ${c.titre} (${LC.entrainement.filter(s => s.chapitres.includes(c.id)).length})</option>`).join('')}</select>
    <p class="links small" id="sommaire-ent"></p>
  </div>
  <div id="rubriques"></div>`;
$('#filtre-chap').addEventListener('change', ev => { E.ch = ev.target.value; afficher(); });
afficher();

if (location.hash) setTimeout(() => { const el = document.getElementById(location.hash.slice(1)); if (el) { el.querySelector('details')?.setAttribute('open', ''); el.scrollIntoView(); } }, 0);
