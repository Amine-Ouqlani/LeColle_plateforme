/* Le Collé PT — sélection de 5 problèmes par chapitre (généré par outils/td/integrer_selection.py) */
window.LC = window.LC || {};
LC.selection = {
 "va": {
  "doc": "selection-va",
  "problemes": [
   {
    "id": "vat-3",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Des pièces défectueuses",
    "difficulte": 1,
    "duree": 15,
    "origine": "TD de la classe, exercice 3 · TD complet, exercice 2",
    "notions": [
     "loi finie",
     "dénombrement",
     "espérance",
     "variance"
    ],
    "objectifs": "Déterminer une loi par dénombrement, puis calculer espérance et variance avec Koenig-Huygens.",
    "prerequis": [
     "Coefficients binomiaux",
     "Formule de Koenig-Huygens"
    ],
    "indications": [
     "$N(\\Omega)=\\{0,1,2\\}$ ; $P(N=k)=\\frac{\\binom3k\\binom7{2-k}}{\\binom{10}2}$.",
     "$V(N)=E(N^2)-E(N)^2$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "vat-6",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Maximum et minimum de deux dés",
    "difficulte": 2,
    "duree": 30,
    "origine": "TD de la classe, exercice 6 · TD complet, exercice 8",
    "notions": [
     "loi d'un maximum",
     "loi d'un minimum",
     "espérance",
     "variance"
    ],
    "objectifs": "Obtenir la loi d'un maximum par $P(X\\leq k)$ et celle d'un minimum par $P(Y>k)$ : la méthode à connaître.",
    "prerequis": [
     "Indépendance",
     "Espérance, variance"
    ],
    "indications": [
     "$[X\\leq k]=[X_1\\leq k]\\cap[X_2\\leq k]$.",
     "$P(X=k)=P(X\\leq k)-P(X\\leq k-1)$.",
     "Pour $Y$ : $[Y>x]=[X_1>x]\\cap[X_2>x]$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "vat-15",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Loi géométrique",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 15 · TD complet, exercice 9",
    "notions": [
     "loi géométrique",
     "rang du deuxième succès",
     "série dérivée"
    ],
    "objectifs": "Reconnaître une loi géométrique, puis étudier le rang du deuxième succès.",
    "prerequis": [
     "Loi géométrique",
     "Dérivées de la série géométrique"
    ],
    "indications": [
     "1. Rang du premier succès, $p=\\frac a{a+b}$.",
     "2. Une blanche parmi les $k-1$ premiers tirages, puis une blanche : $(k-1)p^2q^{k-2}$.",
     "2. $\\sum_{k\\geq2}k(k-1)q^{k-2}=\\frac2{(1-q)^3}$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "vat-27",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Un couple",
    "difficulte": 2,
    "duree": 30,
    "origine": "TD de la classe, exercice 27 · TD complet, exercice 17",
    "notions": [
     "loi conjointe",
     "lois marginales",
     "indépendance",
     "loi conditionnelle"
    ],
    "objectifs": "Étudier complètement un couple de variables : tableau, marginales, indépendance, lois conditionnelles, fonctions du couple.",
    "prerequis": [
     "Probabilités totales",
     "Loi conditionnelle"
    ],
    "indications": [
     "2. Sommer les lignes et les colonnes du tableau.",
     "3. Une seule case suffit pour nier l'indépendance.",
     "6. Regrouper les cases qui donnent le même couple $(U,V)$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "vat-24",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Des clients qui achètent",
    "difficulte": 3,
    "duree": 25,
    "origine": "TD de la classe, exercice 24 · TD complet, exercice 18",
    "notions": [
     "probabilités totales",
     "loi de Poisson",
     "loi binomiale"
    ],
    "objectifs": "Obtenir une loi en conditionnant par une autre variable : un résultat qui revient dans les sujets de concours.",
    "prerequis": [
     "Probabilités totales",
     "Lois binomiale et de Poisson",
     "Série exponentielle"
    ],
    "indications": [
     "Sachant $N=n$ clients, le nombre d'achats suit $\\mathscr B(n,p)$.",
     "Faire sortir $\\frac{(\\lambda p)^k}{k!}$ et reconnaître $\\sum\\frac{(\\lambda q)^m}{m!}=e^{\\lambda q}$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "probas": {
  "doc": "selection-probas",
  "problemes": [
   {
    "id": "pbt-4",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Quatre urnes",
    "difficulte": 1,
    "duree": 15,
    "origine": "TD de la classe, exercice 4 · TD complet, exercice 3",
    "notions": [
     "probabilités totales",
     "formule de Bayes",
     "système complet"
    ],
    "objectifs": "Appliquer la formule des probabilités totales sur un système complet, puis remonter à la cause avec la formule de Bayes.",
    "prerequis": [
     "Probabilités conditionnelles",
     "Formule des probabilités totales",
     "Formule de Bayes"
    ],
    "indications": [
     "1. Système complet : les quatre urnes, chacune de probabilité $\\frac14$.",
     "2. $P_B(U_3)=\\frac{P(U_3)P_{U_3}(B)}{P(B)}$, avec $P(B)$ trouvé en 1."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pbt-1",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Mains de cartes",
    "difficulte": 2,
    "duree": 30,
    "origine": "TD de la classe, exercice 1 · TD complet, exercice 9",
    "notions": [
     "combinaisons",
     "dénombrement",
     "probabilité uniforme"
    ],
    "objectifs": "Dénombrer des mains de cartes en construisant chaque main étape par étape, sans compter deux fois.",
    "prerequis": [
     "Coefficients binomiaux",
     "Probabilité uniforme"
    ],
    "indications": [
     "$\\binom{32}5$ mains équiprobables ; pour « exactement deux rois », choisir les autres cartes parmi les non-rois.",
     "4. Choisir d'abord les deux valeurs des paires : $\\binom82$.",
     "5. Les deux cartes restantes ont deux valeurs différentes, différentes de celle du brelan."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pbt-2",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Deux pièces",
    "difficulte": 2,
    "duree": 20,
    "origine": "TD de la classe, exercice 2 · TD complet, exercice 11",
    "notions": [
     "probabilités totales",
     "suite arithmético-géométrique"
    ],
    "objectifs": "Obtenir une relation de récurrence sur une suite de probabilités par les probabilités totales, puis la résoudre.",
    "prerequis": [
     "Formule des probabilités totales",
     "Suites arithmético-géométriques"
    ],
    "indications": [
     "1. On joue avec $A$ au lancer $n+1$ : on jouait avec $A$ et face, ou avec $B$ et pile.",
     "1. Point fixe $\\ell=\\frac\\ell6+\\frac13$.",
     "2. Probabilités totales sur la pièce utilisée au lancer $n$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pbt-8",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Deux urnes et trois tirages",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 13",
    "notions": [
     "probabilités totales",
     "formule de Bayes",
     "indépendance conditionnelle"
    ],
    "objectifs": "Conditionner par la première étape, et voir que deux tirages peuvent être indépendants sachant l'urne sans l'être tout court.",
    "prerequis": [
     "Formule des probabilités totales",
     "Formule de Bayes"
    ],
    "indications": [
     "1. Conditionner par la couleur du tirage 1 : $P(R_1)=\\frac23$.",
     "1.(c) Sachant l'urne, les tirages 2 et 3 sont indépendants.",
     "3. Bayes avec l'événement $N_2\\cap N_3$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "pbt-24",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Un jeu alterné",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 24 · TD complet, exercice 17",
    "notions": [
     "$\\sigma$-additivité",
     "série géométrique",
     "arrêt presque sûr"
    ],
    "objectifs": "Calculer les chances de chaque joueur dans un jeu qui peut durer indéfiniment, en découpant selon le premier succès.",
    "prerequis": [
     "$\\sigma$-additivité",
     "Somme d'une série géométrique",
     "Indépendance"
    ],
    "indications": [
     "1. $A$ gagne à son $n$-ième lancer : $2n-2$ échecs puis un succès.",
     "2. Sommer : $\\sum q^{2n-2}p=\\frac p{1-q^2}$, puis simplifier $1-q^2=p(2-p)$.",
     "4. Comparer $\\frac1{2-p}$ à $\\frac12$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "isometries": {
  "doc": "selection-isometries",
  "problemes": [
   {
    "id": "ist-2",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Symétries orthogonales de $\\R^3$",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 2 · TD complet, exercice 3",
    "notions": [
     "symétrie orthogonale",
     "réflexion",
     "projection",
     "base orthonormée adaptée"
    ],
    "objectifs": "Écrire la matrice d'une symétrie orthogonale de trois manières : par la projection, par la formule, par une base adaptée.",
    "prerequis": [
     "Projection sur un hyperplan",
     "Produit vectoriel",
     "Changement de base orthonormée"
    ],
    "indications": [
     "1a) $F$ est une droite : la diriger par un produit vectoriel.",
     "2b) $s=2p-\\Id$.",
     "2c) Dans une base adaptée, la matrice est $\\operatorname{diag}(-1,1,1)$ ; revenir avec $PD {}^tP$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "ist-6",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Nature de six matrices",
    "difficulte": 3,
    "duree": 40,
    "origine": "TD de la classe, exercice 6 · TD complet, exercice 8",
    "notions": [
     "classification",
     "axe et angle",
     "réflexion",
     "retournement"
    ],
    "objectifs": "S'entraîner à la méthode d'étude d'une isométrie sur six cas qui couvrent tout le tableau de synthèse.",
    "prerequis": [
     "Matrices orthogonales",
     "Méthode d'étude d'une rotation"
    ],
    "indications": [
     "Commencer par $\\det$ et la symétrie de la matrice.",
     "Matrice symétrique : la trace donne la nature ($1$ réflexion, $-1$ retournement).",
     "Rotation : $\\cos\\theta$ par la trace, signe de $\\sin\\theta$ par $[u,v,f(v)]$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "ist-7",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Écrire deux rotations",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 7 · TD complet, exercice 12",
    "notions": [
     "formule de la rotation",
     "produit vectoriel"
    ],
    "objectifs": "Écrire la matrice d'une rotation d'axe et d'angle donnés, et la contrôler.",
    "prerequis": [
     "Produit vectoriel",
     "Rotations de l'espace"
    ],
    "indications": [
     "Normaliser le vecteur directeur de l'axe.",
     "$K$ est la matrice de $x\\mapsto\\omega\\wedge x$ ; contrôler avec la trace."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "ist-11",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "La formule de la rotation",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 11 · TD complet, exercice 17",
    "notions": [
     "rotation",
     "base orthonormée directe",
     "produit vectoriel"
    ],
    "objectifs": "Démontrer la formule qui donne l'image d'un vecteur par une rotation, outil commun en mécanique.",
    "prerequis": [
     "Rotations de l'espace",
     "Produit vectoriel"
    ],
    "indications": [
     "1) $y=x-(x|\\omega)\\omega\\in\\omega^\\perp$.",
     "1) $\\omega\\wedge y=\\omega\\wedge x$ car $\\omega\\wedge\\omega=0$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "ist-10",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Rotations et produit vectoriel",
    "difficulte": 4,
    "duree": 40,
    "origine": "TD de la classe, exercice 10 · TD complet, exercice 19",
    "notions": [
     "produit mixte",
     "produit vectoriel",
     "caractérisation des rotations"
    ],
    "objectifs": "Caractériser les rotations par la conservation du produit vectoriel, dans l'esprit des épreuves écrites.",
    "prerequis": [
     "Produit mixte",
     "Isométries positives"
    ],
    "indications": [
     "Sens direct : calculer $(f(u)\\wedge f(v) | f(w))$.",
     "Réciproque : images $a_i$ d'une base orthonormée directe ; montrer qu'elles sont orthogonales, puis de norme $1$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "prehilbert": {
  "doc": "selection-prehilbert",
  "problemes": [
   {
    "id": "pht-4",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Un sous-espace de $\\R^4$",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 4 · TD complet, exercice 9",
    "notions": [
     "Gram-Schmidt",
     "matrice de projection",
     "orthogonal",
     "distance"
    ],
    "objectifs": "Enchaîner les trois calculs de base du chapitre sur un même sous-espace : base orthonormée, matrice de la projection, distance.",
    "prerequis": [
     "Résolution d'un système",
     "Gram-Schmidt",
     "Projection sur un sous-espace"
    ],
    "indications": [
     "1) Exprimer $x$ et $y$ en fonction de $z$ et $t$ ; deux vecteurs suffisent.",
     "2) La matrice est $\\varepsilon_1{}^t\\varepsilon_1+\\varepsilon_2{}^t\\varepsilon_2$.",
     "3) $d(u,F)=\\|p_{F^\\perp}(u)\\|$ et $F^\\perp$ est engendré par les coefficients des équations."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pht-8",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Approcher $e^{-t}$ par une fonction affine",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 12",
    "notions": [
     "minimisation",
     "projection orthogonale",
     "intégration par parties"
    ],
    "objectifs": "Reconnaître une distance au carré dans un problème de minimisation et la calculer par projection.",
    "prerequis": [
     "Produit scalaire intégral",
     "Caractérisation du projeté orthogonal"
    ],
    "indications": [
     "3) Écrire $(\\varphi-at-b | 1)=0$ et $(\\varphi-at-b | t)=0$.",
     "4) $I=(\\varphi-p | \\varphi)$ évite de développer un carré."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pht-10",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Matrices symétriques et antisymétriques",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 10 · TD complet, exercice 14",
    "notions": [
     "produit scalaire $\\operatorname{tr}({}^tAB)$",
     "supplémentaire orthogonal",
     "projection"
    ],
    "objectifs": "Utiliser une somme directe orthogonale pour obtenir sans calcul une projection et une distance.",
    "prerequis": [
     "Trace et transposée",
     "Sommes directes"
    ],
    "indications": [
     "2) $\\operatorname{tr}(M)=\\operatorname{tr}({}^tM)$ pour l'orthogonalité.",
     "3) Une décomposition $A=S+N$ avec $S\\in\\mathcal S_n$, $N\\in\\mathcal S_n^\\perp$ donne directement les projections."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "pht-14",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Résolution approchée d'un système",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 14 · TD complet, exercice 17",
    "notions": [
     "projection sur une image",
     "équations normales",
     "moindres carrés"
    ],
    "objectifs": "Comprendre la « solution au sens des moindres carrés » d'un système sans solution, et la calculer.",
    "prerequis": [
     "Distance à un sous-espace",
     "Produit matriciel ${}^tXY$"
    ],
    "indications": [
     "2a) L'ensemble des $f(x)$ est le sous-espace $\\operatorname{Im}f$.",
     "2c) ${}^tX {}^tAAX=\\|AX\\|^2$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "pht-12",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Polynômes de Legendre",
    "difficulte": 4,
    "duree": 45,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 19",
    "notions": [
     "base orthogonale",
     "intégrations par parties répétées",
     "formule de Leibniz",
     "distance"
    ],
    "objectifs": "Construire une base orthogonale classique et s'en servir pour un calcul de distance, dans l'esprit des épreuves écrites.",
    "prerequis": [
     "Racines multiples",
     "Intégration par parties",
     "Formule de Leibniz"
    ],
    "indications": [
     "1b) $\\pm1$ sont racines d'ordre $k$ de $U_k$ : les crochets des IPP sont nuls.",
     "3) $J_k=\\int_{-1}^1(1-t^2)^kdt$ vérifie $J_k=\\frac{2k}{2k+1}J_{k-1}$.",
     "4) Le polynôme unitaire orthogonal à $\\R_{n-1}[X]$ est $\\frac{n!}{(2n)!}P_n$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "primitives": {
  "doc": "selection-primitives",
  "problemes": [
   {
    "id": "pet-3",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Primitives en vrac",
    "difficulte": 2,
    "duree": 30,
    "origine": "TD de la classe, exercice 3 · TD complet, exercice 8",
    "notions": [
     "fractions rationnelles",
     "discriminant",
     "identification",
     "passage en complexe"
    ],
    "objectifs": "Passer en revue les techniques de primitivation sur neuf fonctions : trinômes, éléments simples, polynôme fois exponentielle, $e^{at}\\cos bt$.",
    "prerequis": [
     "Primitives usuelles",
     "Discriminant",
     "Forme exponentielle"
    ],
    "indications": [
     "1) à 6) : discriminant du dénominateur ; forme canonique si $\\Delta<0$.",
     "7) Chercher $(at^2+bt+c)e^{2t}$ ; 8) chercher $e^{-3t}(A\\cos2t+B\\sin2t)$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pet-8",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Une intégrale trigonométrique",
    "difficulte": 3,
    "duree": 25,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 17",
    "notions": [
     "changement de variable $u=\\tan\\frac t2$",
     "trinôme",
     "$\\arctan$"
    ],
    "objectifs": "Ramener une intégrale en $\\sin t$ à une fraction rationnelle par le changement de variable $u=\\tan\\frac t2$.",
    "prerequis": [
     "Changement de variable",
     "Formules de trigonométrie"
    ],
    "indications": [
     "1) $\\cos^2\\frac t2=\\frac1{1+u^2}$.",
     "3) $u^2+u+1=(u+\\frac12)^2+\\frac34$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "pet-10",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Quatre équations d'ordre 1",
    "difficulte": 2,
    "duree": 35,
    "origine": "TD de la classe, exercice 10 · TD complet, exercice 13",
    "notions": [
     "variation de la constante",
     "normalisation",
     "condition initiale"
    ],
    "objectifs": "Résoudre des équations d'ordre 1 de difficulté croissante, jusqu'à une variation de la constante avec intégration par parties.",
    "prerequis": [
     "Primitives",
     "Intégration par parties"
    ],
    "indications": [
     "Normaliser, trouver une primitive $A$ de $a$, puis $C'=be^{A}$.",
     "4) $\\frac t{t+1}=1-\\frac1{t+1}$ ; une primitive de $(2t^2-t+2)e^{-t}$ est $-(2t^2+3t+5)e^{-t}$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "pet-12",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Problèmes de Cauchy d'ordre 2",
    "difficulte": 2,
    "duree": 35,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 15",
    "notions": [
     "équation caractéristique",
     "résonance",
     "passage en complexe"
    ],
    "objectifs": "Les quatre situations du second membre exponentiel : non résonant, racine double, résonance, exponentielle complexe.",
    "prerequis": [
     "Équation caractéristique",
     "Nombres complexes"
    ],
    "indications": [
     "Calculer $P(\\lambda)$ ; si $\\lambda$ est racine, multiplier par $t$.",
     "Fixer les constantes après avoir ajouté $y_p$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "pet-14",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Une équation d'Euler",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 14 · TD complet, exercice 20",
    "notions": [
     "changement de variable $t=e^u$",
     "équation à coefficients constants"
    ],
    "objectifs": "Transformer une équation à coefficients non constants en équation à coefficients constants, une technique qui revient au chapitre 4 de PT.",
    "prerequis": [
     "Dérivée d'une composée",
     "Équations d'ordre 2 à coefficients constants"
    ],
    "indications": [
     "3) $y(t)=z(\\ln t)$, puis dériver deux fois.",
     "5) Solution particulière $3e^u-1$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "derivabilite": {
  "doc": "selection-derivabilite",
  "problemes": [
   {
    "id": "dvt-11",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Une suite de sommes",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 11 · TD complet, exercice 16",
    "notions": [
     "accroissements finis",
     "télescopage",
     "encadrement"
    ],
    "objectifs": "Encadrer $\\ln(x+1)-\\ln x$ par le TAF, puis en déduire la limite de $\\sum_{k=n+1}^{2n}\\frac1k$ : un lien direct avec les séries.",
    "prerequis": [
     "Égalité des accroissements finis",
     "Sommes télescopiques"
    ],
    "indications": [
     "1) TAF pour $\\ln$ sur $[x,x+1]$.",
     "3) Sommer et télescoper ; $\\ln\\frac{2n+1}{n+1}\\to\\ln2$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dvt-12",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Rolle à l'infini",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 18",
    "notions": [
     "théorème de Rolle",
     "changement de variable",
     "prolongement par continuité"
    ],
    "objectifs": "Ramener $[a,+\\infty[$ à un segment pour appliquer Rolle.",
    "prerequis": [
     "Théorème de Rolle",
     "Prolongement par continuité"
    ],
    "indications": [
     "2) $\\frac1x+a-1\\geq a$ pour $x\\in ]0,1]$.",
     "3) Comparer $g(0)$ et $g(1)$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dvt-16",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Suite récurrente et vitesse de convergence",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 16 · TD complet, exercice 27",
    "notions": [
     "intervalle stable",
     "point fixe",
     "IAF",
     "vitesse de convergence"
    ],
    "objectifs": "Dérouler la méthode complète pour $u_{n+1}=f(u_n)$, jusqu'au rang garantissant une précision donnée.",
    "prerequis": [
     "Inégalité des accroissements finis",
     "TVI"
    ],
    "indications": [
     "3) Étudier $xe^{-x^2/2}$ sur $[0,1]$.",
     "5) $e^{-N/2}\\leq10^{-4}$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dvt-8",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Théorème de Darboux",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 26",
    "notions": [
     "bornes atteintes",
     "extremum intérieur",
     "taux d'accroissement"
    ],
    "objectifs": "Montrer qu'une dérivée, même non continue, vérifie la propriété des valeurs intermédiaires.",
    "prerequis": [
     "Théorème des bornes atteintes",
     "Condition nécessaire d'extremum"
    ],
    "indications": [
     "2) Le signe de $\\varphi'(a)$ donne le signe du taux près de $a$.",
     "3) Un minimum intérieur annule la dérivée."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "dvt-24",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Une fonction $\\mathcal C^\\infty$ plate en $0$",
    "difficulte": 3,
    "duree": 40,
    "origine": "TD de la classe, exercice 24 · TD complet, exercice 29",
    "notions": [
     "classe $\\mathcal C^\\infty$",
     "récurrence",
     "croissances comparées"
    ],
    "objectifs": "Construire une fonction non nulle dont toutes les dérivées en $0$ sont nulles : elle n'est pas développable en série entière.",
    "prerequis": [
     "Taux d'accroissement",
     "Croissances comparées"
    ],
    "indications": [
     "2) Dériver $P_nx^{-q_n}e^{-1/x}$ : $q_{n+1}=q_n+2$.",
     "3) $u^me^{-u}\\to0$ avec $u=\\frac1x$ ; récurrence sur $n$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "limites": {
  "doc": "selection-limites",
  "problemes": [
   {
    "id": "lit-4",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Une limite de référence",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 4 · TD complet, exercice 12",
    "notions": [
     "étude de fonction",
     "encadrement",
     "forme exponentielle"
    ],
    "objectifs": "Démontrer $\\frac{\\ln(1+x)}x\\to1$ par un encadrement, puis s'en servir pour deux limites en forme $1^\\infty$ et $0\\times\\infty$.",
    "prerequis": [
     "Dérivation",
     "Théorème d'encadrement",
     "Forme exponentielle $u^v=e^{v\\ln u}$"
    ],
    "indications": [
     "1) Étudier $x-\\ln(1+x)$ et $\\ln(1+x)-\\frac x{1+x}$ : minimum en $0$.",
     "2) Diviser par $x$ en distinguant $x>0$ et $x<0$.",
     "3) Écrire chaque puissance sous forme exponentielle."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "lit-19",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Point fixe II",
    "difficulte": 2,
    "duree": 20,
    "origine": "TD de la classe, exercice 19 · TD complet, exercice 23",
    "notions": [
     "TVI",
     "fonction auxiliaire"
    ],
    "objectifs": "Construire la bonne fonction auxiliaire pour appliquer le TVI : le réflexe des questions d'existence.",
    "prerequis": [
     "Théorème des valeurs intermédiaires"
    ],
    "indications": [
     "Poser $e=f(d)$ et $g(x)=f(x)-x$.",
     "Comparer $g(d)$ et $g(e)$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "lit-21",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Minimum d'une fonction continue",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 21 · TD complet, exercice 25",
    "notions": [
     "bornes atteintes",
     "limites infinies"
    ],
    "objectifs": "Se ramener à un segment pour appliquer le théorème des bornes atteintes, sur une fonction définie sur $\\R$.",
    "prerequis": [
     "Théorème des bornes atteintes",
     "Définition d'une limite infinie"
    ],
    "indications": [
     "Trouver $B$ tel que $f(x)>f(0)$ pour $|x|>B$.",
     "Le minimum sur $[-B,B]$ est inférieur à $f(0)$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "lit-11",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Équation fonctionnelle et continuité",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 11 · TD complet, exercice 28",
    "notions": [
     "continuité",
     "suites",
     "parité",
     "récurrence"
    ],
    "objectifs": "Utiliser la continuité en un point avec des suites bien choisies pour montrer qu'une fonction est constante.",
    "prerequis": [
     "Caractérisation séquentielle de la continuité",
     "Limites de $x^{2^n}$ et $x^{1/2^n}$"
    ],
    "indications": [
     "2) Récurrence sur $n$ ; pour $x^{1/2^n}$, poser $y=x^{1/2^n}$.",
     "3) $x^{2^n}\\to0$ et $x^{1/2^n}\\to1$ pour $x\\in ]0,1[$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "lit-23",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Théorème des cordes universelles",
    "difficulte": 3,
    "duree": 40,
    "origine": "TD de la classe, exercice 23 · TD complet, exercice 29",
    "notions": [
     "TVI",
     "télescopage",
     "raisonnement par l'absurde"
    ],
    "objectifs": "Un classique des oraux : trouver une corde horizontale de longueur $\\frac1n$ sur le graphe d'une fonction continue.",
    "prerequis": [
     "TVI",
     "Somme télescopique"
    ],
    "indications": [
     "1) Télescopage.",
     "2) Une somme nulle a un terme $\\geq0$ et un terme $\\leq0$ ; TVI entre les deux points."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "calculs": {
  "doc": "selection-calculs",
  "problemes": [
   {
    "id": "cat-8",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Une somme double guidée",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 19",
    "notions": [
     "somme triangulaire",
     "permutation des sommes",
     "somme géométrique",
     "changement d'indice"
    ],
    "objectifs": "Calculer $\\sum k2^{k-1}$ en sommant un même tableau dans les deux ordres : la technique des sommes doubles sur un exemple complet.",
    "prerequis": [
     "Somme géométrique",
     "Sommes triangulaires",
     "Changement d'indice"
    ],
    "indications": [
     "1. $\\sum_{j=k}^n2^j=2^{n+1}-2^k$.",
     "2. À $j$ fixé, $k$ va de $0$ à $j$.",
     "3. Poser $k=j+1$ dans 2.",
     "4. Appliquer 3. au rang $i+1$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cat-7",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Sommes trigonométriques",
    "difficulte": 3,
    "duree": 25,
    "origine": "TD de la classe, exercice 7 · TD complet, exercice 18",
    "notions": [
     "forme exponentielle",
     "somme géométrique",
     "angle moitié"
    ],
    "objectifs": "Calculer $\\sum\\cos(a+bk)$ et $\\sum\\sin(a+bk)$ : un calcul qui revient en séries de Fourier et en électricité.",
    "prerequis": [
     "Somme géométrique complexe",
     "Formules d'Euler"
    ],
    "indications": [
     "Calculer $C_n+iS_n=e^{ia}\\sum(e^{ib})^k$ ; traiter à part $b\\in2\\pi\\Z$.",
     "Angle moitié : $e^{i\\theta}-1=2i\\sin\\frac\\theta2 e^{i\\theta/2}$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cat-16",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Formule du pionnier",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 16 · TD complet, exercice 22",
    "notions": [
     "formule de Pascal",
     "récurrence",
     "sommes d'entiers"
    ],
    "objectifs": "Démontrer une identité binomiale par récurrence, puis en tirer $\\sum k^2$ et $\\sum k^3$ sans les connaître.",
    "prerequis": [
     "Formule de Pascal",
     "Raisonnement par récurrence"
    ],
    "indications": [
     "1. $p$ fixé, récurrence sur $n\\geq p$ ; Pascal à l'hérédité.",
     "2. $k^2=2\\binom k2+\\binom k1$ et $k^3=6\\binom k3+6\\binom k2+\\binom k1$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cat-19",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Systèmes à paramètre",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 19 · TD complet, exercice 24",
    "notions": [
     "pivot de Gauss",
     "discussion",
     "déterminant $2\\times2$"
    ],
    "objectifs": "Discuter un système selon un paramètre sans diviser par zéro : le réflexe des questions de réduction.",
    "prerequis": [
     "Pivot de Gauss",
     "Systèmes de Cramer"
    ],
    "indications": [
     "1. $\\delta=m^2-1$ ; traiter $m=\\pm1$ à part.",
     "2. $L_2-L_1$, $L_3-2L_1$ ; les valeurs critiques sont $m=1$ et $m=2$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "cat-14",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Une équation fonctionnelle",
    "difficulte": 4,
    "duree": 45,
    "origine": "TD de la classe, exercice 14 · TD complet, exercice 25",
    "notions": [
     "produit de cosinus",
     "récurrence",
     "continuité",
     "équivalent de $\\sin$"
    ],
    "objectifs": "Trouver toutes les solutions d'une équation fonctionnelle par un produit télescopique, comme dans le sujet Maths C 2020.",
    "prerequis": [
     "$\\sin2a=2\\sin a\\cos a$",
     "Récurrence",
     "$\\sin u\\sim u$ en $0$"
    ],
    "indications": [
     "1. Récurrence avec $\\sin2a=2\\sin a\\cos a$.",
     "3. Multiplier 2. par $\\sin\\frac{\\pi x}{2^n}$ et utiliser 1.",
     "5. Pour $x\\neq0$, $2^n\\sin\\frac{\\pi x}{2^n}\\to\\pi x$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "suites": {
  "doc": "selection-suites",
  "problemes": [
   {
    "id": "sut-13",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Suite récurrente avec logarithme",
    "difficulte": 2,
    "duree": 25,
    "origine": "TD de la classe, exercice 13 · TD complet, exercice 16",
    "notions": [
     "intervalle stable",
     "signe de $f(x)-x$",
     "point fixe",
     "limite monotone"
    ],
    "objectifs": "Dérouler, guidé, le plan d'étude d'une suite $u_{n+1}=f(u_n)$ : stabilité, monotonie, convergence, limite.",
    "prerequis": [
     "Théorème de la limite monotone",
     "Étude de fonction",
     "La limite est un point fixe si $f$ est continue"
    ],
    "indications": [
     "1. $f$ est croissante et $f(1)=1$.",
     "2. Étudier $g(x)=1+\\ln x-x$ : dérivée, valeur en $1$.",
     "3. Décroissante et minorée par $1$.",
     "4. Passer à la limite dans $u_{n+1}=1+\\ln u_n$ ($f$ continue)."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sut-14",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Suite récurrente avec racine",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 14 · TD complet, exercice 18",
    "notions": [
     "points fixes",
     "intervalles stables",
     "discussion selon $u_0$",
     "limite monotone"
    ],
    "objectifs": "Mener seul l'étude d'une suite récurrente, en distinguant deux cas selon la position de $u_0$ par rapport au point fixe.",
    "prerequis": [
     "Plan d'étude d'une suite $u_{n+1}=f(u_n)$",
     "Signe d'un trinôme"
    ],
    "indications": [
     "Résoudre $\\sqrt{1+x}=x$ pour $x\\geq0$ : on trouve le nombre d'or $\\alpha$.",
     "$f(x)\\geq x\\iff x^2-x-1\\leq0$ pour $x\\geq0$.",
     "Vérifier que $[0,\\alpha]$ et $[\\alpha,+\\infty[$ sont stables, puis traiter chaque cas."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sut-17",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Une suite définie implicitement",
    "difficulte": 3,
    "duree": 35,
    "origine": "TD de la classe, exercice 17 · TD complet, exercice 26",
    "notions": [
     "valeurs intermédiaires",
     "stricte monotonie",
     "signe de $P_{n+1}(u_n)$",
     "somme géométrique"
    ],
    "objectifs": "Étudier une suite définie par une équation : existence, monotonie, convergence et valeur de la limite.",
    "prerequis": [
     "Théorème des valeurs intermédiaires",
     "Somme géométrique",
     "Limite monotone"
    ],
    "indications": [
     "1. $P_n(0)=-1$ et $P_n(1)=n-1$ ; $P_n$ est strictement croissante.",
     "2. $P_{n+1}(x)=x^{n+1}+P_n(x)$.",
     "4. Écrire $P_n(u_n)=0$ avec la somme géométrique : $2u_n-1=u_n^{n+1}$, puis majorer $u_n$ par $u_2<1$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sut-12",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Irrationalité de $e$",
    "difficulte": 4,
    "duree": 40,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 29",
    "notions": [
     "suites adjacentes",
     "stricte monotonie",
     "raisonnement par l'absurde"
    ],
    "objectifs": "Utiliser deux suites adjacentes pour obtenir un encadrement strict, puis en tirer l'irrationalité de $e$, comme dans le sujet Maths C 2014.",
    "prerequis": [
     "Théorème des suites adjacentes",
     "Calcul sur les factorielles"
    ],
    "indications": [
     "1. Réduire $v_{n+1}-v_n$ au dénominateur $n(n+1)(n+1)!$.",
     "3. Stricte monotonie : $u_n<u_{n+1}\\leq e\\leq v_{n+1}<v_n$.",
     "4. $q! u_q$ est un entier ; un entier ne peut pas être strictement entre $N$ et $N+\\frac1q$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sut-16",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Méthode de Héron",
    "difficulte": 4,
    "duree": 45,
    "origine": "TD de la classe, exercice 16 · TD complet, exercice 30",
    "notions": [
     "suite récurrente",
     "point fixe",
     "vitesse de convergence",
     "approximation numérique"
    ],
    "objectifs": "Étudier un algorithme d'approximation de $\\sqrt a$, majorer l'erreur et l'appliquer numériquement : le type de question des épreuves écrites.",
    "prerequis": [
     "Plan d'étude d'une suite récurrente",
     "Suites géométriques",
     "Calcul numérique simple"
    ],
    "indications": [
     "1. $f(x)-\\sqrt a=\\frac{(x-\\sqrt a)^2}{2x}$ : $u_n\\geq\\sqrt a$ dès le rang $1$.",
     "2. Calculer de même $u_{n+1}+\\sqrt a$, puis diviser : $v_{n+1}=v_n^2$.",
     "3. $v_0=3-2\\sqrt2<0{,}18$ ; tester $n=3$ et $n=4$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "dl": {
  "doc": "selection-dl",
  "problemes": [
   {
    "id": "dlt-17",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Huit limites en $0$",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 17 · TD complet, exercice 15",
    "notions": [
     "équivalents usuels",
     "DL jusqu'au premier terme non nul",
     "substitution",
     "compensation"
    ],
    "objectifs": "Choisir entre équivalent et DL selon la forme de l'expression, et développer juste à l'ordre utile.",
    "prerequis": [
     "DL usuels en $0$",
     "Équivalents usuels",
     "Ce qui est permis avec les équivalents"
    ],
    "indications": [
     "1., 4., 6. Les termes se compensent : DL à l'ordre $2$ ou $3$.",
     "2. Développer $\\cos2x$ et $e^{-2x^2}$ à l'ordre $4$.",
     "3., 7. Substitution : $x-\\sin x\\to0$, $\\cos x-1\\to0$.",
     "5. Réduire au même dénominateur."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dlt-12",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Limites de suites par équivalents",
    "difficulte": 3,
    "duree": 25,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 22",
    "notions": [
     "facteur dominant",
     "forme exponentielle",
     "$1^\\infty$",
     "termes bornés"
    ],
    "objectifs": "Calculer des limites de suites en remplaçant chaque facteur par un équivalent simple, et traiter $u_n^{ n}$ par la forme exponentielle.",
    "prerequis": [
     "Équivalents usuels",
     "Croissances comparées",
     "Forme exponentielle"
    ],
    "indications": [
     "2. Écrire la fraction sous la forme $1+\\varepsilon_n$ avec $\\varepsilon_n\\sim\\frac{12}n$.",
     "3., 4. Les termes bornés et $\\ln n$ sont négligeables devant les puissances de $n$.",
     "5. Factoriser par $-\\ln n$ en haut et en bas."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dlt-19",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Asymptote oblique et position",
    "difficulte": 3,
    "duree": 20,
    "origine": "TD de la classe, exercice 19 · TD complet, exercice 18",
    "notions": [
     "DL en $+\\infty$",
     "changement de variable $u=\\frac1x$",
     "asymptote",
     "position"
    ],
    "objectifs": "Obtenir un développement asymptotique de la forme $ax+b+\\frac cx$ et en déduire asymptote et position.",
    "prerequis": [
     "DL de $\\sqrt{1+u}$",
     "Méthode de l'asymptote oblique"
    ],
    "indications": [
     "1. Factoriser par $x^2$ sous la racine.",
     "2. $u=\\frac1x+\\frac1{x^2}$ ; garder $u^2$ à l'ordre $\\frac1{x^2}$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "dlt-21",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Deux limites de suites par DL",
    "difficulte": 4,
    "duree": 35,
    "origine": "TD de la classe, exercice 21 · TD complet, exercice 28",
    "notions": [
     "DL à l'ordre 2",
     "formules d'addition",
     "forme exponentielle",
     "DL au premier ordre"
    ],
    "objectifs": "Développer des expressions trigonométriques en $h=\\frac1n$ pour lever une compensation, puis une forme $1^\\infty$.",
    "prerequis": [
     "DL usuels",
     "Formules d'addition",
     "Forme exponentielle"
    ],
    "indications": [
     "1. $\\sqrt2\\sin\\left(\\frac\\pi4+h\\right)=\\cos h+\\sin h$.",
     "2. Écrire $\\frac{n\\pi}{3n+1}=\\frac\\pi3-\\varepsilon_n$, puis $\\cos\\left(\\frac\\pi3-\\varepsilon\\right)=\\frac12+\\frac{\\sqrt3}2\\varepsilon+o(\\varepsilon)$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "dlt-13",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Développement asymptotique d'une suite implicite",
    "difficulte": 4,
    "duree": 50,
    "origine": "TD de la classe, exercice 13 · TD complet, exercice 26",
    "notions": [
     "théorème de la bijection",
     "monotonie",
     "somme géométrique",
     "développement asymptotique"
    ],
    "objectifs": "Étudier une suite définie par une équation, trouver sa limite, puis le terme suivant de son développement : un classique des écrits.",
    "prerequis": [
     "Théorème de la bijection",
     "Somme géométrique",
     "Petits $o$ et croissances comparées"
    ],
    "indications": [
     "1.(c) $f_{n+1}(x_{n+1})=2$ et $f_n(x_{n+1})<f_{n+1}(x_{n+1})$.",
     "2. $0<x_n\\leq x_2<1$ donc $x_n^{n+1}\\leq x_2^{n+1}\\to0$.",
     "3.(a) Pour $n$ assez grand, $\\frac12+h_n\\leq0{,}6<\\frac23$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "complexes": {
  "doc": "selection-complexes",
  "problemes": [
   {
    "id": "cxn-8",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Somme de cosinus en progression",
    "difficulte": 2,
    "duree": 20,
    "origine": "Exercice complémentaire · TD complet, exercice 12",
    "notions": [
     "somme trigonométrique",
     "somme géométrique",
     "angle moitié"
    ],
    "objectifs": "Calculer une somme de cosinus comme partie réelle d'une somme géométrique : la méthode à connaître.",
    "prerequis": [
     "Formule d'Euler",
     "Somme géométrique"
    ],
    "indications": [
     "$\\cos(a+kb)=\\Re\\left(e^{ia}\\left(e^{ib}\\right)^k\\right)$.",
     "$e^{i\\varphi}-1=2i\\sin\\frac\\varphi2 e^{i\\varphi/2}$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cxn-7",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "$\\cos5\\theta$ et la valeur de $\\cos\\frac\\pi{10}$",
    "difficulte": 2,
    "duree": 20,
    "origine": "Exercice complémentaire · TD complet, exercice 11",
    "notions": [
     "formule de Moivre",
     "binôme",
     "valeur exacte"
    ],
    "objectifs": "Développer $\\cos n\\theta$ par Moivre, puis en tirer une valeur exacte en choisissant la bonne racine.",
    "prerequis": [
     "Formule de Moivre",
     "Binôme de Newton"
    ],
    "indications": [
     "$\\cos5\\theta=\\Re\\big((\\cos\\theta+i\\sin\\theta)^5\\big)$ ; remplacer $\\sin^2\\theta$ par $1-\\cos^2\\theta$.",
     "$\\cos\\frac\\pi2=0$ ; comparer à $\\cos^2\\frac\\pi4=\\frac12$ pour choisir la racine."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cxn-11",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "La valeur de $\\cos\\frac{2\\pi}5$",
    "difficulte": 2,
    "duree": 20,
    "origine": "Exercice complémentaire · TD complet, exercice 15",
    "notions": [
     "racines de l'unité",
     "somme et produit",
     "valeur exacte"
    ],
    "objectifs": "Exploiter la somme nulle des racines cinquièmes de l'unité pour obtenir une valeur exacte.",
    "prerequis": [
     "Racines $n$-ièmes de l'unité",
     "Relations entre racines et coefficients"
    ],
    "indications": [
     "$\\omega^5=1$ donne $\\omega^6=\\omega$ et $\\omega^7=\\omega^2$.",
     "$\\omega^4=\\bar\\omega$, donc $a=2\\cos\\frac{2\\pi}5>0$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "cxn-10",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Racines $n$-ièmes",
    "difficulte": 3,
    "duree": 30,
    "origine": "Exercice complémentaire · TD complet, exercice 18",
    "notions": [
     "racines $n$-ièmes",
     "forme trigonométrique",
     "angle moitié"
    ],
    "objectifs": "Résoudre $z^n=a$ et une équation $A^n=B^n$ en se ramenant aux racines de l'unité.",
    "prerequis": [
     "Racines $n$-ièmes",
     "Angle moitié"
    ],
    "indications": [
     "1. $-8+8i\\sqrt3=16e^{2i\\pi/3}$.",
     "2. Écarter $z=1$, puis poser $\\frac{z+1}{z-1}=\\omega\\in\\U_n$, $\\omega\\neq1$.",
     "2. $\\frac{\\omega+1}{\\omega-1}$ par l'angle moitié."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "cxn-17",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Les cordes d'un polygone régulier",
    "difficulte": 3,
    "duree": 25,
    "origine": "Exercice complémentaire · TD complet, exercice 23",
    "notions": [
     "racines de l'unité",
     "somme trigonométrique",
     "angle moitié"
    ],
    "objectifs": "Calculer une somme de distances par une somme géométrique : géométrie et trigonométrie réunies.",
    "prerequis": [
     "Angle moitié",
     "Somme géométrique"
    ],
    "indications": [
     "$\\left|e^{2ik\\pi/n}-1\\right|=2\\sin\\frac{k\\pi}n$ pour $0\\leq k\\leq n-1$.",
     "Partie imaginaire de $\\sum q^k$ avec $q=e^{i\\pi/n}$, $q^n=-1$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "denombrement": {
  "doc": "selection-denombrement",
  "problemes": [
   {
    "id": "dnt-4",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Paniers et étagère",
    "difficulte": 2,
    "duree": 20,
    "origine": "TD de la classe, exercice 4 · TD complet, exercice 11",
    "notions": [
     "applications",
     "surjections",
     "bloc"
    ],
    "objectifs": "Compter les répartitions sans panier vide en classant selon le nombre de paniers utilisés ; ranger avec un bloc.",
    "prerequis": [
     "Nombre d'applications",
     "Permutations"
    ],
    "indications": [
     "1. Une répartition est une application des balles vers les paniers : $3^n$ au total.",
     "1. Compter celles qui utilisent un seul panier, puis exactement deux.",
     "2. Coller les trois livres en un bloc."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dnt-10",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Surjections",
    "difficulte": 2,
    "duree": 15,
    "origine": "TD de la classe, exercice 10 · TD complet, exercice 17",
    "notions": [
     "surjections",
     "applications"
    ],
    "objectifs": "Décrire la forme d'une surjection avant de la compter.",
    "prerequis": [
     "Nombre d'applications",
     "Combinaisons"
    ],
    "indications": [
     "1. Retirer les applications constantes.",
     "2. Une seule valeur a exactement deux antécédents."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dnt-8",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Urne à trois couleurs",
    "difficulte": 3,
    "duree": 30,
    "origine": "TD de la classe, exercice 8 · TD complet, exercice 20",
    "notions": [
     "avec remise",
     "sans remise",
     "preuve combinatoire"
    ],
    "objectifs": "Compter avec et sans remise, puis établir une identité en comptant « au moins une rouge » de deux façons.",
    "prerequis": [
     "Listes",
     "Listes sans répétition",
     "Combinaisons"
    ],
    "indications": [
     "1.(b) Après la première boule, $2n$ choix à chaque tirage.",
     "2.(b) Choisir d'abord les rangs des boules rouges.",
     "2.(c) Diviser par $p!$ en utilisant $\\frac{n!}{(n-k)!}=k!\\binom nk$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "dnt-9",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Mains de poker",
    "difficulte": 3,
    "duree": 20,
    "origine": "TD de la classe, exercice 9 · TD complet, exercice 21",
    "notions": [
     "combinaisons",
     "jeux de cartes"
    ],
    "objectifs": "Construire une main étape par étape sans compter deux fois.",
    "prerequis": [
     "Combinaisons",
     "Principe multiplicatif"
    ],
    "indications": [
     "Il y a $10$ suites de hauteurs ; retirer les quintes flush.",
     "Full : la hauteur du brelan et celle de la paire jouent des rôles différents."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "dnn-3",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Parties sans entiers consécutifs",
    "difficulte": 4,
    "duree": 20,
    "origine": "Exercice complémentaire · TD complet, exercice 24",
    "notions": [
     "récurrence",
     "Fibonacci"
    ],
    "objectifs": "Trouver une relation de récurrence par un argument de dénombrement.",
    "prerequis": [
     "Réunion disjointe"
    ],
    "indications": [
     "Distinguer selon que $n+2$ appartient ou non à la partie.",
     "Si $n+2$ est dans la partie, $n+1$ n'y est pas."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "al": {
  "doc": "selection-al",
  "problemes": [
   {
    "id": "sel-al-r4",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Deux plans supplémentaires de $\\mathbb R^4$ : projection et symétrie",
    "difficulte": 2,
    "duree": 30,
    "origine": "Problème original Le Collé",
    "notions": [
     "hyperplans",
     "somme directe",
     "projecteur",
     "symétrie",
     "trace et rang",
     "équations d'un sous-espace"
    ],
    "objectifs": "Prouver une décomposition en somme directe, puis écrire en coordonnées la projection et la symétrie associées.",
    "prerequis": [
     "Intersection de $p$ hyperplans",
     "Caractérisation des supplémentaires",
     "Projecteurs et symétries"
    ],
    "indications": [
     "1. Ajouter et retrancher les deux équations.",
     "2. Appliquer les deux équations de $F$ à $\\alpha a+\\beta b$.",
     "3. Appliquer $\\varphi_1:v\\mapsto x+y+z+t$ et $\\varphi_2:v\\mapsto x-y+z-t$ à l'égalité $v=w+\\alpha a+\\beta b$.",
     "4. $s=2p-\\mathrm{Id}$.",
     "5. Deux équations indépendantes vérifiées par $a$ et $b$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sel-al-lagrange",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Les polynômes interpolateurs de Lagrange",
    "difficulte": 2,
    "duree": 35,
    "origine": "Problème classique, d'après le cours de la classe",
    "notions": [
     "isomorphisme",
     "théorème du rang",
     "base",
     "coordonnées",
     "hyperplans"
    ],
    "objectifs": "Obtenir un isomorphisme par la seule injectivité, et lire des coordonnées comme des valeurs.",
    "prerequis": [
     "Un polynôme non nul de degré $\\leq n$ a au plus $n$ racines",
     "Théorème du rang",
     "Hyperplans"
    ],
    "indications": [
     "1. Un polynôme de degré au plus $n$ qui a $n+1$ racines distinctes est nul.",
     "3. Calculer $Q_i(a_j)$ pour $j\\neq i$ et $j=i$.",
     "4. Évaluer $P=\\sum\\lambda_iL_i$ en $a_k$.",
     "5. Utiliser les coordonnées dans la base $(L_0,\\dots,L_n)$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sel-al-trace",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "La trace et les commutateurs",
    "difficulte": 3,
    "duree": 45,
    "origine": "Problème original Le Collé",
    "notions": [
     "trace",
     "hyperplan",
     "base canonique de $\\mathcal M_n$",
     "sous-espace engendré"
    ],
    "objectifs": "Identifier un sous-espace engendré par sa dimension et une base explicite.",
    "prerequis": [
     "Produit des matrices $E_{i,j}$",
     "Hyperplans",
     "$\\mathrm{tr}(AB)=\\mathrm{tr}(BA)$"
    ],
    "indications": [
     "1. Compter les matrices proposées ; lire leurs coefficients dans une combinaison nulle.",
     "2. Utiliser la règle $E_{i,j}E_{k,l}=\\delta_{j,k}E_{i,l}$.",
     "3. Double inclusion : la trace d'un commutateur, puis la question 2.",
     "4. Quelle est la trace de $I_n$ ?"
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-al-carre",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Les endomorphismes de carré nul",
    "difficulte": 4,
    "duree": 50,
    "origine": "Problème original Le Collé",
    "notions": [
     "noyau et image",
     "théorème du rang",
     "base adaptée",
     "matrice par blocs",
     "trace"
    ],
    "objectifs": "Construire une base adaptée à une inclusion de sous-espaces et lire la matrice par blocs.",
    "prerequis": [
     "Théorème du rang",
     "Théorème de la base incomplète",
     "Matrice dans une base"
    ],
    "indications": [
     "1. Calculer $f(y)$ pour $y=f(x)$.",
     "2. Appliquer $f$ à une combinaison nulle : il ne reste que les $v_i$.",
     "3. Où $f$ envoie-t-il $v_i$ ?",
     "4. $A e_1=(2,2,-2)$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-al-projecteurs",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Somme de deux projecteurs",
    "difficulte": 5,
    "duree": 60,
    "origine": "Problème classique d'écrit",
    "notions": [
     "projecteur",
     "composition",
     "somme directe",
     "noyau et image",
     "trace et rang"
    ],
    "objectifs": "Manipuler des relations entre endomorphismes, puis décrire noyau et image d'une somme.",
    "prerequis": [
     "Projecteurs : $p\\circ p=p$",
     "Somme directe de deux sous-espaces",
     "Rang et trace d'un projecteur"
    ],
    "indications": [
     "1. Développer $(p+q)^2$ : attention, $p\\circ q\\neq q\\circ p$ a priori.",
     "2. Composer la relation à gauche par $p$, puis à droite par $p$, et soustraire.",
     "4. Pour $y=p(a)+q(b)$, calculer $(p+q)(y)$.",
     "5. Pour un projecteur, rang $=$ trace."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 10
   }
  ]
 },
 "ed": {
  "doc": "selection-ed",
  "problemes": [
   {
    "id": "sel-ed-regimes",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Régime transitoire et régime permanent",
    "difficulte": 2,
    "duree": 35,
    "origine": "Problème original Le Collé",
    "notions": [
     "premier ordre",
     "équation caractéristique",
     "passage aux complexes",
     "solution périodique",
     "comportement en $+\\infty$"
    ],
    "objectifs": "Résoudre des équations à coefficients constants, puis interpréter la structure « solution particulière + solution homogène » en termes de régimes.",
    "prerequis": [
     "Résolution du premier ordre",
     "Théorème sur l'équation caractéristique",
     "Écriture $a\\cos t+b\\sin t=A\\cos(t-\\varphi)$"
    ],
    "indications": [
     "1. Résoudre $z'+z=e^{it}$, puis prendre la partie réelle.",
     "2. Si $K\\neq0$, la fonction $Ke^{-t}$ est strictement monotone : peut-elle être périodique ?",
     "4. Discuter le signe de $\\lambda^2-1$ ; pour $\\lambda>1$, regarder la somme et le produit des racines.",
     "5. Toutes les exponentielles ont une partie réelle strictement négative.",
     "6. $i^2+i+1=i$ : $z=\\frac{e^{it}}i$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "edn-8",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Résonance : quand les solutions sont-elles bornées ?",
    "difficulte": 3,
    "duree": 25,
    "origine": "Exercice complémentaire · TD complet, exercice 14",
    "notions": [
     "équation caractéristique",
     "passage aux complexes",
     "résonance",
     "discussion selon un paramètre"
    ],
    "objectifs": "Choisir la forme de la solution particulière selon que $i$ est racine ou non, et en tirer le comportement des solutions.",
    "prerequis": [
     "Équation caractéristique",
     "Second membre $e^{mt}$ : degré selon la multiplicité de $m$"
    ],
    "indications": [
     "Résoudre $z''+\\omega^2z=e^{it}$ : $i$ est-il racine de $r^2+\\omega^2=0$ ?",
     "Si $\\omega=1$ : chercher $z=Q(t)e^{it}$ avec $\\deg Q=1$ ; $Q''+2iQ'=1$.",
     "Second membre $\\cos t$ : prendre la partie réelle."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "edn-18",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Une équation fonctionnelle",
    "difficulte": 3,
    "duree": 20,
    "origine": "Exercice complémentaire · TD complet, exercice 15",
    "notions": [
     "dériver une relation",
     "équation du second ordre",
     "condition nécessaire et réciproque"
    ],
    "objectifs": "Se ramener à une équation différentielle, puis ne garder que les solutions de l'équation de départ.",
    "prerequis": [
     "Équation $y''+y=0$",
     "Dérivée de $x\\mapsto f(-x)$"
    ],
    "indications": [
     "Montrer que $f$ est deux fois dérivable, puis dériver la relation.",
     "$f''=-f$ n'est qu'une condition nécessaire : reporter $A\\cos+B\\sin$ dans la relation de départ."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "edn-7",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Développement limité d'une solution",
    "difficulte": 3,
    "duree": 30,
    "origine": "Exercice complémentaire · TD complet, exercice 16",
    "notions": [
     "premier ordre",
     "développement limité",
     "identification de coefficients"
    ],
    "objectifs": "Obtenir le développement limité d'une solution sans la calculer, à partir de l'équation.",
    "prerequis": [
     "Formule de Taylor-Young",
     "Développement limité de $\\sin$"
    ],
    "indications": [
     "Justifier que $f$ est de classe $\\mathcal C^\\infty$ : $f'$ s'exprime à l'aide de $f$.",
     "Écrire $f=\\sum a_kt^k+o(t^5)$ et identifier le coefficient de $t^k$ dans $2(t-1)f'+f$.",
     "$a_0=f(0)=0$ ; on trouve successivement $a_1$, $a_2$, $a_3$, $a_4$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "edn-15",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Solutions périodiques d'un oscillateur forcé",
    "difficulte": 5,
    "duree": 60,
    "origine": "Exercice complémentaire · TD complet, exercice 17",
    "notions": [
     "intégrale fonction de sa borne",
     "problème de Cauchy",
     "périodicité",
     "résonance"
    ],
    "objectifs": "Exprimer une solution par une intégrale, puis caractériser l'existence de solutions périodiques, comme dans un problème de concours.",
    "prerequis": [
     "Dérivée de $x\\mapsto\\int_0^xg$",
     "Intégrale d'une fonction périodique sur une période"
    ],
    "indications": [
     "1. Développer $\\sin(t-u)=\\sin t\\cos u-\\cos t\\sin u$ et sortir de l'intégrale ce qui ne dépend pas de $u$.",
     "2. $\\int_t^{t+2\\pi}g=\\int_0^{2\\pi}g$ pour $g$ continue et $2\\pi$-périodique.",
     "3. Une fonction $C\\sin t-S\\cos t$ est nulle si et seulement si $C=S=0$ : l'évaluer en $0$ et en $\\frac\\pi2$.",
     "4. $\\int_0^{2\\pi}\\cos^2u du=\\pi$ ; $\\int_0^{2\\pi}\\cos2u\\cos u du=0$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "red": {
  "doc": "selection-red",
  "problemes": [
   {
    "id": "sel-red-suites",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Diagonaliser pour calculer des puissances",
    "difficulte": 2,
    "duree": 35,
    "origine": "Problème original Le Collé",
    "notions": [
     "matrice de rang 1",
     "éléments propres",
     "diagonalisation",
     "puissances",
     "suites couplées",
     "binôme"
    ],
    "objectifs": "Réduire une matrice de la forme $aI+bJ$ sans polynôme caractéristique, puis exploiter la réduction : puissances, suites, inverse.",
    "prerequis": [
     "Théorème du rang",
     "Critères de diagonalisation",
     "Formule du binôme pour des matrices qui commutent"
    ],
    "indications": [
     "1. $J$ est de rang $1$ : que vaut $\\dim\\Ker J$ ? Calculer $J(1,1,1)^T$.",
     "2. Mettre en colonnes une base de chaque sous-espace propre, dans l'ordre des valeurs propres de $D$.",
     "3. $J^2=3J$ ; $2I_3$ et $J$ commutent, le binôme s'applique.",
     "4. $X_k=A^kX_0$, avec $X_0=(1,0,0)^T$ : c'est la première colonne de $A^k$.",
     "5. Vérifier que $AB=I_3$ avec $B=\\frac12I_3-\\frac1{10}J$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "rdn-8",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Un endomorphisme de $\\mathbb R_n[X]$",
    "difficulte": 3,
    "duree": 35,
    "origine": "Exercice complémentaire · TD complet, exercice 16",
    "notions": [
     "endomorphisme de polynômes",
     "degré",
     "vecteurs propres",
     "valeurs propres distinctes"
    ],
    "objectifs": "Diagonaliser un endomorphisme sans écrire sa matrice, en vérifiant qu'une famille donnée est formée de vecteurs propres.",
    "prerequis": [
     "Dérivée d'un produit",
     "Corollaire : $n$ valeurs propres distinctes"
    ],
    "indications": [
     "1. Regarder le coefficient de $X^{n+1}$ dans $f(P)$.",
     "2. Écrire $(X^2-1)P_k'$ en factorisant $P_k$ : $X^2-1=(X-1)(X+1)$.",
     "3. Compter les valeurs propres obtenues et comparer à $\\dim\\R_n[X]$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-red-tridiag",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Une matrice tridiagonale et ses valeurs propres",
    "difficulte": 4,
    "duree": 50,
    "origine": "Problème original Le Collé, en lien avec le chapitre Déterminants",
    "notions": [
     "déterminant tridiagonal",
     "récurrence",
     "trigonométrie",
     "valeurs propres distinctes",
     "vecteurs propres"
    ],
    "objectifs": "Calculer un polynôme caractéristique par récurrence, en lire les racines, puis en tirer une identité trigonométrique.",
    "prerequis": [
     "Déterminants tridiagonaux",
     "Formules d'addition",
     "Déterminant et valeurs propres"
    ],
    "indications": [
     "1. Développer selon la première ligne, puis le second mineur selon sa première colonne.",
     "2. Récurrence double ; $\\sin(a+b)+\\sin(a-b)=2\\sin a\\cos b$.",
     "3. Quand $\\sin\\big((n+1)\\theta\\big)$ s'annule-t-il sur $]0,\\pi[$ ? Combien de valeurs obtient-on ?",
     "4. Même formule trigonométrique ; ne pas oublier les coordonnées $j=1$ et $j=n$.",
     "5. $1-\\cos\\theta=2\\sin^2\\frac\\theta2$ ; le déterminant est le produit des valeurs propres."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 10
   },
   {
    "id": "sel-red-commutant",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Matrices qui commutent avec une matrice diagonalisable",
    "difficulte": 4,
    "duree": 50,
    "origine": "Problème original Le Collé",
    "notions": [
     "commutant",
     "changement de base",
     "Vandermonde",
     "dimension",
     "racines carrées"
    ],
    "objectifs": "Résoudre des équations matricielles en passant dans une base propre, et identifier un sous-espace par sa dimension.",
    "prerequis": [
     "Diagonalisation",
     "Matrices commutant avec une diagonale",
     "Déterminant de Vandermonde"
    ],
    "indications": [
     "1. $\\mathcal C(A)$ est le noyau d'une application linéaire.",
     "2. Poser $N=P^{-1}MP$ et écrire le coefficient $(i,j)$ de $DN-ND$.",
     "3. Conjuguer la relation par $P$ : on obtient trois équations scalaires.",
     "4. $M$ commute avec $M^2$.",
     "5. Les colonnes de $P$ sont des vecteurs propres pour $2$, $4$, $6$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 10
   },
   {
    "id": "sel-red-crochet",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "L'endomorphisme $M\\mapsto AM-MA$",
    "difficulte": 5,
    "duree": 60,
    "origine": "Problème original Le Collé, dans l'esprit des épreuves écrites",
    "notions": [
     "base canonique de $\\mathcal M_n(\\mathbb R)$",
     "vecteurs propres",
     "conjugaison",
     "trace",
     "endomorphisme nilpotent"
    ],
    "objectifs": "Réduire un endomorphisme d'un espace de matrices, transporter la réduction par conjugaison, et construire un contre-exemple.",
    "prerequis": [
     "Produit par une matrice diagonale",
     "Diagonalisation",
     "Matrices nilpotentes"
    ],
    "indications": [
     "1. $DE_{i,j}$ : la ligne $i$ de $E_{i,j}$ est multipliée par $d_i$ ; $E_{i,j}D$ : la colonne $j$ par $d_j$.",
     "2. La base canonique est formée de vecteurs propres. $\\sum_{i,j}(d_i-d_j)$ ?",
     "3. Développer, et simplifier $P^{-1}P$.",
     "4. Les $PE_{i,j}P^{-1}$ forment une base de $\\mathcal M_n(\\mathbb R)$.",
     "5. $E_{1,2}E_{2,1}=E_{1,1}$ et $E_{2,1}E_{1,2}=E_{2,2}$.",
     "6. Que vaut la seule valeur propre possible d'un endomorphisme $u$ tel que $u^3=0$ ?"
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 11
   }
  ]
 },
 "determinants": {
  "doc": "selection-determinants",
  "problemes": [
   {
    "id": "sel-det-param",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Un déterminant à paramètre, de l'algèbre à la géométrie",
    "difficulte": 2,
    "duree": 30,
    "origine": "Problème original Le Collé",
    "notions": [
     "opérations élémentaires",
     "linéarité",
     "caractérisation des bases",
     "volume",
     "propriétés globales"
    ],
    "objectifs": "Calculer un déterminant sans le développer, puis interpréter le résultat : base, vecteurs coplanaires, volume, $\\det(\\lambda A)$, $\\det(AB)$.",
    "prerequis": [
     "Règles de calcul sur les colonnes",
     "Déterminant d'une matrice triangulaire"
    ],
    "indications": [
     "1. Toutes les lignes ont la même somme : $C_1\\leftarrow C_1+C_2+C_3$, puis factoriser.",
     "2. Une famille de trois vecteurs de $\\R^3$ est une base si et seulement si son déterminant est non nul.",
     "3. Que vaut la colonne $C_1+C_2+C_3$ quand $m=-2$ ? Regarder la somme des coordonnées de chaque vecteur.",
     "4. Volume du parallélépipède $=|\\det|$ ; tétraèdre : un sixième.",
     "5. $\\det(A^T)=\\det A$, $\\det(AB)=\\det A\\det B$, $\\det(\\lambda A)=\\lambda^n\\det A$.",
     "6. Même méthode qu'en 1, avec $n$ colonnes ; puis $L_i\\leftarrow L_i-L_1$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-det-tridiag",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Les déterminants tridiagonaux",
    "difficulte": 3,
    "duree": 45,
    "origine": "Livret, exercices 1.13 et 1.14 (TD 3 et TD 7 de la classe), réunis en un problème",
    "notions": [
     "développement selon une ligne",
     "relation de récurrence",
     "suites récurrentes linéaires d'ordre 2",
     "trigonométrie"
    ],
    "objectifs": "Établir et exploiter la relation $T_n=aT_{n-1}-bc T_{n-2}$, dans un cas à racines réelles et dans un cas à racines complexes.",
    "prerequis": [
     "Développement selon une ligne ou une colonne",
     "Suites récurrentes linéaires d'ordre 2",
     "Formules d'addition"
    ],
    "indications": [
     "1. Développer selon la première ligne ; le second mineur obtenu a une première colonne presque nulle.",
     "2.(a) Dessiner la matrice : $\\delta_{i,j-1}=1$ exactement quand $j=i+1$.",
     "2.(b) Équation caractéristique $r^2-5r+6=0$.",
     "3.(a) Le résultat est donné : une récurrence double suffit, avec $\\sin\\big((n+1)\\theta\\big)+\\sin\\big((n-1)\\theta\\big)=2\\sin(n\\theta)\\cos\\theta$.",
     "3.(b) $\\cos\\theta=\\pm1$ : l'équation caractéristique a une racine double.",
     "3.(c) Poser $x=2\\cos\\theta$ et compter les racines obtenues ; le déterminant est un polynôme de degré $n$ en $x$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 10
   },
   {
    "id": "td-d5",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Le déterminant de Vandermonde",
    "difficulte": 4,
    "duree": 40,
    "origine": "Livret, exercice 1.12 · TD 5 de la classe · TD complet, exercice 26",
    "notions": [
     "déterminant vu comme polynôme",
     "degré, racines, coefficient dominant",
     "récurrence"
    ],
    "objectifs": "Calculer un déterminant sans le développer, en l'étudiant comme un polynôme ; généraliser par récurrence.",
    "prerequis": [
     "Polynômes : degré, racines, factorisation",
     "Développement selon une colonne"
    ],
    "indications": [
     "1. $x$ n'apparaît que dans la dernière colonne : développer selon elle. Quelles valeurs de $x$ rendent deux colonnes égales ?",
     "2. Le coefficient dominant est le cofacteur de $x^3$ : c'est un Vandermonde d'ordre $3$.",
     "3. Remplacer $a_n$ par une variable $x$ et reprendre exactement le raisonnement des questions 1 et 2."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 11
   },
   {
    "id": "td-d10",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Un déterminant affine : $a$ au-dessus, $b$ au-dessous",
    "difficulte": 5,
    "duree": 50,
    "origine": "Livret, exercice 1.15 · TD 10 de la classe · TD complet, exercice 39",
    "notions": [
     "fonction affine",
     "linéarité par rapport aux colonnes",
     "matrice triangulaire",
     "prolongement par continuité"
    ],
    "objectifs": "Introduire une variable pour rendre le calcul simple, exploiter le degré, puis traiter un cas limite.",
    "prerequis": [
     "Linéarité par rapport aux colonnes",
     "Dérivée et taux d'accroissement"
    ],
    "indications": [
     "1. Retrancher la première colonne de $A_n-xU$ à toutes les autres : $x$ ne reste que dans une colonne.",
     "2. Pour $x=a$ ou $x=b$, la matrice $A_n-xU$ est triangulaire. Une fonction affine est déterminée par deux valeurs.",
     "3. Pour $a$ fixé, $\\det A_n$ est une fonction continue de $b$ : faire tendre $b$ vers $a$ et reconnaître un taux d'accroissement."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 12
   },
   {
    "id": "sel-det-2019",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Comatrice et inversion de matrices",
    "difficulte": 4,
    "duree": 60,
    "origine": "D'après Banque PT 2019, Mathématiques B, partie II (énoncé adapté par Le Collé)",
    "notions": [
     "développement selon une colonne",
     "comatrice",
     "inverse",
     "déterminant à paramètres"
    ],
    "objectifs": "Démontrer la formule de la comatrice et l'appliquer à une matrice à deux paramètres, comme dans un sujet de concours.",
    "prerequis": [
     "Développement selon une ligne ou une colonne",
     "Déterminant à deux colonnes égales"
    ],
    "indications": [
     "1. Développer selon la première ligne ; contrôler en calculant deux coefficients de $M \\mathrm{com}(M)^T$.",
     "2.(b) Une matrice qui a deux colonnes égales a un déterminant nul ; ses mineurs $A_{i,j}$ sont ceux de $A$.",
     "2.(c) Écrire le coefficient $(i,j)$ de $BA$ et distinguer $j=i$ et $j\\neq i$.",
     "3.(a) $C_1\\leftarrow C_1-C_2$ fait apparaître deux coefficients simples et un zéro.",
     "3.(c) Neuf cofacteurs, puis $A^{-1}=\\frac1{\\det A}\\mathrm{com}(A)^T$ ; contrôler un coefficient du produit."
    ],
    "page": 6,
    "pageIndication": 8,
    "pageCorrige": 12
   }
  ]
 },
 "courbes": {
  "doc": "selection-courbes",
  "problemes": [
   {
    "id": "c-cubique",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Paramétrer une cubique par les droites issues de $O$",
    "difficulte": 2,
    "duree": 30,
    "origine": "Exercice complémentaire · TD complet, exercice 10",
    "notions": [
     "représentation paramétrique",
     "symétrie",
     "point double",
     "tangentes",
     "branches infinies",
     "inflexion"
    ],
    "objectifs": "Passer d'une équation cartésienne à un paramétrage, puis appliquer les outils de base : symétrie, tangentes, point double, branches, inflexion.",
    "prerequis": [
     "Tangente en un point régulier",
     "Déterminant de deux vecteurs"
    ],
    "indications": [
     "1. Si $x\\neq0$, poser $t=\\frac yx$ ; ne pas oublier le point $O$.",
     "2. $x$ est paire et $y$ impaire. Un point double : deux paramètres distincts donnent le même point.",
     "3. Branches : limite de $\\frac yx$. Inflexion : signe de $\\det(f',f'')$."
    ],
    "page": 2,
    "pageIndication": 8,
    "pageCorrige": 10
   },
   {
    "id": "td-c4",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "La cardioïde",
    "difficulte": 4,
    "duree": 45,
    "origine": "Livret, exercice 2.3 · TD 4 de la classe · TD complet, exercice 16",
    "notions": [
     "symétrie",
     "angle moitié",
     "tableau de variations conjoint",
     "point stationnaire"
    ],
    "objectifs": "Factoriser des dérivées trigonométriques par l'angle moitié pour en lire le signe, et étudier un point stationnaire.",
    "prerequis": [
     "Formules trigonométriques",
     "Nombres complexes : $e^{ia}\\pm e^{ib}$"
    ],
    "indications": [
     "1. Comparer $f(-t)$ à $f(t)$.",
     "2. $e^{ia}-e^{ib}=e^{i\\frac{a+b}2}\\big(e^{i\\frac{a-b}2}-e^{-i\\frac{a-b}2}\\big)$.",
     "3. $x'$ et $y'$ se factorisent comme en 2 : lire leur signe sur $[0,\\pi]$.",
     "4. $f'(0)=\\ve0$ : développement limité à l'ordre $3$ en $0$, ou dérivées successives.",
     "5. Placer les points remarquables et leurs tangentes, puis compléter par symétrie."
    ],
    "page": 3,
    "pageIndication": 8,
    "pageCorrige": 10
   },
   {
    "id": "td-c8",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "La cubique de Descartes",
    "difficulte": 4,
    "duree": 45,
    "origine": "Livret, exercice 2.8 · TD 8 de la classe · TD complet, exercice 18",
    "notions": [
     "symétrie $t\\mapsto\\frac1t$",
     "tableau de variations",
     "point double",
     "asymptote oblique",
     "position"
    ],
    "objectifs": "Repérer une symétrie non standard, réduire l'étude, puis établir une asymptote oblique et la position de la courbe.",
    "prerequis": [
     "Factorisation de $1+t^3$",
     "Branches infinies"
    ],
    "indications": [
     "1. Calculer $x(1/t)$ et $y(1/t)$ : ils échangent $x$ et $y$.",
     "2. Factoriser $x'$ et $y'$ ; que se passe-t-il en $t=0$ et quand $t\\to\\pm\\infty$ ?",
     "3. Calculer $\\frac yx$, puis $y+x$ ; factoriser $1+t^3=(1+t)(1-t+t^2)$ dès le départ."
    ],
    "page": 4,
    "pageIndication": 8,
    "pageCorrige": 11
   },
   {
    "id": "sel-c-2014",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Une famille de cubiques",
    "difficulte": 4,
    "duree": 60,
    "origine": "D'après Banque PT 2014, Mathématiques B, partie I (énoncé adapté par Le Collé)",
    "notions": [
     "symétrie oblique",
     "tangentes horizontales et verticales",
     "point double",
     "branche parabolique",
     "condition nécessaire et suffisante"
    ],
    "objectifs": "Mener une étude complète guidée comme au concours, puis raisonner sur une famille de courbes dépendant de paramètres.",
    "prerequis": [
     "Tout le chapitre 2, sauf les inflexions"
    ],
    "indications": [
     "1.(a) $x(-t)$ se compare à $y(t)$, et non à $x(t)$.",
     "1.(b) $3t^2\\pm6t-9$ se factorisent ; une tangente verticale exige $x'=0$ et $y'\\neq0$.",
     "1.(c) Écrire $x(t)=x(s)$ et $y(t)=y(s)$ avec $t\\neq s$, diviser par $t-s$, puis retrancher.",
     "1.(d) $\\frac yx$, puis $y-x$.",
     "2. Un point stationnaire est un zéro commun de $x'$ et $y'$ : faire la somme et la différence. Penser à la réciproque."
    ],
    "page": 5,
    "pageIndication": 8,
    "pageCorrige": 12
   },
   {
    "id": "ds-pb",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Problème de synthèse, type devoir surveillé",
    "difficulte": 5,
    "duree": 90,
    "origine": "Livret, exercice 2.11 · problème type devoir · TD complet, exercice 30",
    "notions": [
     "étude complète",
     "point stationnaire",
     "position globale",
     "asymptotes",
     "courbe asymptote",
     "inflexion"
    ],
    "objectifs": "Enchaîner tous les blocs d'un devoir en temps limité, sans le livre ni la fiche.",
    "prerequis": [
     "Tout le chapitre 2"
    ],
    "indications": [
     "1.(a) Valeurs interdites $-3$ et $0$ : mettre $x'$ et $y'$ au même dénominateur avant de factoriser.",
     "1.(c) La pente vaut $\\frac{y'}{x'}$ en un point régulier ; étudier la fonction $p$.",
     "2.(a) Poser $t=-2+h$ et développer $\\frac1t$ et $\\ln(3+t)$ à l'ordre $3$.",
     "2.(d) Factoriser $\\varphi$ après avoir étudié son signe au voisinage de $-2$.",
     "3. Pour chaque borne, limites de $x$ et $y$, puis $\\frac yx$ et $y-\\alpha x$.",
     "4.(b) Comparer $y(t)$ à $e^{x(t)}-7$ : $e^{x(t)}=(3+t)e^{4/t}$.",
     "5.(a) $f'=\\lambda\\ve g$ donne $f''=\\lambda'\\ve g+\\lambda\\ve g'$."
    ],
    "page": 6,
    "pageIndication": 8,
    "pageCorrige": 13
   }
  ]
 },
 "metrique": {
  "doc": "selection-metrique",
  "problemes": [
   {
    "id": "met-boucle",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Longueur et courbure d'une boucle",
    "difficulte": 3,
    "duree": 30,
    "origine": "Exercice complémentaire · TD complet, exercice 15",
    "notions": [
     "point double",
     "longueur",
     "courbure",
     "rayon de courbure"
    ],
    "objectifs": "Appliquer les formules de la longueur et de la courbure, en cherchant d'abord une écriture simple de $\\|f'\\|$.",
    "prerequis": [
     "Points doubles",
     "$\\gamma=\\frac{\\det(f',f'')}{\\|f'\\|^3}$"
    ],
    "indications": [
     "1. $x(t)=x(s)$ avec $t\\neq s$ impose $s=-t$.",
     "2. Développer $\\|f'(t)\\|^2$ : c'est un carré parfait.",
     "3. $\\gamma=\\frac{\\det(f',f'')}{\\|f'\\|^3}$ ; le signe indique le sens dans lequel la courbe tourne."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sel-m-cycloide",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "La cycloïde : longueur, repère de Frenet, développée",
    "difficulte": 3,
    "duree": 45,
    "origine": "Livret, exercices 1.1 et 1.4, réunis en un problème",
    "notions": [
     "angle moitié",
     "longueur",
     "abscisse curviligne",
     "repère de Frenet",
     "courbure",
     "centre de courbure",
     "développée"
    ],
    "objectifs": "Écrire $f'=v(\\cos\\alpha,\\sin\\alpha)$ pour obtenir d'un coup longueur, repère de Frenet, courbure et centre de courbure.",
    "prerequis": [
     "$1-\\cos t=2\\sin^2\\frac t2$",
     "Définitions du repère de Frenet et de la courbure"
    ],
    "indications": [
     "1. $1-\\cos t=2\\sin^2\\frac t2$ et $\\sin t=2\\sin\\frac t2\\cos\\frac t2$ ; attention au signe de $\\sin\\frac t2$.",
     "2. $\\ve T=(\\cos\\alpha,\\sin\\alpha)$ avec $\\alpha=\\frac\\pi2-\\frac t2$ ; $\\gamma=\\frac{d\\alpha}{ds}=\\frac{\\alpha'(t)}{v}$.",
     "3. $I=M+R\\ve N$ avec $R=\\frac1\\gamma$.",
     "4. Poser $t=u+\\pi$."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "met-astro-dev",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Développée de l'astroïde",
    "difficulte": 4,
    "duree": 45,
    "origine": "Exercice complémentaire · TD complet, exercice 23",
    "notions": [
     "repère de Frenet",
     "centre de courbure",
     "développée",
     "similitude"
    ],
    "objectifs": "Calculer un centre de courbure et reconnaître la développée par un changement de repère.",
    "prerequis": [
     "Repère de Frenet, courbure",
     "Formules trigonométriques"
    ],
    "indications": [
     "1. $f'(t)=3\\sin t\\cos t (-\\cos t,\\sin t)$ : sur $\\left]0,\\frac\\pi2\\right[$, le facteur est positif.",
     "2. $I=M+R\\ve N$ ; les deux écritures se comparent avec $\\cos2t=\\cos^2t-\\sin^2t$.",
     "3. Développer $(\\cos t+\\sin t)^3$ ; puis écrire $\\cos t+\\sin t=\\sqrt2\\cos\\left(t-\\frac\\pi4\\right)$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-m-ellipse",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "L'ellipse : courbure aux sommets et développée",
    "difficulte": 4,
    "duree": 60,
    "origine": "Livret, exercices 1.3 et 2.2, réunis en un problème",
    "notions": [
     "angle de la tangente",
     "courbure",
     "normale",
     "enveloppe",
     "développée"
    ],
    "objectifs": "Justifier la formule de la courbure, puis obtenir la développée comme enveloppe des normales et vérifier la cohérence des deux points de vue.",
    "prerequis": [
     "Dérivée de $\\arctan$, ou de $\\tan$",
     "Enveloppe d'une famille de droites"
    ],
    "indications": [
     "1. Dériver $\\tan\\alpha=\\frac{y'}{x'}$ ; puis $\\gamma=\\frac{d\\alpha}{ds}$ avec $\\frac{ds}{dt}=\\|f'\\|$.",
     "2. Sommets : $t\\in\\left\\{0,\\frac\\pi2,\\pi,\\frac{3\\pi}2\\right\\}$.",
     "3. La normale passe par $M(t)$ et est orthogonale à $f'(t)$.",
     "4. Dériver l'équation de la normale par rapport à $t$ et résoudre le système $2\\times2$.",
     "5. Le centre de courbure en un sommet est le point de la développée de même paramètre."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sel-m-2021",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "La deltoïde",
    "difficulte": 5,
    "duree": 75,
    "origine": "D'après Banque PT 2021, Mathématiques B, partie II (énoncé adapté par Le Collé)",
    "notions": [
     "affixe complexe",
     "symétries",
     "angle moitié",
     "rebroussement",
     "longueur",
     "centre de courbure",
     "développée",
     "similitude"
    ],
    "objectifs": "Réunir les chapitres 2 et 3 sur une courbe de concours : symétries, point stationnaire, longueur, développée.",
    "prerequis": [
     "Tout le chapitre 2",
     "Longueur, repère de Frenet, centre de courbure"
    ],
    "indications": [
     "1. Partir de $\\cos a\\cos b$, $\\sin a\\sin b$ et $\\sin a\\cos b$, avec $a=\\frac{p+q}2$, $b=\\frac{p-q}2$.",
     "2.(b) $e^{-4i\\pi/3}=e^{2i\\pi/3}e^{-2i\\pi}$.",
     "2.(c) Utiliser les formules de la question 1.",
     "2.(e) $f''(0)$ et $f'''(0)$, puis le théorème $(p,q)$.",
     "2.(f) $\\|f'\\|=4\\big|\\sin\\frac{3t}2\\big|$ ; intégrer sur un tiers de la courbe.",
     "3.(a) $f'=4\\sin\\frac{3t}2\\left(-\\cos\\frac t2,\\sin\\frac t2\\right)$ ; $\\alpha=\\pi-\\frac t2$.",
     "3.(b) Calculer $I\\big(t+\\frac\\pi3\\big)$ en affixes et factoriser $3e^{i\\pi/3}$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 10
   }
  ]
 },
 "series": {
  "doc": "selection-series",
  "problemes": [
   {
    "id": "s-nature",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Nature de séries à termes positifs",
    "difficulte": 2,
    "duree": 25,
    "origine": "Livret, exercice 1.5 · TD complet, exercice 7",
    "notions": [
     "équivalents",
     "Riemann",
     "série géométrique",
     "croissances comparées"
    ],
    "objectifs": "Choisir, pour chaque terme général, un équivalent ou une comparaison qui ramène à une série de référence.",
    "prerequis": [
     "Développements limités usuels",
     "Séries de Riemann et géométriques",
     "Théorème des équivalents (termes positifs)"
    ],
    "indications": [
     "(a)(b)(c) Garder les termes dominants ; $1-\\cos x\\sim\\frac{x^2}2$.",
     "(d) $\\ln n=o(e^n)$ : quel est le terme dominant du dénominateur ?",
     "(e) Montrer que $n^2\\cdot n^2e^{-\\sqrt n}\\to0$ en passant à l'exponentielle.",
     "(f) Comparer $\\frac{\\ln n}n$ à $\\frac1n$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sn-7",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Somme d'une série alternée par une intégrale",
    "difficulte": 3,
    "duree": 35,
    "origine": "Exercice complémentaire · TD complet, exercice 20",
    "notions": [
     "séries alternées",
     "série géométrique",
     "intégration",
     "éléments simples"
    ],
    "objectifs": "Prouver la convergence par le critère, puis calculer la somme en écrivant chaque terme comme une intégrale.",
    "prerequis": [
     "Critère des séries alternées",
     "Somme géométrique finie",
     "Primitives de $\\frac1{1+t}$ et $\\frac1{t^2+a^2}$"
    ],
    "indications": [
     "1. Vérifier les trois hypothèses du critère.",
     "2. $\\frac{(-1)^k}{3k+1}=\\int_0^1(-t^3)^k dt$ ; sommer la progression géométrique.",
     "3. Majorer le reste intégral par $\\int_0^1t^{3n+3} dt$ ; pour l'intégrale, mettre $t^2-t+1$ sous forme canonique."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sn-11",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Une série définie par récurrence",
    "difficulte": 3,
    "duree": 40,
    "origine": "Exercice complémentaire · TD complet, exercice 21",
    "notions": [
     "suite récurrente",
     "série télescopique",
     "équivalents",
     "signe constant"
    ],
    "objectifs": "Étudier une suite récurrente puis la nature de séries associées, en utilisant le lien entre une suite et la série de ses différences.",
    "prerequis": [
     "Théorème de la limite monotone",
     "Séries télescopiques",
     "Théorème des équivalents"
    ],
    "indications": [
     "1. $u_{n+1}-u_n=\\frac{(1-u_n)^2}2$.",
     "2. Écrire $w_n^2$ comme $2(w_n-w_{n+1})$.",
     "3. $\\ln\\frac{w_{n+1}}{w_n}=\\ln w_{n+1}-\\ln w_n$, et $\\ln\\left(1-\\frac{w_n}2\\right)\\sim-\\frac{w_n}2$."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "sn-15",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "La suite $u_{n+1}=\\sin u_n$",
    "difficulte": 4,
    "duree": 45,
    "origine": "Exercice complémentaire · TD complet, exercice 25",
    "notions": [
     "suite récurrente",
     "lemme de Cesàro",
     "développement limité",
     "équivalent",
     "Riemann"
    ],
    "objectifs": "Obtenir un équivalent d'une suite récurrente par la méthode classique « $\\frac1{u_{n+1}^\\alpha}-\\frac1{u_n^\\alpha}$ a une limite », puis en déduire la nature de séries.",
    "prerequis": [
     "Développement limité de $\\sin$",
     "Définition de la limite avec $\\varepsilon$",
     "Séries de Riemann"
    ],
    "indications": [
     "1. $\\sin x\\leq x$ sur $\\R_+$ ; limite : point fixe de $\\sin$.",
     "2. Couper la somme en $k\\leq N$ et $k>N$.",
     "3. Développer $\\sin^2x$ à l'ordre 4 ; appliquer Cesàro aux différences.",
     "4. Élever l'équivalent aux puissances $1$, $2$, $3$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "sn-13",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Reste d'une série alternée",
    "difficulte": 4,
    "duree": 45,
    "origine": "Exercice complémentaire · TD complet, exercice 23",
    "notions": [
     "reste",
     "séries alternées",
     "développement asymptotique",
     "semi-convergence"
    ],
    "objectifs": "Obtenir un équivalent du reste d'une série alternée, puis étudier la série des restes : le type de raisonnement des épreuves écrites.",
    "prerequis": [
     "Critère des séries alternées et majoration du reste",
     "Développement asymptotique d'un terme de signe variable"
    ],
    "indications": [
     "1. Écrire $R_{n+1}$ avec l'indice décalé, puis regrouper terme à terme.",
     "2. $2R_n=(R_n-R_{n+1})+(R_n+R_{n+1})$.",
     "3. Un équivalent ne suffit pas pour un signe variable : garder le $O\\left(\\frac1{n^2}\\right)$."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 },
 "se": {
  "doc": "selection-se",
  "problemes": [
   {
    "id": "se-rayons",
    "num": 1,
    "etape": "Mise en application",
    "titre": "Rayons de convergence",
    "difficulte": 2,
    "duree": 25,
    "origine": "Livret, exercice 1.5 · TD complet, exercice 9",
    "notions": [
     "comparaison",
     "équivalents",
     "d'Alembert",
     "série lacunaire"
    ],
    "objectifs": "Choisir, d'après la forme du coefficient, l'outil qui donne le rayon : encadrement, équivalent ou règle de d'Alembert.",
    "prerequis": [
     "Définition et caractérisation du rayon",
     "Règle de d'Alembert pour les séries numériques",
     "Rayon de $\\sum n^\\alpha z^n$"
    ],
    "indications": [
     "(a) Encadrer $e^{\\cos n}$ entre deux constantes.",
     "(b) Calculer le module $\\left|\\frac{e^{in}}{1+in}\\right|$.",
     "(c) Un équivalent du coefficient, puis la proposition des équivalents.",
     "(d) Règle de d'Alembert : $\\frac{a_{n+1}}{a_n}$ se simplifie.",
     "(e) Quotient de deux termes présents : $\\frac{|2^{n+1}z^{3n+3}|}{|2^nz^{3n}|}$."
    ],
    "page": 2,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "se-sommes",
    "num": 2,
    "etape": "Méthodes classiques",
    "titre": "Calculs de sommes",
    "difficulte": 2,
    "duree": 25,
    "origine": "Livret, exercice 1.7 · TD complet, exercice 13",
    "notions": [
     "dérivation terme à terme",
     "intégration terme à terme",
     "éléments simples",
     "série géométrique"
    ],
    "objectifs": "Obtenir une somme à partir de $\\frac1{1-x}$ en dérivant ou en intégrant terme à terme, puis en déduire une somme numérique : la méthode la plus utilisée du chapitre.",
    "prerequis": [
     "$\\frac1{1-x}=\\sum x^n$ et $-\\ln(1-x)=\\sum_{n\\geq1}\\frac{x^n}n$",
     "Dérivation et intégration terme à terme",
     "Décomposition en éléments simples"
    ],
    "indications": [
     "(a) Dériver $\\frac1{1+x}=\\sum(-1)^nx^n$.",
     "(b) $\\frac1{n(n+1)}=\\frac1n-\\frac1{n+1}$ ; reconnaître deux fois $-\\ln(1-x)$.",
     "(c) Dériver la série : on obtient $\\frac1{1-x^2}$, puis intégrer.",
     "Application : prendre $x=\\frac12$ dans (b)."
    ],
    "page": 3,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "se-dse",
    "num": 3,
    "etape": "Approfondissement",
    "titre": "Développements en série entière",
    "difficulte": 2,
    "duree": 25,
    "origine": "Livret, exercice 1.10 · TD complet, exercice 17",
    "notions": [
     "DSE usuels",
     "éléments simples",
     "logarithme",
     "produit de Cauchy"
    ],
    "objectifs": "Développer une fonction en se ramenant aux développements usuels : décomposer, factoriser, multiplier, sans jamais dériver $n$ fois.",
    "prerequis": [
     "DSE de $\\frac1{1-x}$, $\\ln(1+x)$, $e^x$",
     "Décomposition en éléments simples",
     "Produit de Cauchy"
    ],
    "indications": [
     "(a) Décomposer : $\\frac1{(1-x)(1-2x)}=\\frac2{1-2x}-\\frac1{1-x}$.",
     "(b) Factoriser $1+x-2x^2=(1-x)(1+2x)$, puis $\\ln(ab)=\\ln a+\\ln b$.",
     "(c) Produit de Cauchy de $\\sum\\frac{x^n}{n!}$ et de $\\sum x^n$ ; le rayon se lit sur la limite des coefficients."
    ],
    "page": 4,
    "pageIndication": 7,
    "pageCorrige": 8
   },
   {
    "id": "set-12",
    "num": 4,
    "etape": "Problème de synthèse",
    "titre": "Continuité de la somme au bord",
    "difficulte": 2,
    "duree": 30,
    "origine": "TD de la classe, exercice 12 · TD complet, exercice 15",
    "notions": [
     "éléments simples",
     "logarithme",
     "continuité au bord",
     "série télescopique"
    ],
    "objectifs": "Calculer une fonction somme sur l'intervalle ouvert, puis en déduire des sommes numériques par passage à la limite au bord.",
    "prerequis": [
     "DSE de $\\ln(1+x)$",
     "Continuité de la somme au bord (admise)",
     "Décomposition en éléments simples"
    ],
    "indications": [
     "1. $|a_n|\\sim\\frac1{n^2}$ ; étudier la convergence absolue en $\\pm1$.",
     "2. $\\frac1{n(n-1)}=\\frac1{n-1}-\\frac1n$ ; reconnaître deux fois $\\ln(1+x)$.",
     "3. Les deux séries numériques sont $f(-1)$ et $f(1)$."
    ],
    "page": 5,
    "pageIndication": 7,
    "pageCorrige": 9
   },
   {
    "id": "se-ed",
    "num": 5,
    "etape": "Niveau DS / concours",
    "titre": "Une solution développable en série entière",
    "difficulte": 3,
    "duree": 30,
    "origine": "Livret, exercice 1.11 · TD complet, exercice 27",
    "notions": [
     "série entière solution",
     "réindexation",
     "unicité du DSE",
     "analyse-synthèse"
    ],
    "objectifs": "Chercher les solutions DSE d'une équation différentielle : injecter, réindexer, identifier, puis vérifier le rayon. C'est la méthode de l'exercice 2, partie III, du DS 3.",
    "prerequis": [
     "Dérivation terme à terme",
     "Unicité du développement en série entière",
     "Règle de d'Alembert"
    ],
    "indications": [
     "Écrire $xy''=\\sum_{n\\geq2}n(n-1)a_nx^{n-1}$ et $y'=\\sum_{n\\geq1}na_nx^{n-1}$, puis tout réindexer avec $x^n$.",
     "On trouve $a_{n+1}=\\frac{a_n}{(n+1)^2}$ : écrire les premiers termes pour deviner $a_n$.",
     "Synthèse : vérifier le rayon de la série obtenue avant de conclure."
    ],
    "page": 6,
    "pageIndication": 7,
    "pageCorrige": 9
   }
  ]
 }
};
