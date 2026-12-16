// Réécrit data/pt/documents.js dans l'ordre du parcours (documents complets, puis chapitre par chapitre :
// livret, présentation, fiche, exercice bilan ; autres documents ; sélections ; TD en dernier, bloc régénéré
// par outils/td/integrer.py). Les nombres de pages sont relus dans les PDF par outils/livrets/construire.py.
// Usage : node outils/documents_maj.js
const fs = require('fs'), vm = require('vm');
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('data/pt/documents.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('data/pt/chapitres.js', 'utf8'), ctx);
const D = ctx.LC.documents, CH = ctx.LC.chapitres;
const MAJ = '2026-11-11';

// nouveaux documents (le nombre de pages est corrigé par construire.py)
const nouveau = (id, o) => { if (!D[id]) { const { description, ...r } = o; D[id] = Object.assign(r, { pages: 1, version: 'v1', maj: MAJ, description }); } };
nouveau('livre-calculs', { titre: 'Calculs algébriques', sousTitre: 'Chapitre 0.1 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-calculs.pdf', source: 'docs/pt/sources/livre-calculs.tex',
  description: "Rappels de PTSI : symbole somme (linéarité, Chasles, changement d'indice, télescopage), sommes de référence et somme géométrique, sommes doubles, produits et factorielle, coefficients binomiaux et binôme de Newton, systèmes linéaires et pivot de Gauss. Exercices corrigés à la fin." });
nouveau('presentation-calculs', { titre: 'Présentation — Calculs algébriques', sousTitre: 'Chapitre 0.1 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-calculs.pdf', source: 'docs/pt/sources/presentation-calculs.tex',
  description: "Les sept parties du livret (§1.1 à §1.7) avec animations, et cinq exercices à chercher en séance : changements d'indice et télescopages, sommes usuelles, sommes doubles, sommes binomiales, système à paramètre." });
nouveau('presentation-calculs-statique', { titre: 'Présentation — Calculs algébriques (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-calculs-sans-animations.pdf', source: 'docs/pt/sources/presentation-calculs.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-calculs', { titre: 'Fiche de référence — Calculs algébriques', sousTitre: 'Chapitre 0.1 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-calculs.pdf', source: 'docs/pt/sources/fiche-calculs.tex',
  description: "Symbole somme, télescopage, sommes de référence, sommes doubles, produits, binôme, pivot de Gauss, choix de la méthode, pièges." });
nouveau('bilan-calculs', { titre: 'Exercice bilan — Calculs algébriques', sousTitre: 'Chapitre 0.1 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-calculs.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les pièges du symbole somme (nombre de termes, somme géométrique, produit, somme triangulaire), trois sommes, une somme double et un produit, deux sommes binomiales, un système à paramètre ; corrigé et grille de diagnostic." });
['livre-calculs', 'presentation-calculs', 'presentation-calculs-statique', 'fiche-calculs', 'bilan-calculs'].forEach(i => { D[i].maj = '2026-11-29'; });
nouveau('livre-limites', { titre: 'Limites et continuité', sousTitre: 'Chapitre 0.3 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-limites.pdf', source: 'docs/pt/sources/livre-limites.tex',
  description: "Rappels de PTSI : définition de la limite, règles de calcul, caractérisation séquentielle, encadrement et limite monotone, continuité et prolongement, théorème des valeurs intermédiaires, bornes atteintes, théorème de la bijection et fonctions réciproques. Exercices corrigés à la fin." });
nouveau('presentation-limites', { titre: 'Présentation — Limites et continuité', sousTitre: 'Chapitre 0.3 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-limites.pdf', source: 'docs/pt/sources/presentation-limites.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : formes indéterminées, existence ou non d'une limite, prolongements, TVI, une bijection de R sur ]-1,1[." });
nouveau('presentation-limites-statique', { titre: 'Présentation — Limites et continuité (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-limites-sans-animations.pdf', source: 'docs/pt/sources/presentation-limites.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-limites', { titre: 'Fiche de référence — Limites et continuité', sousTitre: 'Chapitre 0.3 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-limites.pdf', source: 'docs/pt/sources/fiche-limites.tex',
  description: "Définitions, règles de calcul, limites de référence, théorèmes d'existence, continuité, TVI, bornes atteintes, bijection, choix de la méthode, pièges." });
nouveau('bilan-limites', { titre: 'Exercice bilan — Limites et continuité', sousTitre: 'Chapitre 0.3 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-limites.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les hypothèses des théorèmes, trois limites, une non-existence, un prolongement, une équation par le TVI, une bijection ; corrigé et grille de diagnostic." });
['livre-limites', 'presentation-limites', 'presentation-limites-statique', 'fiche-limites', 'bilan-limites'].forEach(i => { D[i].maj = '2026-12-02'; });
nouveau('livre-derivabilite', { titre: 'Dérivabilité', sousTitre: 'Chapitre 0.4 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-derivabilite.pdf', source: 'docs/pt/sources/livre-derivabilite.tex',
  description: "Rappels de PTSI : nombre dérivé, opérations et dérivée d'une réciproque, extremums et théorème de Rolle, accroissements finis et monotonie, suites récurrentes, fonctions de classe C^n et formule de Leibniz. Exercices corrigés à la fin." });
nouveau('presentation-derivabilite', { titre: 'Présentation — Dérivabilité', sousTitre: 'Chapitre 0.4 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-derivabilite.pdf', source: 'docs/pt/sources/presentation-derivabilite.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : recollement et classe C^1, Rolle, inégalités par le TAF, suite récurrente, Leibniz et somme binomiale." });
nouveau('presentation-derivabilite-statique', { titre: 'Présentation — Dérivabilité (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-derivabilite-sans-animations.pdf', source: 'docs/pt/sources/presentation-derivabilite.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-derivabilite', { titre: 'Fiche de référence — Dérivabilité', sousTitre: 'Chapitre 0.4 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-derivabilite.pdf', source: 'docs/pt/sources/fiche-derivabilite.tex',
  description: "Nombre dérivé, opérations, Rolle, accroissements finis, suites récurrentes, classe C^n et Leibniz, choix de la méthode, pièges." });
nouveau('bilan-derivabilite', { titre: 'Exercice bilan — Dérivabilité', sousTitre: 'Chapitre 0.4 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-derivabilite.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les contre-exemples classiques, une dérivabilité en un point, une fonction constante par intervalles, une inégalité, une suite récurrente, une dérivée n-ième ; corrigé et grille de diagnostic." });
['livre-derivabilite', 'presentation-derivabilite', 'presentation-derivabilite-statique', 'fiche-derivabilite', 'bilan-derivabilite'].forEach(i => { D[i].maj = '2026-12-02'; });
nouveau('livre-primitives', { titre: 'Primitives et équations différentielles', sousTitre: 'Chapitre 0.5 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-primitives.pdf', source: 'docs/pt/sources/livre-primitives.tex',
  description: "Rappels de PTSI : intégrale et primitives, primitives usuelles et composées, intégration par parties, changement de variable, fractions rationnelles, équations linéaires d'ordre 1 (variation de la constante) et d'ordre 2 à coefficients constants. Exercices corrigés à la fin." });
nouveau('presentation-primitives', { titre: 'Présentation — Primitives et équations différentielles', sousTitre: 'Chapitre 0.5 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-primitives.pdf', source: 'docs/pt/sources/presentation-primitives.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : primitives de composées, intégrations par parties, le changement u = tan(t/2), deux équations d'ordre 1, deux problèmes de Cauchy d'ordre 2." });
nouveau('presentation-primitives-statique', { titre: 'Présentation — Primitives et équations différentielles (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-primitives-sans-animations.pdf', source: 'docs/pt/sources/presentation-primitives.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-primitives', { titre: 'Fiche de référence — Primitives et équations différentielles', sousTitre: 'Chapitre 0.5 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-primitives.pdf', source: 'docs/pt/sources/fiche-primitives.tex',
  description: "Primitives usuelles et composées, IPP, changements de variable, fractions rationnelles, équations d'ordre 1 et 2, choix de la méthode, pièges." });
nouveau('bilan-primitives', { titre: 'Exercice bilan — Primitives et équations différentielles', sousTitre: 'Chapitre 0.5 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-primitives.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux (intervalle, résonance, conditions initiales, bornes variables), trois primitives, une IPP, une équation d'ordre 1, une équation d'ordre 2 résonante ; corrigé et grille de diagnostic." });
['livre-primitives', 'presentation-primitives', 'presentation-primitives-statique', 'fiche-primitives', 'bilan-primitives'].forEach(i => { D[i].maj = '2026-12-02'; });
nouveau('livre-prehilbert', { titre: 'Espaces préhilbertiens', sousTitre: 'Chapitre 9 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-prehilbertiens.pdf', source: 'docs/pt/sources/livre-prehilbertiens.tex',
  description: "Produit scalaire et exemples usuels, norme et inégalité de Cauchy-Schwarz, orthogonalité et procédé de Gram-Schmidt, bases orthonormées, orthogonal d'un sous-espace, projection orthogonale, distance et problèmes de minimisation. Exercices corrigés à la fin." });
nouveau('presentation-prehilbert', { titre: 'Présentation — Espaces préhilbertiens', sousTitre: 'Chapitre 9 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-prehilbertiens.pdf', source: 'docs/pt/sources/presentation-prehilbertiens.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : un produit scalaire sur R2[X], deux inégalités de Cauchy-Schwarz, Gram-Schmidt dans R3, projections sur une droite et sur un plan, une minimisation." });
nouveau('presentation-prehilbert-statique', { titre: 'Présentation — Espaces préhilbertiens (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-prehilbertiens-sans-animations.pdf', source: 'docs/pt/sources/presentation-prehilbertiens.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-prehilbert', { titre: 'Fiche de référence — Espaces préhilbertiens', sousTitre: 'Chapitre 9 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-prehilbertiens.pdf', source: 'docs/pt/sources/fiche-prehilbertiens.tex',
  description: "Produit scalaire, Cauchy-Schwarz, Gram-Schmidt, calculs en base orthonormée, orthogonal, projection orthogonale et distance, choix de la méthode, pièges." });
nouveau('bilan-prehilbert', { titre: 'Exercice bilan — Espaces préhilbertiens', sousTitre: 'Chapitre 9 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-prehilbert.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux (produit scalaire, orthogonal, base non orthonormée, Cauchy-Schwarz), un produit scalaire sur R[X], Gram-Schmidt, une projection sur un plan, une minimisation ; corrigé et grille de diagnostic." });
nouveau('livre-isometries', { titre: "Isométries d'un espace euclidien", sousTitre: 'Chapitre 10 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-isometries.pdf', source: 'docs/pt/sources/livre-isometries.tex',
  description: "Matrices orthogonales, isométries vectorielles, symétries orthogonales et réflexions, orientation, produit mixte et produit vectoriel, isométries du plan, rotations de l'espace (axe et angle), matrice d'une rotation donnée. Exercices corrigés à la fin." });
nouveau('presentation-isometries', { titre: "Présentation — Isométries d'un espace euclidien", sousTitre: 'Chapitre 10 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-isometries.pdf', source: 'docs/pt/sources/presentation-isometries.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : une matrice orthogonale, écrire une réflexion, une isométrie du plan, axe et angle d'une rotation, écrire une rotation." });
nouveau('presentation-isometries-statique', { titre: "Présentation — Isométries d'un espace euclidien (sans animations)", sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-isometries-sans-animations.pdf', source: 'docs/pt/sources/presentation-isometries.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-isometries', { titre: 'Fiche de référence — Isométries', sousTitre: 'Chapitre 10 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-isometries.pdf', source: 'docs/pt/sources/fiche-isometries.tex',
  description: "Matrices orthogonales, caractérisations des isométries, symétries orthogonales et réflexions, produit vectoriel, isométries du plan, rotations de l'espace, choix de la méthode, pièges." });
nouveau('bilan-isometries', { titre: "Exercice bilan — Isométries d'un espace euclidien", sousTitre: 'Chapitre 10 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-isometries.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux (déterminant et orthogonalité, projection, angle d'une rotation, composée de réflexions), deux isométries du plan, une réflexion et une rotation de l'espace, écrire une rotation ; corrigé et grille de diagnostic." });
nouveau('livre-probas', { titre: 'Espaces probabilisés', sousTitre: 'Chapitre 11 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-probas.pdf', source: 'docs/pt/sources/livre-probas.tex',
  description: "Probabilité uniforme (le dénombrement est au chapitre 0.8), probabilités conditionnelles, composées, totales, formule de Bayes, univers dénombrable et σ-additivité, systèmes complets, continuité monotone, indépendance mutuelle et loi binomiale. Exercices corrigés à la fin." });
nouveau('presentation-probas', { titre: 'Présentation — Espaces probabilisés', sousTitre: 'Chapitre 11 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-probas.pdf', source: 'docs/pt/sources/presentation-probas.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : un code à quatre chiffres, deux machines (Bayes), une suite de probabilités, un premier pile de rang pair, au moins un succès." });
nouveau('presentation-probas-statique', { titre: 'Présentation — Espaces probabilisés (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-probas-sans-animations.pdf', source: 'docs/pt/sources/presentation-probas.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-probas', { titre: 'Fiche de référence — Espaces probabilisés', sousTitre: 'Chapitre 11 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-probas.pdf', source: 'docs/pt/sources/fiche-probas.tex',
  description: "Dénombrement, conditionnement, probabilités composées et totales, Bayes, σ-additivité, continuité monotone, indépendance, choix de la méthode, pièges." });
nouveau('bilan-probas', { titre: 'Exercice bilan — Espaces probabilisés', sousTitre: 'Chapitre 11 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-probas.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux (incompatibles et indépendants, conditionnement, indépendance mutuelle, continuité), un dénombrement, Bayes, une suite de probabilités, un premier succès de rang multiple de 3 ; corrigé et grille de diagnostic." });
nouveau('livre-va', { titre: 'Variables aléatoires discrètes', sousTitre: 'Chapitre 12 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-va.pdf', source: 'docs/pt/sources/livre-va.tex',
  description: "Loi, espérance, théorème de transfert, variance, lois usuelles (uniforme, Bernoulli, binomiale, géométrique, Poisson), couples et covariance, fonctions génératrices, inégalités de Markov et de Bienaymé-Tchebychev, loi faible des grands nombres. Exercices corrigés à la fin." });
nouveau('presentation-va', { titre: 'Présentation — Variables aléatoires discrètes', sousTitre: 'Chapitre 12 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-va.pdf', source: 'docs/pt/sources/presentation-va.tex',
  description: "Les sept parties du livret avec animations, et cinq exercices : le minimum de deux dés, un jeu de dé, un tireur (loi géométrique), minimum et maximum en couple, somme de deux lois de Poisson." });
nouveau('presentation-va-statique', { titre: 'Présentation — Variables aléatoires discrètes (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-va-sans-animations.pdf', source: 'docs/pt/sources/presentation-va.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-va', { titre: 'Fiche de référence — Variables aléatoires', sousTitre: 'Chapitre 12 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-va.pdf', source: 'docs/pt/sources/fiche-va.tex',
  description: "Loi, espérance, transfert, variance, lois usuelles et leurs moments, couples, covariance, fonctions génératrices, Bienaymé-Tchebychev, choix de la méthode, pièges." });
nouveau('bilan-va', { titre: 'Exercice bilan — Variables aléatoires discrètes', sousTitre: 'Chapitre 12 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-va.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux (variance d'une somme, covariance, lois géométrique et de Poisson), loi d'un maximum, un transfert, une covariance, Bienaymé-Tchebychev ; corrigé et grille de diagnostic." });
['probas', 'va'].forEach(c => [`livre-${c}`, `presentation-${c}`, `presentation-${c}-statique`, `fiche-${c}`, `bilan-${c}`, `td-${c}`, `td-${c}-corrections`, `selection-${c}`]
  .forEach(i => { if (D[i]) D[i].maj = '2026-12-05'; }));
['prehilbert', 'isometries'].forEach(c => [`livre-${c}`, `presentation-${c}`, `presentation-${c}-statique`, `fiche-${c}`, `bilan-${c}`, `td-${c}`, `td-${c}-corrections`, `selection-${c}`]
  .forEach(i => { if (D[i]) D[i].maj = '2026-12-02'; }));
nouveau('livre-suites', { titre: 'Nombres réels et suites numériques', sousTitre: 'Chapitre 0.2 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-suites.pdf', source: 'docs/pt/sources/livre-suites.tex',
  description: "Rappels de PTSI : bornes supérieure et inférieure, partie entière, suites usuelles (arithmético-géométriques, récurrentes linéaires d'ordre 2), limites et formes indéterminées, croissances comparées, encadrement, limite monotone, suites adjacentes et extraites, suites récurrentes et implicites, suites complexes. Exercices corrigés à la fin." });
nouveau('presentation-suites', { titre: 'Présentation — Nombres réels et suites numériques', sousTitre: 'Chapitre 0.2 · Support de deux séances · 6 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-suites.pdf', source: 'docs/pt/sources/presentation-suites.tex',
  description: "Les diapositives des deux séances, avec 6 exercices à chercher en direct : énoncé seul, puis correction sur la diapositive suivante (raisonnement, méthode, étapes)." });
nouveau('presentation-suites-statique', { titre: 'Présentation — Nombres réels et suites numériques (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-suites-sans-animations.pdf', source: 'docs/pt/sources/presentation-suites.tex',
  description: "La même présentation, chaque diapositive dans son état final." });
nouveau('fiche-suites', { titre: 'Fiche de référence — Nombres réels et suites numériques', sousTitre: 'Chapitre 0.2 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-suites.pdf', source: 'docs/pt/sources/fiche-suites.tex',
  description: "Bornes, partie entière, suites usuelles, limites et formes indéterminées, théorèmes d'existence, suites récurrentes et implicites, suites complexes, choix de la méthode, pièges." });
nouveau('bilan-suites', { titre: 'Exercice bilan — Nombres réels et suites numériques', sousTitre: 'Chapitre 0.2 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-suites.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les pièges du chapitre (limite monotone, inégalités, $1^\\infty$, suites récurrentes), une borne supérieure, quatre limites, deux suites récurrentes ; corrigé et grille de diagnostic." });
['livre-suites', 'presentation-suites', 'presentation-suites-statique', 'fiche-suites', 'bilan-suites'].forEach(i => { D[i].maj = '2026-11-29'; });
nouveau('livre-dl', { titre: 'Relations de comparaison et développements limités', sousTitre: 'Chapitre 0.6 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-dl.pdf', source: 'docs/pt/sources/livre-dl.tex',
  description: "Rappels de PTSI : petits o et grands O, croissances comparées, équivalents (usuels, ce qui est permis, ce qui est interdit), développements limités (définition, opérations, primitivation, Taylor-Young, DL usuels), applications aux limites, à la tangente, aux extremums, aux asymptotes et aux suites. Exercices corrigés à la fin." });
nouveau('presentation-dl', { titre: 'Présentation — Relations de comparaison et développements limités', sousTitre: 'Chapitre 0.6 · Support de deux séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-dl.pdf', source: 'docs/pt/sources/presentation-dl.tex',
  description: "Les sept parties du livret (§1.1 à §1.7) avec animations, et cinq exercices à chercher en séance : ranger des fonctions, équivalents simples, calculs de DL, limites par DL, tangente et position." });
nouveau('presentation-dl-statique', { titre: 'Présentation — Relations de comparaison et développements limités (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-dl-sans-animations.pdf', source: 'docs/pt/sources/presentation-dl.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-dl', { titre: 'Fiche de référence — Relations de comparaison et DL', sousTitre: 'Chapitre 0.6 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-dl.pdf', source: 'docs/pt/sources/fiche-dl.tex',
  description: "Petits o, croissances comparées, équivalents usuels, ce qui est permis et interdit, DL (définition, opérations, DL usuels), applications, choix de la méthode, pièges." });
nouveau('bilan-dl', { titre: 'Exercice bilan — Relations de comparaison et DL', sousTitre: 'Chapitre 0.6 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-dl.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les pièges du chapitre (o local, somme et composition d'équivalents, DL et dérivabilité), trois équivalents, trois limites, un produit de DL, une étude locale complète ; corrigé et grille de diagnostic." });
['livre-dl', 'presentation-dl', 'presentation-dl-statique', 'fiche-dl', 'bilan-dl'].forEach(i => { D[i].maj = '2026-11-29'; });
nouveau('livre-complexes', { titre: 'Nombres complexes et trigonométrie', sousTitre: 'Chapitre 0.7 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-complexes.pdf', source: 'docs/pt/sources/livre-complexes.tex',
  description: "Rappels de PTSI : formules de trigonométrie et équations trigonométriques, forme algébrique, conjugué et module, exponentielle e^(iθ), formes trigonométriques, formules d'Euler et de Moivre, angle moitié, linéarisation et sommes trigonométriques, équations du second degré dans C, racines n-ièmes, exponentielle complexe et géométrie du plan. Exercices corrigés à la fin." });
nouveau('presentation-complexes', { titre: 'Présentation — Nombres complexes et trigonométrie', sousTitre: 'Chapitre 0.7 · Support de deux séances · 6 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-complexes.pdf', source: 'docs/pt/sources/presentation-complexes.tex',
  description: "Les sept parties du livret (§1.1 à §1.7) avec animations, et six exercices à chercher en séance : une valeur exacte et une équation trigonométrique, un quotient et un imaginaire pur, une puissance par la forme trigonométrique, une linéarisation et une somme binomiale, deux équations dans C, un triangle équilatéral et une rotation." });
nouveau('presentation-complexes-statique', { titre: 'Présentation — Nombres complexes et trigonométrie (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-complexes-sans-animations.pdf', source: 'docs/pt/sources/presentation-complexes.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-complexes', { titre: 'Fiche de référence — Nombres complexes et trigonométrie', sousTitre: 'Chapitre 0.7 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-complexes.pdf', source: 'docs/pt/sources/fiche-complexes.tex',
  description: "Valeurs usuelles et formules de trigonométrie, conjugué et module, forme trigonométrique, Euler et Moivre, angle moitié, linéarisation, second degré, racines de l'unité, exponentielle complexe et géométrie, choix de la méthode, pièges." });
nouveau('bilan-complexes', { titre: 'Exercice bilan — Nombres complexes et trigonométrie', sousTitre: 'Chapitre 0.7 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-complexes.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les pièges du chapitre (inégalité triangulaire, module positif, cos u = cos v, racines de l'unité), une forme algébrique et une forme trigonométrique, une linéarisation, une équation trigonométrique, deux équations dans C, un alignement ; corrigé et grille de diagnostic." });
['livre-complexes', 'presentation-complexes', 'presentation-complexes-statique', 'fiche-complexes', 'bilan-complexes', 'selection-complexes', 'td-complexes', 'td-complexes-corrections'].forEach(i => { if (D[i]) D[i].maj = '2026-12-05'; });
nouveau('livre-denombrement', { titre: 'Dénombrement', sousTitre: 'Chapitre 0.8 · rappels de première année · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-denombrement.pdf', source: 'docs/pt/sources/livre-denombrement.tex',
  description: "Rappels de PTSI : cardinal d'un ensemble fini, applications entre ensembles de même cardinal, principe des tiroirs, réunion, complémentaire et produit cartésien, listes et applications, nombre de parties 2^n, listes d'éléments distincts, permutations et anagrammes, combinaisons, preuves combinatoires (Pascal, binôme, Vandermonde), chemins, modèles de tirage et probabilité uniforme. Exercices corrigés à la fin." });
nouveau('presentation-denombrement', { titre: 'Présentation — Dénombrement', sousTitre: 'Chapitre 0.8 · Support de deux séances · 6 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-denombrement.pdf', source: 'docs/pt/sources/presentation-denombrement.tex',
  description: "Les sept parties du livret (§1.1 à §1.7) avec animations, et six exercices à chercher en séance : nombre de termes et tiroirs, diviseurs et chiffres, applications et parties, anagrammes et files d'attente, comités et chemins, une urne." });
nouveau('presentation-denombrement-statique', { titre: 'Présentation — Dénombrement (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-denombrement-sans-animations.pdf', source: 'docs/pt/sources/presentation-denombrement.tex',
  description: "La même présentation, une page par diapositive : pour relire ou imprimer." });
nouveau('fiche-denombrement', { titre: 'Fiche de référence — Dénombrement', sousTitre: 'Chapitre 0.8 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-denombrement.pdf', source: 'docs/pt/sources/fiche-denombrement.tex',
  description: "Cardinal, réunion et produit, applications et parties, listes sans répétition, permutations et anagrammes, combinaisons et identités, modèles de tirage, choix de la méthode, pièges." });
nouveau('bilan-denombrement', { titre: 'Exercice bilan — Dénombrement', sousTitre: 'Chapitre 0.8 · 20 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-denombrement.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Vrai ou faux sur les pièges du chapitre (réunion, nombre de parties, nombre d'applications, « au moins un »), mots, anagrammes et diviseurs, deux tirages dans une urne, une preuve combinatoire de la formule de Pascal ; corrigé et grille de diagnostic." });
['livre-denombrement', 'presentation-denombrement', 'presentation-denombrement-statique', 'fiche-denombrement', 'bilan-denombrement', 'selection-denombrement', 'td-denombrement', 'td-denombrement-corrections', 'livre-probas'].forEach(i => { if (D[i]) D[i].maj = '2026-12-11'; });
D['livre-probas'].description = "Probabilité uniforme (le dénombrement est au chapitre 0.8), probabilités conditionnelles, composées, totales, formule de Bayes, univers dénombrable et σ-additivité, systèmes complets, continuité monotone, indépendance mutuelle et loi binomiale. Exercices corrigés à la fin.";
nouveau('livre-al', { titre: 'Algèbre linéaire', sousTitre: 'Chapitre 1 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-algebre-lineaire.pdf', source: 'docs/pt/sources/livre-algebre-lineaire.tex',
  description: "Rappels de première année (rang, changement de base), produit et somme de sous-espaces, somme directe et base adaptée, projecteurs et symétries, hyperplans et systèmes linéaires, trace, sous-espaces stables et matrices par blocs. Exercices corrigés à la fin." });
nouveau('presentation-al', { titre: 'Présentation — Algèbre linéaire', sousTitre: 'Chapitre 1 · Support de séance · 4 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-algebre-lineaire.pdf', source: 'docs/pt/sources/presentation-algebre-lineaire.tex',
  description: "Les diapositives de la séance, avec 4 exercices à chercher en direct : énoncé seul, puis correction sur la diapositive suivante (raisonnement, méthode, étapes)." });
nouveau('presentation-al-statique', { titre: 'Présentation — Algèbre linéaire (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-algebre-lineaire-sans-animations.pdf', source: 'docs/pt/sources/presentation-algebre-lineaire.tex',
  description: "La même présentation, chaque diapositive dans son état final." });
nouveau('fiche-al', { titre: 'Fiche de référence — Algèbre linéaire', sousTitre: 'Chapitre 1 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-algebre-lineaire.pdf', source: 'docs/pt/sources/fiche-algebre-lineaire.tex',
  description: "Rappels, produit et somme de sous-espaces, projecteurs et symétries, hyperplans, trace, sous-espaces stables, choix de la méthode, pièges." });
nouveau('fiche-metrique', { titre: 'Fiche de référence — Propriétés métriques et enveloppes', sousTitre: 'Chapitre 6 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-metrique-enveloppes.pdf', source: 'docs/pt/sources/fiche-metrique-enveloppes.tex',
  description: "Longueur et abscisse curviligne, repère de Frenet et courbure, rayon et centre de courbure, développée, enveloppes, choix de la méthode, pièges." });

nouveau('livre-series', { titre: 'Séries numériques', sousTitre: 'Chapitre 7 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-series.pdf', source: 'docs/pt/sources/livre-series.tex',
  description: "Rappels sur les suites (comparaison, développements limités), séries de référence (géométriques, télescopiques, exponentielle), séries à termes positifs (comparaison, équivalents, comparaison série-intégrale, Riemann, d'Alembert), convergence absolue, séries alternées, produit de Cauchy. Démonstrations, figures et exercices corrigés." });
nouveau('presentation-series', { titre: 'Présentation — Séries numériques', sousTitre: 'Chapitre 7 · Support de trois séances · 5 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-series.pdf', source: 'docs/pt/sources/presentation-series.tex',
  description: "Les diapositives de la séance, avec 5 exercices à chercher en direct : énoncé seul, puis correction sur la diapositive suivante (raisonnement, méthode, étapes)." });
nouveau('presentation-series-statique', { titre: 'Présentation — Séries numériques (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-series-sans-animations.pdf', source: 'docs/pt/sources/presentation-series.tex',
  description: "La même présentation, chaque diapositive dans son état final." });
nouveau('fiche-series', { titre: 'Fiche de référence — Séries numériques', sousTitre: 'Chapitre 7 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-series.pdf', source: 'docs/pt/sources/fiche-series.tex',
  description: "Outils sur les suites, séries de référence, théorèmes pour les termes positifs, convergence absolue, séries alternées, produit de Cauchy, choix de la méthode, pièges." });
nouveau('bilan-series', { titre: 'Exercice bilan — Séries numériques', sousTitre: 'Chapitre 7 · 15 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-series.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Un exercice court qui reprend les notions essentielles du chapitre, à faire en début de séance sans document pour vérifier ce qui est acquis. Page 1 : l'énoncé ; ensuite : le corrigé et, pour chaque question, les notions testées et la lacune que révèle une erreur." });
nouveau('livre-se', { titre: 'Séries entières', sousTitre: 'Chapitre 8 · livret : cours, méthodes, exercices corrigés', type: 'cours',
  fichier: 'docs/pt/livres/livre-series-entieres.pdf', source: 'docs/pt/sources/livre-series-entieres.tex',
  description: "Série de Taylor (formule avec reste intégral, exponentielle, cosinus, sinus, ch, sh), rayon de convergence (lemme d'Abel, comparaison, équivalents, d'Alembert), somme et produit de Cauchy, fonction somme (continuité, dérivation et intégration terme à terme), développements usuels, méthodes de développement (opérations, éléments simples, équation différentielle). Démonstrations, figures et exercices corrigés." });
nouveau('presentation-se', { titre: 'Présentation — Séries entières', sousTitre: 'Chapitre 8 · Support de trois séances · 6 exercices intégrés', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-series-entieres.pdf', source: 'docs/pt/sources/presentation-series-entieres.tex',
  description: "Les diapositives de la séance, avec 6 exercices à chercher en direct : énoncé seul, puis correction sur la diapositive suivante (raisonnement, méthode, étapes)." });
nouveau('presentation-se-statique', { titre: 'Présentation — Séries entières (sans animations)', sousTitre: 'Une page par diapositive', type: 'presentation',
  fichier: 'docs/pt/presentations/presentation-series-entieres-sans-animations.pdf', source: 'docs/pt/sources/presentation-series-entieres.tex',
  description: "La même présentation, chaque diapositive dans son état final." });
nouveau('fiche-se', { titre: 'Fiche de référence — Séries entières', sousTitre: 'Chapitre 8 · imprimable', type: 'fiche',
  fichier: 'docs/pt/fiches/fiche-series-entieres.pdf', source: 'docs/pt/sources/fiche-series-entieres.tex',
  description: "Série de Taylor, rayon de convergence et son calcul, fonction somme, développements usuels, méthodes de développement, pièges ; en fin de fiche, arbre de décision pour le rayon, synthèse « quelle méthode ? » et réflexes avant de rendre." });
nouveau('bilan-se', { titre: 'Exercice bilan — Séries entières', sousTitre: 'Chapitre 8 · 25 min · énoncé, corrigé détaillé, notions évaluées', type: 'bilan',
  fichier: 'docs/pt/bilans/bilan-se.pdf', source: 'docs/pt/sources/exercices-bilan.tex',
  description: "Un exercice court qui reprend les notions essentielles du chapitre, à faire en début de séance sans document pour vérifier ce qui est acquis. Page 1 : l'énoncé ; ensuite : le corrigé et, pour chaque question, les notions testées et la lacune que révèle une erreur." });
['livre-se', 'presentation-se', 'presentation-se-statique', 'fiche-se'].forEach(i => { D[i].maj = '2026-11-26'; });
D['bilan-se'].maj = '2026-11-27';
nouveau('ent-red-corrige', { titre: 'Entraînement — Réduction : corrigé Le Collé', sousTitre: 'Banque PT 2018 et 2015, Mathématiques A, problèmes d\'algèbre · corrigé non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/ent-red-corrige.pdf', source: 'docs/pt/sources/entrainement-reduction.tex',
  description: "Corrigés détaillés, rédigés par Le Collé (non officiels), des problèmes d'algèbre de la Banque PT 2018 (page 1) et 2015 (page 5), Mathématiques A : choix de la méthode, pièges, résultats à retenir, liens avec le DL 3. Calculs vérifiés par calcul formel." });

nouveau('ent-ser-sujet', { titre: 'Entraînement — Séries numériques et séries entières', sousTitre: 'Sujet Le Collé · séance du samedi 28 novembre 2026 · 2 h', type: 'devoir',
  fichier: 'docs/pt/examens/ent-series-sujet.pdf', source: 'docs/pt/sources/entrainement-series-sujet.tex',
  description: "Sujet d'entraînement rédigé par Le Collé (pas une annale), dans l'esprit d'un DS : nature de séries numériques, développement asymptotique, télescopage ; rayons de convergence, somme d'une série entière et continuité au bord, développement de ln(1+x+x²) ; équation xy''+2y'+xy=0 résolue par les séries entières." });
nouveau('ent-ser-corrige', { titre: 'Entraînement — Séries numériques et séries entières : corrigé', sousTitre: 'Corrigé Le Collé, rédigé comme une copie', type: 'devoir',
  fichier: 'docs/pt/examens/ent-series-corrige.pdf', source: 'docs/pt/sources/entrainement-series-corrige.tex',
  description: "Corrigé complet du sujet d'entraînement du 28 novembre : exercice 1 page 1, exercice 2 page 2, exercice 3 page 3. Résultats vérifiés par calcul formel." });
['ent-ser-sujet', 'ent-ser-corrige'].forEach(i => { D[i].maj = '2026-11-26'; });
nouveau('dsb-sujet', { titre: "DS blanc — d'après la Banque PT", sousTitre: 'Énoncé · 4 h · réduction, séries numériques, équations différentielles, séries entières', type: 'devoir',
  fichier: 'docs/pt/examens/ds-blanc-sujet.pdf', source: 'docs/pt/sources/ds-blanc-banque-pt-sujet.tex',
  description: "Sujet composé d'extraits reformulés de la Banque PT, sur le modèle du DS 3 de l'an dernier : l'équation matricielle M²−2M=A par diagonalisation et commutation, puis le système X'=AX (2024, Maths B, exercice 3, complété) ; série alternée de logarithmes (2026, Maths C, partie I), reste de Riemann, série de Bertrand et nature de séries classiques, dont le piège des équivalents pour une série alternée ; exercice classique sur la constante d'Euler (Le Collé) : H_n = ln n + γ + o(1) par télescopage, séries Σ1/H_n et Σ(−1)ⁿ/H_n, somme de la série harmonique alternée (ln 2) ; système différentiel C'=−2xS, S'=2xC résolu par les séries entières puis directement, via C²+S²=1 et Z=C+iS (2025, Maths C, partie II, complété) ; développement en série entière de la tangente (2022, Maths C, partie II)." });
nouveau('dsb-corrige', { titre: "DS blanc — d'après la Banque PT : corrigé Le Collé", sousTitre: 'Corrigé rédigé comme une copie · non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/ds-blanc-corrige.pdf', source: 'docs/pt/sources/ds-blanc-banque-pt-corrige.tex',
  description: "Corrigé complet du DS blanc : exercice 1 page 1, exercice 2 page 2, exercice 3 page 4, exercice 4 page 5, exercice 5 page 6. Résultats vérifiés par calcul formel." });
['dsb-sujet', 'dsb-corrige'].forEach(i => { D[i].maj = '2026-11-26'; });
nouveau('remed-1128', { titre: 'Fiche de remédiation — séries, équivalents, croissances comparées', sousTitre: 'Les points à reprendre après la séance du 28 novembre · 9 pages', type: 'devoir',
  fichier: 'docs/pt/examens/fiche-remediation-2026-11-28.pdf', source: 'docs/pt/sources/fiche-remediation-2026-11-28.tex',
  description: "Fiche Le Collé ciblée sur les difficultés de la séance du 28 novembre : croissances comparées (p. 1), petits o et équivalents (p. 2), convergence de l'intégrale de la question 3.(a) du DS 3 (p. 3), méthode pour la nature d'une série (p. 4), séries alternées et critère spécial (p. 5), limite de (1+1/n)^n (p. 5), changement d'indice, sommes géométriques et télescopage (p. 6), rayon de convergence et fonctions DSE (p. 7), équations différentielles : théorème de Cauchy linéaire et raccordement (p. 8). Exercices courts dans chaque partie, réponses page 9." });
D['remed-1128'].maj = '2026-11-28';
D['remed-1128'].version = 'v2';
['selection-se', 'td-se', 'td-se-corrections'].forEach(i => { D[i].maj = '2026-11-26'; });
['selection-suites', 'td-suites', 'td-suites-corrections'].forEach(i => { D[i].maj = '2026-11-29'; });
nouveau('ds3-2026-sujet', { titre: 'DS 3 de la classe (30 novembre 2026)', sousTitre: 'Énoncé retapé · séries alternées, équations différentielles, réduction', type: 'devoir',
  fichier: 'docs/pt/examens/ds3-2026-sujet.pdf', source: 'docs/pt/sources/ds3-2026-sujet.tex',
  description: "Le devoir surveillé n° 3 de la classe (lundi 30 novembre 2026, 4 h). Exercice 1 : intégrales de tan^n, séries alternées, comparaison série-intégrale. Exercice 2 : diagonalisation de P ↦ ½(X²+1)P'', équations différentielles et séries entières. Exercice 3 : matrice tridiagonale, polynôme annulateur, valeurs propres 2cos(kπ/(n+1))." });
nouveau('ds3-2026-corrige', { titre: 'DS 3 de la classe (30 novembre 2026) : corrigé Le Collé', sousTitre: 'Corrigé détaillé · non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/ds3-2026-corrige.pdf', source: 'docs/pt/sources/ds3-2026-corrige.tex',
  description: "Corrigé complet du DS 3 du 30 novembre 2026, rédigé par Le Collé (non officiel), toutes les étapes écrites : Exercice 1 page 1, Exercice 2 page 5, Exercice 3 page 9." });
['ds3-2026-sujet', 'ds3-2026-corrige'].forEach(i => { D[i].maj = '2026-11-30'; });
nouveau('ds3-2025-sujet', { titre: "Sujet de l'année dernière — DS 3 (1er décembre 2025)", sousTitre: 'Énoncé · sous-espaces stables, constante d\'Apéry', type: 'devoir',
  fichier: 'docs/pt/examens/ds3-2025-sujet.pdf', source: 'docs/pt/examens/ds3-2025-sujet.pdf',
  description: "Le devoir surveillé n° 3 de la classe, l'an dernier (lundi 1er décembre 2025). Exercice 1 : plans et droites stables d'un endomorphisme de R³. Exercice 2 : ζ(3), séries, intégrales généralisées, équation différentielle et séries entières." });
nouveau('ds3-2025-corrige', { titre: "Sujet de l'année dernière — DS 3 : corrigé Le Collé", sousTitre: 'Corrigé rédigé comme une copie de concours · non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/ds3-2025-corrige.pdf', source: 'docs/pt/sources/ds3-2025-corrige.tex',
  description: "Corrigé complet du DS 3 du 1er décembre 2025, rédigé par Le Collé (non officiel) : Exercice 1 page 1, Exercice 2 page 5. Rédaction de copie, sans commentaires de méthode." });

nouveau('rev-noel-analyse', { titre: 'Sujet de révision 1 — Analyse', sousTitre: "Vacances de Noël 2026 · d'après la Banque PT · énoncé · 4 h 30", type: 'devoir',
  fichier: 'docs/pt/examens/revision-noel-analyse-sujet.pdf', source: 'docs/pt/sources/revision-noel-analyse-sujet.tex',
  description: "Sujet d'analyse en un seul document, composé d'extraits reformulés de la Banque PT (2022 C, 2024 C, 2023 B) : tangente et arctangente, série entière de la tangente par le produit de Cauchy, nombres de Bernoulli, équation y''+y=cos x/sin x, étude d'une courbe paramétrée et de deux séries. Aucune intégrale généralisée." });
nouveau('rev-noel-algebre', { titre: 'Sujet de révision 2 — Algèbre et probabilités', sousTitre: "Vacances de Noël 2026 · d'après la Banque PT · énoncé · 4 h 30", type: 'devoir',
  fichier: 'docs/pt/examens/revision-noel-algebre-sujet.pdf', source: 'docs/pt/sources/revision-noel-algebre-sujet.tex',
  description: "Sujet d'algèbre et de probabilités en un seul document, composé d'extraits reformulés de la Banque PT (2019 B, 2024 B, 2018 A, 2025 A) : inverses et comatrice, équation M²−2M=A, polynômes annulateurs et diagonalisabilité, paris entre amis (loi binomiale, lois conditionnelles, dénombrement, covariance)." });
['rev-noel-analyse', 'rev-noel-algebre'].forEach(i => { D[i].maj = '2026-12-13'; });
D['rev-noel-analyse'].pages = 4;
D['rev-noel-algebre'].pages = 6;
nouveau('rev-noel-analyse-corrige', { titre: 'Sujet de révision 1 — Analyse : corrigé Le Collé', sousTitre: 'Corrigé complet · non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/revision-noel-analyse-corrige.pdf', source: 'docs/pt/sources/revision-noel-analyse-corrige.tex',
  description: "Corrigé complet du sujet de révision d'analyse, dans la numérotation du sujet : préambule page 1, partie I page 2, partie II page 3, partie III page 4, partie IV page 5. Résultats vérifiés par calcul formel." });
nouveau('rev-noel-algebre-corrige', { titre: 'Sujet de révision 2 — Algèbre et probabilités : corrigé Le Collé', sousTitre: 'Corrigé complet · non officiel', type: 'devoir',
  fichier: 'docs/pt/examens/revision-noel-algebre-corrige.pdf', source: 'docs/pt/sources/revision-noel-algebre-corrige.tex',
  description: "Corrigé complet du sujet de révision d'algèbre et de probabilités, dans la numérotation du sujet : exercice 1 page 1, exercice 2 page 2, exercices 3 et 4 page 4. Calculs vérifiés par calcul formel, résultats de l'exercice 4 vérifiés par dénombrement exact." });
['rev-noel-analyse-corrige', 'rev-noel-algebre-corrige'].forEach(i => { D[i].maj = '2026-12-13'; });
D['rev-noel-analyse-corrige'].pages = 6;
D['rev-noel-algebre-corrige'].pages = 7;
D['rev-noel-analyse'].description = "Sujet d'analyse en un seul document : deux parties rédigées par Le Collé (intégrales généralisées ; critères de convergence et rayons de convergence), puis des extraits reformulés de la Banque PT (2022 C, 2024 C, 2023 B) : série entière de la tangente par le produit de Cauchy, nombres de Bernoulli, équation y''+y=cos x/sin x, étude d'une courbe paramétrée et de deux séries.";
D['rev-noel-algebre'].description = "Sujet d'algèbre et de probabilités en un seul document, composé d'extraits reformulés de la Banque PT (2019 B, 2024 B, 2025 A) et de deux exercices rédigés par Le Collé : inverses et comatrice, équation M²−2M=A, endomorphismes nilpotents, paris entre amis (loi binomiale, lois conditionnelles, dénombrement, covariance), lois géométrique et de Poisson et fonctions génératrices.";
D['rev-noel-analyse-corrige'].description = "Corrigé complet du sujet de révision d'analyse, dans la numérotation du sujet : partie I page 1, partie II page 2, partie III page 3, partie IV page 4, partie V page 5, partie VI page 6. Résultats vérifiés par calcul formel.";
D['rev-noel-algebre-corrige'].description = "Corrigé complet du sujet de révision d'algèbre et de probabilités, dans la numérotation du sujet : exercice 1 page 1, exercice 2 page 2, exercice 3 page 3, exercice 4 page 5, exercice 5 page 7. Calculs vérifiés par calcul formel, résultats de l'exercice 4 vérifiés par dénombrement exact.";
['rev-noel-analyse', 'rev-noel-algebre', 'rev-noel-analyse-corrige', 'rev-noel-algebre-corrige'].forEach(i => { D[i].maj = '2026-12-16'; });
['rev-noel-analyse', 'rev-noel-algebre'].forEach(i => { D[i].sousTitre = "Vacances de Noël 2026 · d'après la Banque PT · énoncé · 4 h 30"; });
delete D['vac-noel-corrige']; // remplacé par les deux corrigés complets

// titres et sous-titres : numéros de chapitre du nouvel ordre
const num = Object.fromEntries(CH.map(c => [c.id, c.num]));
D['livre-red'].titre = 'Réduction';
D['livre-red'].description = "Éléments propres, polynôme caractéristique, diagonalisation et ses applications (puissances, suites, équations matricielles), trigonalisation. S'appuie sur les chapitres Algèbre linéaire et Déterminants. Exercices corrigés à la fin.";
D['presentation-red'].titre = 'Présentation — Réduction';
D['presentation-red'].sousTitre = 'Chapitre 3 · Support de deux séances · 6 exercices intégrés';
D['presentation-red'].description = D['presentation-red'].description.replace('9 exercices', '6 exercices');
D['presentation-red-statique'].titre = 'Présentation — Réduction (sans animations)';
D['fiche-red'].titre = 'Fiche de référence — Réduction';
D['fiche-red'].description = "Éléments propres, polynôme caractéristique, critères de diagonalisation, applications, trigonalisation, pièges ; synthèse « quelle méthode ? ».";
D['livret-pt'].sousTitre = "Tous les cours : rappels de première année (chapitres 0.x), puis chapitres 1 à 12";
D['livret-pt'].description = "Les livrets de tous les chapitres réunis en un seul PDF, avec un sommaire et des signets : rappels de première année (calculs algébriques ; nombres réels et suites ; limites et continuité ; dérivabilité ; primitives et équations différentielles ; relations de comparaison et développements limités ; nombres complexes et trigonométrie ; dénombrement), algèbre linéaire, déterminants, réduction, équations différentielles, courbes paramétrées, propriétés métriques, séries numériques, séries entières, espaces préhilbertiens, isométries d'un espace euclidien, espaces probabilisés, variables aléatoires discrètes. Assemblé automatiquement à partir des livrets individuels (outils/livrets/construire.py).";
D['presentations-pt'].sousTitre = 'Toutes les présentations (rappels de première année, chapitres 1 à 5 et 7 à 12)';
['livret-pt', 'presentations-pt', 'presentations-pt-statique'].forEach(i => { D[i].maj = '2026-12-11'; });
D['volume2'].sousTitre = D['volume2'].sousTitre.replace(/Chapitre \d/, 'Chapitre ' + num.metrique);
const doc2chap = {};
CH.forEach(c => {
  [c.cours.doc, c.fiche && c.fiche.doc, c.presentation && c.presentation.doc, c.presentation && c.presentation.statique.doc, c.bilan && c.bilan.doc]
    .filter(Boolean).forEach(id => { doc2chap[id] = c; });
});
for (const [id, c] of Object.entries(doc2chap)) {
  const d = D[id];
  if (/^Chapitre \d/.test(d.sousTitre)) d.sousTitre = d.sousTitre.replace(/^Chapitre [\d.]+/, 'Chapitre ' + c.num);
}

// ordre d'écriture
const ordre = ['livret-pt', 'presentations-pt', 'presentations-pt-statique'];
const vu = new Set(ordre);
const groupes = [['Documents complets', ordre.slice()]];
CH.forEach(c => {
  const ids = [c.cours.doc, c.presentation && c.presentation.doc, c.presentation && c.presentation.statique.doc, c.fiche && c.fiche.doc, c.bilan && c.bilan.doc].filter(Boolean);
  ids.forEach(i => vu.add(i));
  groupes.push([`Chapitre ${c.num} — ${c.titre}`, ids]);
});
const autres = ['revision', 'dl3', 'eb-al-det-sujet', 'eb-al-det-corrige', 'ent-red-corrige', 'ds3-2025-sujet', 'ds3-2025-corrige', 'ent-ser-sujet', 'ent-ser-corrige', 'dsb-sujet', 'dsb-corrige', 'remed-1128', 'rev-noel-analyse', 'rev-noel-analyse-corrige', 'rev-noel-algebre', 'rev-noel-algebre-corrige', 'archive']; autres.forEach(i => vu.add(i)); groupes.push(['Autres documents', autres]);
const sel = Object.keys(D).filter(k => k.startsWith('selection-'));
sel.forEach(i => vu.add(i)); groupes.push(['Sélections de 5 problèmes (générées par td/integrer_selection.py)', CH.map(c => 'selection-' + c.id).filter(k => D[k])]);
const td = Object.keys(D).filter(k => !vu.has(k));
let out = fs.readFileSync('data/pt/documents.js', 'utf8').split('LC.documents = {')[0] + 'LC.documents = {';
const ecrire = (id) => '\n  ' + JSON.stringify(id) + ': ' + JSON.stringify(D[id], null, 4).replace(/\n}/, '\n  }') + ',';
for (const [titre, ids] of groupes) {
  out += `\n  /* ---- ${titre} ---- */`;
  ids.forEach(id => { if (!D[id]) throw new Error('document inconnu ' + id); out += ecrire(id); });
}
out += '\n  /* ---- TD (générés par td/build_td.py) ---- */';
td.forEach(id => { out += ecrire(id); });
out = out.replace(/,$/, '') + '\n};\n';
fs.writeFileSync('data/pt/documents.js', out);
console.log(Object.keys(D).length, 'documents ; TD :', td.join(' '));
