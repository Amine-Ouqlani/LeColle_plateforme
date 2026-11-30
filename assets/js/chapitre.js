/* Le Collé — page d'un chapitre PT : le cours, les exercices, les devoirs et annales */
'use strict';

const C = chap(params.get('id')) || LC.chapitres[0];
cadre('pt', 'chapitres');
document.title = `${C.titre} — Le Collé PT`;
document.querySelector('meta[name="description"]')?.setAttribute('content', plain(C.accroche));

const EXOS = LC.exercices.filter(e => e.chapitre === C.id);
const SEL = LC.selection[C.id];
const QUESTIONS = LC.questionsAnnales.filter(q => q.chapitre === C.id);
const SUJETS = LC.entrainement.filter(s => s.chapitres.includes(C.id));
const coursDoc = C.cours.doc;
const T = C.td;
const annale = id => LC.annales.find(a => a.id === id);
const dots = n => `<span class="dots" title="difficulté ${n} sur 5" aria-label="difficulté ${n} sur 5">${'●'.repeat(n)}<span class="off">${'●'.repeat(5 - n)}</span></span>`;
const ligne = (titre, desc, liens) => `<li class="row"><div class="main">${titre}${desc ? `<br><span class="tag">${desc}</span>` : ''}</div><div class="side">${liens}</div></li>`;

/* ---------------------------------------------------------------- les ressources du chapitre (cartes) */
const RES = ressourcesChapitre(C);
const carte = r => {
  const d = doc(r.doc);
  const acts = r.actions.map(([t, h, sec]) => `<a href="${h}"${sec ? ' class="sec"' : ''}>${t}</a>`).join('');
  return `<li class="carte" id="res-${r.cle}"><p class="carte-tete"><b>${r.nom}</b><span class="tag">${d.pages} p.</span></p>
    <p class="carte-desc">${r.desc}</p>
    <p class="carte-actions">${acts}<a class="dl" href="${urlFichier(d.fichier)}" download="${nomFichier(d)}" aria-label="Télécharger le PDF : ${r.nom}">PDF</a></p></li>`;
};
const groupe = g => RES.filter(r => r.groupe === g).map(carte).join('');
const sansFiche = !C.fiche && C.cours.index
  ? `<p class="muted small note-sous">Pas encore de fiche ni de présentation pour ce chapitre : l'<a href="${lecteurUrl(coursDoc, C.cours.index)}">index des méthodes du livret</a> en tient lieu.</p>` : '';
const parties = `<details class="plus"><summary>Le livret partie par partie</summary>
    <ul class="list">${C.cours.sections.map(s => `<li class="row"><div class="main"><span class="num">${s.num}</span><a href="${lecteurUrl(coursDoc, s.page)}">${s.titre}</a></div></li>`).join('')}
    <li class="row"><div class="main"><span class="num"></span><a href="${lecteurUrl(coursDoc, C.cours.corriges.debut)}">Corrigés des exercices du livret</a></div></li></ul>
  </details>`;

/* ---------------------------------------------------------------- exercices du TD (listes repliées) */
const ORIG = { lecolle: 'livre', exemple: 'exemple du cours', devoir: 'devoir type', complementaire: 'complémentaire', cours: 'exercice du livre' };
const ligneExo = e => {
  const origine = e.origine === 'td' ? `TD ${e.td}` : ORIG[e.origine] || '';
  return `<li id="exo-${e.id}"><div class="row"><div class="main"><details><summary><span class="num">${e.num}</span>${e.titre} <span class="tag">· ${origine}${e.hp ? ' · hors programme' : ''}</span> ${dots(e.difficulte)}</summary>
    <div class="detail"><p><b>Objectif.</b> ${e.objectifs}</p><p><b>Indication.</b> ${e.indication}</p></div></details></div>
    <div class="side ex"><a href="${lecteurUrl(e.enonce.doc, e.enonce.page)}">Énoncé</a><a href="${lecteurUrl(e.corrige.doc, e.corrige.page)}">Corrigé</a></div></div></li>`;
};
const listeTD = (parties, resume) => {
  const l = EXOS.filter(e => parties.includes(e.partie)).sort((a, b) => a.num - b.num);
  return l.length ? `<details class="plus"><summary>${resume} <span class="tag">(${l.length})</span></summary><ul class="list">${l.map(ligneExo).join('')}</ul></details>` : '';
};

/* ---------------------------------------------------------------- les cinq problèmes */
const probleme = p => `<li class="pb" id="pb-${p.num}">
  <p class="pb-tete"><span class="pb-num">${p.num}</span><span><b>${p.titre}</b> <span class="tag">${dureeTexte(p.duree)} ${dots(p.difficulte)}</span></span></p>
  <div class="pb-corps">
    <p>${p.objectifs}</p>
    <p class="links pb-actions"><a href="${lecteurUrl(SEL.doc, p.page)}">Énoncé</a><a href="#pb-${p.num}" data-indic="${p.num}" aria-expanded="false" aria-controls="indic-${p.num}">Indications</a><a href="${lecteurUrl(SEL.doc, p.pageCorrige)}">Correction</a></p>
    <div class="detail indic" id="indic-${p.num}" hidden>${p.indications.map(x => `<p>${x}</p>`).join('')}</div>
  </div>
</li>`;

/* ---------------------------------------------------------------- devoirs et annales */
const parAnnale = {};
QUESTIONS.forEach(q => (parAnnale[q.annale] = parAnnale[q.annale] || []).push(q));
const annalesChap = Object.entries(parAnnale).sort((a, b) => annale(b[0]).annee - annale(a[0]).annee).map(([id, qs]) => {
  const a = annale(id);
  return ligne(`<a href="annale.html?id=${id}">${a.concours} ${a.annee} — ${a.titre}</a>`, `${a.epreuve}, ${a.partie} · questions ${qs.map(q => q.label).join(', ')}`, `<a href="${a.liens.sujet}" target="_blank" rel="noopener">Sujet</a>`);
}).join('');
const lienX = l => l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>` : `<a href="${lecteurUrl(l.doc, l.page || 1)}">${l.label}</a>`;
const evaluations = SUJETS.map(s => ligne(`<a href="entrainement.html#${s.id}">${s.titre}</a>`, `${dureeTexte(s.duree)} · ${s.typeTexte ? (/^[A-Z]{2}/.test(s.typeTexte) ? s.typeTexte : s.typeTexte.charAt(0).toLowerCase() + s.typeTexte.slice(1)) : s.type === 'examen' ? (s.parties ? 'examen blanc, extraits d\'annales' : 'examen blanc') : 'devoir'}${s.seance ? ' · séance du ' + s.seance.toLowerCase() : ''}`,
  s.liens ? s.liens.map(lienX).join('') : (s.sujetExterne ? `<a href="${s.sujetExterne.url}" target="_blank" rel="noopener">${s.sujetExterne.label}</a>` : '') +
  (s.enonce ? `<a href="${lecteurUrl(s.enonce.doc, s.enonce.page)}">${s.enonce.label || 'Sujet'}</a><a href="${lecteurUrl(s.corrige.doc, s.corrige.page)}">Corrigé</a>` : ''))).join('');

/* ---------------------------------------------------------------- page */
const i = LC.chapitres.indexOf(C), prev = LC.chapitres[i - 1], next = LC.chapitres[i + 1];
const B = C.bilan;
const pdfDe = (id, texte) => { const d = doc(id); return `<a href="${urlFichier(d.fichier)}" download="${nomFichier(d)}">${texte}</a>`; };

$('#contenu').innerHTML = `
  <nav class="fil" aria-label="Chapitres">
    <a href="pt.html">← Tous les chapitres</a>
    <span class="chap-switch">${LC.chapitres.map(c => c === C ? `<span aria-current="page" title="${c.titre}">${c.num}</span>` : `<a href="chapitre.html?id=${c.id}" title="Chapitre ${c.num} — ${c.titre}">${c.num}</a>`).join('')}</span>
  </nav>
  <p class="kicker">${Number(C.num) < 1 ? `Chapitre ${C.num} · rappels de première année` : `Chapitre ${C.num}`}</p>
  <h1>${C.titre}</h1>
  <p class="intro">${C.accroche}</p>
  <p class="ancres"><a href="#ressources">Cours</a><a href="#exercices">Exercices</a>${evaluations || annalesChap ? '<a href="#devoirs">Devoirs et annales</a>' : ''}</p>

  <h2 id="ressources">Cours</h2>
  <ul class="cartes">${groupe('apprendre')}</ul>
  ${sansFiche}
  ${parties}

  <h2 id="exercices">Exercices</h2>
  ${B ? `<section class="bloc" id="res-bilan"><h3>Exercice bilan</h3>
    <ul class="list">${ligne(`${B.duree} min, sans document`, 'à faire après la fiche ; le corrigé dit ce qu\'il faut revoir', `<a href="${lecteurUrl(B.doc, 1)}">Énoncé</a><a href="${lecteurUrl(B.doc, B.corrige)}">Corrigé</a>`)}</ul>
    ${C.flash && C.flash.length ? `<details class="plus"><summary>Questions rapides <span class="tag">(${C.flash.length})</span></summary><div class="qa">${C.flash.map(f => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('')}</div></details>` : ''}
  </section>` : ''}

  ${SEL ? `<section class="bloc" id="etape-3"><h3>Cinq problèmes</h3>
    <p class="muted">Du plus simple au niveau concours. Cherche d'abord, ouvre les indications si tu bloques. Les cinq en un seul PDF : ${pdfDe(SEL.doc, 'télécharger')}.</p>
    <ol class="pbs">${SEL.problemes.map(probleme).join('')}</ol>
  </section>` : ''}

  ${T ? `<section class="bloc" id="res-td"><h3>TD corrigé</h3>
    <p class="muted">${EXOS.length} exercices, du plus direct au plus difficile. ${pdfDe(T.doc, 'Énoncés')} et ${pdfDe(T.corrections, 'corrections')} en PDF.</p>
    ${listeTD(['I'], 'Applications directes')}
    ${listeTD(['II'], 'Exercices classiques')}
    ${listeTD(['III'], 'Synthèse')}
    ${listeTD(['IV'], 'Difficiles, type concours')}
    ${C.erreurs && C.erreurs.length ? `<details class="plus"><summary>Erreurs fréquentes <span class="tag">(${C.erreurs.length})</span></summary><ul class="erreurs">${C.erreurs.map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}
  </section>` : ''}

  ${evaluations || annalesChap ? `<h2 id="devoirs">Devoirs et annales</h2>
    ${evaluations ? `<ul class="list">${evaluations}</ul>` : ''}
    ${annalesChap ? `<details class="plus"><summary>Questions de concours corrigées <span class="tag">(${QUESTIONS.length})</span></summary><ul class="list">${annalesChap}</ul></details>` : ''}` : ''}
  <p class="links autres-liens">${C.programme === 'PTSI' || Number(C.num) < 1 ? '' : `<a href="annales.html?theme=${C.id}">Sujets de la Banque PT sur ce chapitre</a>`}<a href="annales.html?vue=classiques&ch=${C.id}">Exercices classiques</a></p>

  <nav class="pager" aria-label="Chapitre précédent ou suivant">${prev ? `<a href="chapitre.html?id=${prev.id}"><span class="tag">← Chapitre ${prev.num}</span>${prev.titre}</a>` : '<span></span>'}${next ? `<a class="next" href="chapitre.html?id=${next.id}"><span class="tag">Chapitre ${next.num} →</span>${next.titre}</a>` : ''}</nav>`;
renderMath($('#contenu'));

/* indications des problèmes : affichées sur place */
$$('[data-indic]').forEach(a => a.addEventListener('click', ev => {
  ev.preventDefault();
  const d = $('#indic-' + a.dataset.indic); d.hidden = !d.hidden; a.setAttribute('aria-expanded', String(!d.hidden));
}));

/* ancres, y compris celles des versions précédentes du site */
const alias = { cours: 'ressources', presentation: 'res-presentation', fiche: 'res-fiche', bilan: 'res-bilan', ensemble: '', td: 'res-td', revision: 'res-bilan', annales: 'devoirs',
  'res-problemes': 'etape-3', 'res-corrections': 'res-td', entrainement: 'exercices', 'etape-1': 'res-bilan', 'etape-2': 'res-td', 'etape-4': 'res-td', 'etape-5': 'devoirs' };
const h = location.hash.slice(1);
const cible = h in alias ? alias[h] : h;
const exo = params.get('exo');
setTimeout(() => {
  const li = exo && document.getElementById('exo-' + exo);
  if (li) { li.closest('details.plus').open = true; li.querySelector('details').open = true; li.scrollIntoView({ block: 'center' }); }
  else if (cible) document.getElementById(cible)?.scrollIntoView();
}, 0);
