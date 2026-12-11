/* =====================================================================
   Le Collé — chapitres
   Chaque chapitre déclare ses ressources par référence aux documents
   (data/documents.js). Les numéros de page sont ceux du PDF.
   Pour ajouter un chapitre : copier un bloc, changer l'id, puis ajouter
   ses exercices (data/exercices.js) et ses annales (data/annales.js).
   ===================================================================== */
window.LC = window.LC || {};

LC.chapitres = [
  {
    "id": "calculs",
    "num": "0.1",
    "bilan": {
      "doc": "bilan-calculs",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Calculs algébriques",
    "accroche": "Le symbole somme (changement d'indice, télescopage), les sommes de référence, les sommes doubles, les produits, le binôme de Newton et le pivot de Gauss. Les outils de calcul de toute l'année.",
    "statut": "complet",
    "td": {
      "doc": "td-calculs",
      "corrections": "td-calculs-corrections"
    },
    "prerequis": [
      "Règles de calcul sur les puissances et les fractions.",
      "Raisonnement par récurrence.",
      "Nombres complexes : forme exponentielle (pour les sommes trigonométriques)."
    ],
    "cours": {
      "doc": "livre-calculs",
      "debut": 4,
      "fin": 12,
      "sections": [
        {
          "num": "1.1",
          "titre": "Le symbole somme",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Sommes de référence",
          "page": 6
        },
        {
          "num": "1.3",
          "titre": "Sommes doubles",
          "page": 7
        },
        {
          "num": "1.4",
          "titre": "Produits et factorielle",
          "page": 8
        },
        {
          "num": "1.5",
          "titre": "Coefficients binomiaux et formule du binôme",
          "page": 9
        },
        {
          "num": "1.6",
          "titre": "Systèmes linéaires et pivot de Gauss",
          "page": 10
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 11
        }
      ],
      "corriges": {
        "debut": 13,
        "fin": 14
      }
    },
    "fiche": {
      "doc": "fiche-calculs",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Le symbole somme",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Sommes de référence",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Sommes doubles",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Produits et factorielle",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Coefficients binomiaux, binôme",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Systèmes linéaires, pivot de Gauss",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-calculs",
      "debut": 1,
      "fin": 63,
      "statique": {
        "doc": "presentation-calculs-statique",
        "debut": 1,
        "fin": 28
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Le symbole somme",
          "page": 7,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Sommes de référence",
          "page": 19,
          "pageStatique": 9
        },
        {
          "num": "1.3",
          "titre": "Sommes doubles",
          "page": 28,
          "pageStatique": 13
        },
        {
          "num": "1.4",
          "titre": "Produits et factorielle",
          "page": 37,
          "pageStatique": 17
        },
        {
          "num": "1.5",
          "titre": "Binôme de Newton",
          "page": 42,
          "pageStatique": 19
        },
        {
          "num": "1.6",
          "titre": "Pivot de Gauss",
          "page": 52,
          "pageStatique": 23
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 61,
          "pageStatique": 27
        }
      ]
    },
    "erreurs": [
      "Se tromper sur le nombre de termes : $\\sum_{k=p}^n1=n-p+1$, et $\\sum_{k=0}^n3=3(n+1)$.",
      "Changer d'indice sans changer les bornes, ou changer les bornes sans changer le terme général.",
      "Oublier le premier terme ou le cas $q=1$ dans une somme géométrique : $\\sum_{k=1}^nq^k=q\\,\\frac{1-q^n}{1-q}$.",
      "Croire que $\\sum$ est multiplicatif : $\\sum a_kb_k\\neq\\sum a_k\\sum b_k$.",
      "Sortir une constante d'un produit sans sa puissance : $\\prod_{k=1}^n2a_k=2^n\\prod a_k$.",
      "Écrire des bornes fixes dans une somme triangulaire $\\sum_{i\\leq j}$.",
      "Diviser par une expression du paramètre qui peut s'annuler dans un système."
    ],
    "flash": [
      {
        "q": "$\\sum_{k=0}^nk^2$ ?",
        "r": "$\\frac{n(n+1)(2n+1)}6$."
      },
      {
        "q": "$\\sum_{k=0}^nk^3$ ?",
        "r": "$\\left(\\frac{n(n+1)}2\\right)^2$."
      },
      {
        "q": "$\\sum_{k=p}^nq^k$ pour $q\\neq1$ ?",
        "r": "$q^p\\,\\frac{1-q^{n-p+1}}{1-q}$ : premier terme fois $\\frac{1-\\text{raison}^{\\text{nb de termes}}}{1-\\text{raison}}$."
      },
      {
        "q": "Télescopage ?",
        "r": "$\\sum_{k=p}^n(a_{k+1}-a_k)=a_{n+1}-a_p$."
      },
      {
        "q": "Décomposer $\\frac1{k(k+1)}$ ?",
        "r": "$\\frac1k-\\frac1{k+1}$."
      },
      {
        "q": "$1\\times3\\times\\cdots\\times(2n-1)$ ?",
        "r": "$\\frac{(2n)!}{2^nn!}$."
      },
      {
        "q": "Formule du binôme ?",
        "r": "$(a+b)^n=\\sum_{k=0}^n\\binom nka^kb^{n-k}$."
      },
      {
        "q": "$\\sum_{k=0}^nk\\binom nk$ ?",
        "r": "$n2^{n-1}$ (pion, ou dériver $(1+x)^n$)."
      },
      {
        "q": "Formule de Pascal ?",
        "r": "$\\binom nk+\\binom n{k+1}=\\binom{n+1}{k+1}$."
      },
      {
        "q": "Quand un système $2\\times2$ a-t-il une unique solution ?",
        "r": "Quand $ad-bc\\neq0$ (système de Cramer)."
      }
    ]
  },
  {
    "id": "suites",
    "num": "0.2",
    "bilan": {
      "doc": "bilan-suites",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Nombres réels et suites numériques",
    "accroche": "Bornes supérieures, partie entière, suites usuelles, limites, et surtout comment prouver qu'une suite a une limite (encadrement, limite monotone, suites adjacentes, suites récurrentes).",
    "statut": "complet",
    "td": {
      "doc": "td-suites",
      "corrections": "td-suites-corrections"
    },
    "prerequis": [
      "Calcul algébrique : sommes, inégalités, valeur absolue.",
      "Étude de fonctions, théorème des valeurs intermédiaires, raisonnement par récurrence.",
      "Nombres complexes : module, forme exponentielle (pour le §1.6)."
    ],
    "cours": {
      "doc": "livre-suites",
      "debut": 4,
      "fin": 21,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombres réels : bornes, partie entière",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Suites réelles : suites usuelles, bornes, variations",
          "page": 7
        },
        {
          "num": "1.3",
          "titre": "Limite d'une suite",
          "page": 10
        },
        {
          "num": "1.4",
          "titre": "Théorèmes d'existence d'une limite",
          "page": 13
        },
        {
          "num": "1.5",
          "titre": "Suites définies par récurrence ou implicitement",
          "page": 16
        },
        {
          "num": "1.6",
          "titre": "Suites complexes",
          "page": 19
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 20
        }
      ],
      "corriges": {
        "debut": 22,
        "fin": 25
      }
    },
    "fiche": {
      "doc": "fiche-suites",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombres réels : bornes, partie entière",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Suites réelles : suites usuelles, bornes, variations",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Limite d'une suite",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Théorèmes d'existence d'une limite",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Suites définies par récurrence ou implicitement",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Suites complexes",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-suites",
      "debut": 1,
      "fin": 99,
      "statique": {
        "doc": "presentation-suites-statique",
        "debut": 1,
        "fin": 41
      },
      "exercices": 6,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombres réels : bornes, partie entière",
          "page": 7,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Suites usuelles, bornes, variations",
          "page": 22,
          "pageStatique": 10
        },
        {
          "num": "1.3",
          "titre": "Limite d'une suite",
          "page": 41,
          "pageStatique": 17
        },
        {
          "num": "1.4",
          "titre": "Théorèmes d'existence d'une limite",
          "page": 59,
          "pageStatique": 24
        },
        {
          "num": "1.5",
          "titre": "Suites récurrentes et implicites",
          "page": 75,
          "pageStatique": 30
        },
        {
          "num": "1.6",
          "titre": "Suites complexes",
          "page": 93,
          "pageStatique": 38
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 97,
          "pageStatique": 40
        }
      ]
    },
    "erreurs": [
      "Calculer ou manipuler $\\lim u_n$ avant d'avoir prouvé que la limite existe.",
      "Croire qu'une suite croissante majorée par $M$ tend vers $M$ : elle converge vers une limite $\\ell\\leq M$.",
      "Garder une inégalité stricte à la limite : $u_n<1$ pour tout $n$ donne seulement $\\lim u_n\\leq1$.",
      "Traiter $1^\\infty$ comme $1$ : $\\left(1+\\frac1n\\right)^n\\to e$ ; toujours écrire $a_n^{b_n}=e^{b_n\\ln a_n}$.",
      "Déduire la monotonie de $(u_n)$ de celle de $f$ pour $u_{n+1}=f(u_n)$.",
      "Majorer par une expression qui dépend de $n$ (« $u_n\\leq n$ ») et conclure que la suite est majorée.",
      "Confondre borne supérieure et maximum : $\\sup\\,]0,1[=1$, mais $]0,1[$ n'a pas de maximum."
    ],
    "flash": [
      {
        "q": "Caractériser $M=\\sup A$ ?",
        "r": "$M$ majore $A$, et pour tout $\\varepsilon>0$ il existe $a\\in A$ avec $a>M-\\varepsilon$."
      },
      {
        "q": "Encadrement de $\\lfloor x\\rfloor$ ?",
        "r": "$\\lfloor x\\rfloor\\leq x<\\lfloor x\\rfloor+1$, soit $x-1<\\lfloor x\\rfloor\\leq x$."
      },
      {
        "q": "Étudier $u_{n+1}=qu_n+r$ ($q\\neq1$) ?",
        "r": "Point fixe $\\ell=\\frac r{1-q}$ ; $u_n-\\ell$ est géométrique : $u_n=\\ell+(u_0-\\ell)q^n$."
      },
      {
        "q": "Forme de $u_n$ si $u_{n+2}=bu_{n+1}+cu_n$ et $r^2=br+c$ a deux racines réelles distinctes ?",
        "r": "$u_n=\\lambda r_1^n+\\mu r_2^n$, avec $\\lambda,\\mu$ fixés par $u_0$ et $u_1$."
      },
      {
        "q": "Limite de $\\left(1+\\frac xn\\right)^n$ ?",
        "r": "$e^x$, en écrivant $\\exp\\left(n\\ln\\left(1+\\frac xn\\right)\\right)$."
      },
      {
        "q": "Théorème de la limite monotone ?",
        "r": "Croissante et majorée : converge ; croissante non majorée : tend vers $+\\infty$."
      },
      {
        "q": "Suites adjacentes ?",
        "r": "Une croissante, une décroissante, différence qui tend vers $0$ : même limite $\\ell$, et $u_n\\leq\\ell\\leq v_n$."
      },
      {
        "q": "Comment prouver qu'une suite n'a pas de limite ?",
        "r": "Trouver deux suites extraites de limites différentes (souvent $u_{2n}$ et $u_{2n+1}$)."
      },
      {
        "q": "Si $u_{n+1}=f(u_n)$ converge vers $\\ell$, que vaut $f(\\ell)$ ?",
        "r": "$f(\\ell)=\\ell$ si $f$ est continue en $\\ell$ : la limite est un point fixe."
      }
    ]
  },
  {
    "id": "limites",
    "num": "0.3",
    "bilan": {
      "doc": "bilan-limites",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Limites et continuité",
    "accroche": "Calculer une limite, montrer qu'il n'y en a pas, prolonger une fonction par continuité, puis les trois grands théorèmes : valeurs intermédiaires, bornes atteintes, bijection.",
    "statut": "complet",
    "td": {
      "doc": "td-limites",
      "corrections": "td-limites-corrections"
    },
    "prerequis": [
      "Nombres réels et suites (chapitre 0.2) : limites de suites.",
      "Fonctions usuelles et leurs limites aux bornes.",
      "Croissances comparées."
    ],
    "cours": {
      "doc": "livre-limites",
      "debut": 4,
      "fin": 10,
      "sections": [
        {
          "num": "1.1",
          "titre": "Limite d'une fonction : définitions",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Propriétés et règles de calcul",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Théorèmes d'existence de limite",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Continuité en un point, prolongement",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Valeurs intermédiaires et bornes atteintes",
          "page": 8
        },
        {
          "num": "1.6",
          "titre": "Théorème de la bijection et fonctions réciproques",
          "page": 9
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 11,
        "fin": 12
      }
    },
    "fiche": {
      "doc": "fiche-limites",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Limite : définitions",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Propriétés et règles de calcul",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Théorèmes d'existence",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Continuité, prolongement",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "TVI et bornes atteintes",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Théorème de la bijection",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-limites",
      "debut": 1,
      "fin": 55,
      "statique": {
        "doc": "presentation-limites-statique",
        "debut": 1,
        "fin": 27
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Limite : définitions",
          "page": 6,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Propriétés et règles de calcul",
          "page": 9,
          "pageStatique": 6
        },
        {
          "num": "1.3",
          "titre": "Théorèmes d'existence",
          "page": 23,
          "pageStatique": 12
        },
        {
          "num": "1.4",
          "titre": "Continuité, prolongement",
          "page": 27,
          "pageStatique": 14
        },
        {
          "num": "1.5",
          "titre": "TVI et bornes atteintes",
          "page": 36,
          "pageStatique": 18
        },
        {
          "num": "1.6",
          "titre": "Théorème de la bijection",
          "page": 45,
          "pageStatique": 22
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 53,
          "pageStatique": 26
        }
      ]
    },
    "erreurs": [
      "Garder une inégalité stricte en passant à la limite : $e^{-x}>0$ mais sa limite en $+\\infty$ est $0$.",
      "Conclure à une limite avec un encadrement dont les deux bornes ont des limites différentes.",
      "Multiplier une inégalité par un nombre négatif sans en changer le sens.",
      "Pour une fonction par morceaux, ne regarder qu'un côté du point de raccord.",
      "Appliquer le théorème des bornes atteintes sur un intervalle qui n'est pas un segment.",
      "Oublier la continuité dans le TVI ou le théorème de la bijection, ou déduire l'unicité du TVI seul.",
      "Laisser une puissance $u^v$ sans l'écrire $e^{v\\ln u}$."
    ],
    "flash": [
      {
        "q": "Définition de $f(x)\\to\\ell$ en $a$ ?",
        "r": "$\\forall\\varepsilon>0,\\ \\exists\\eta>0,\\ |x-a|\\leq\\eta\\Rightarrow|f(x)-\\ell|\\leq\\varepsilon$."
      },
      {
        "q": "Comment montrer qu'une fonction n'a pas de limite en $a$ ?",
        "r": "Deux suites qui tendent vers $a$, dont les images ont des limites différentes."
      },
      {
        "q": "$\\lim_{x\\to0}\\frac{\\sin x}x$, $\\frac{\\ln(1+x)}x$, $\\frac{e^x-1}x$ ?",
        "r": "$1$ pour les trois."
      },
      {
        "q": "Quand peut-on prolonger $f$ par continuité en $a$ ?",
        "r": "Quand $f$ a une limite finie en $a$."
      },
      {
        "q": "Énoncé du TVI ?",
        "r": "$f$ continue sur un intervalle : tout réel entre $f(a)$ et $f(b)$ est atteint entre $a$ et $b$."
      },
      {
        "q": "Théorème des bornes atteintes ?",
        "r": "$f$ continue sur un segment est bornée et atteint son minimum et son maximum."
      },
      {
        "q": "Théorème de la bijection ?",
        "r": "$f$ continue strictement monotone sur un intervalle $I$ : bijection sur $f(I)$, réciproque continue de même monotonie."
      },
      {
        "q": "Intervalles de $\\arccos$ ?",
        "r": "$\\arccos:[-1,1]\\to[0,\\pi]$."
      }
    ]
  },
  {
    "id": "derivabilite",
    "num": "0.4",
    "bilan": {
      "doc": "bilan-derivabilite",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Dérivabilité",
    "accroche": "Nombre dérivé, théorème de Rolle et accroissements finis, signe de la dérivée et monotonie, suites récurrentes, fonctions de classe $\\mathcal C^n$ et formule de Leibniz.",
    "statut": "complet",
    "td": {
      "doc": "td-derivabilite",
      "corrections": "td-derivabilite-corrections"
    },
    "prerequis": [
      "Limites et continuité (chapitre 0.3).",
      "Dérivées des fonctions usuelles.",
      "Coefficients binomiaux (chapitre 0.1), récurrence."
    ],
    "cours": {
      "doc": "livre-derivabilite",
      "debut": 4,
      "fin": 10,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombre dérivé, fonction dérivée",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Opérations sur les fonctions dérivables",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Extremums et théorème de Rolle",
          "page": 5
        },
        {
          "num": "1.4",
          "titre": "Accroissements finis et monotonie",
          "page": 6
        },
        {
          "num": "1.5",
          "titre": "Application aux suites récurrentes",
          "page": 7
        },
        {
          "num": "1.6",
          "titre": "Fonctions de classe $\\mathcal C^n$",
          "page": 8
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 11,
        "fin": 12
      }
    },
    "fiche": {
      "doc": "fiche-derivabilite",
      "debut": 1,
      "fin": 1,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombre dérivé, fonction dérivée",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Opérations",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Extremums, Rolle",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Accroissements finis, monotonie",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Suites récurrentes",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Classe $\\mathcal C^n$, Leibniz",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 1
        }
      ]
    },
    "presentation": {
      "doc": "presentation-derivabilite",
      "debut": 1,
      "fin": 54,
      "statique": {
        "doc": "presentation-derivabilite-statique",
        "debut": 1,
        "fin": 27
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Nombre dérivé",
          "page": 6,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Opérations",
          "page": 14,
          "pageStatique": 8
        },
        {
          "num": "1.3",
          "titre": "Extremums, Rolle",
          "page": 19,
          "pageStatique": 10
        },
        {
          "num": "1.4",
          "titre": "Accroissements finis",
          "page": 27,
          "pageStatique": 14
        },
        {
          "num": "1.5",
          "titre": "Suites récurrentes",
          "page": 36,
          "pageStatique": 18
        },
        {
          "num": "1.6",
          "titre": "Classe $\\mathcal C^n$, Leibniz",
          "page": 44,
          "pageStatique": 22
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 52,
          "pageStatique": 26
        }
      ]
    },
    "erreurs": [
      "Dériver une fonction par morceaux au raccord avec les formules, au lieu du taux d'accroissement.",
      "Croire que $f'(a)=0$ implique un extremum ($x^3$ en $0$).",
      "Écrire $f'(a)=0$ pour un extremum situé au bord de l'intervalle.",
      "Appliquer le théorème de monotonie sur une réunion d'intervalles comme $\\R^*$.",
      "Utiliser l'IAF sur une suite sans avoir vérifié que l'intervalle est stable.",
      "Confondre dérivable et de classe $\\mathcal C^1$."
    ],
    "flash": [
      {
        "q": "Définition de $f'(a)$ ?",
        "r": "La limite finie de $\\frac{f(x)-f(a)}{x-a}$ quand $x\\to a$."
      },
      {
        "q": "Dérivée d'une réciproque ?",
        "r": "$(f^{-1})'(b)=\\frac1{f'(f^{-1}(b))}$, si ce dénominateur est non nul."
      },
      {
        "q": "Énoncé de Rolle ?",
        "r": "$f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ : il existe $c\\in\\,]a,b[$ avec $f'(c)=0$."
      },
      {
        "q": "Égalité des accroissements finis ?",
        "r": "$f(b)-f(a)=f'(c)(b-a)$ pour un $c\\in\\,]a,b[$."
      },
      {
        "q": "Inégalité des accroissements finis ?",
        "r": "$|f'|\\leq k$ sur un intervalle $\\Rightarrow|f(x)-f(y)|\\leq k|x-y|$."
      },
      {
        "q": "Les trois étapes pour $u_{n+1}=f(u_n)$ ?",
        "r": "Intervalle stable ; point fixe unique ; $|f'|\\leq k<1$, d'où $|u_n-\\ell|\\leq k^n|u_0-\\ell|$."
      },
      {
        "q": "Formule de Leibniz ?",
        "r": "$(fg)^{(n)}=\\sum_{k=0}^n\\binom nkf^{(k)}g^{(n-k)}$."
      },
      {
        "q": "$\\sin^{(n)}(x)$ ?",
        "r": "$\\sin\\left(x+n\\frac\\pi2\\right)$."
      }
    ]
  },
  {
    "id": "primitives",
    "num": "0.5",
    "bilan": {
      "doc": "bilan-primitives",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Primitives et équations différentielles",
    "accroche": "Primitives usuelles et composées, intégration par parties, changement de variable, fractions rationnelles, puis équations linéaires d'ordre 1 et d'ordre 2 à coefficients constants.",
    "statut": "complet",
    "td": {
      "doc": "td-primitives",
      "corrections": "td-primitives-corrections"
    },
    "prerequis": [
      "Dérivabilité (chapitre 0.4) : dérivées usuelles et composées.",
      "Nombres complexes, forme exponentielle.",
      "Discriminant d'un trinôme."
    ],
    "cours": {
      "doc": "livre-primitives",
      "debut": 4,
      "fin": 10,
      "sections": [
        {
          "num": "1.1",
          "titre": "Intégrale et primitives",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Primitives usuelles et composées",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Intégration par parties, changement de variable",
          "page": 5
        },
        {
          "num": "1.4",
          "titre": "Fractions rationnelles",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Équations linéaires du premier ordre",
          "page": 7
        },
        {
          "num": "1.6",
          "titre": "Équations du second ordre à coefficients constants",
          "page": 8
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 11,
        "fin": 12
      }
    },
    "fiche": {
      "doc": "fiche-primitives",
      "debut": 1,
      "fin": 1,
      "sections": [
        {
          "num": "1.1",
          "titre": "Intégrale et primitives",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Primitives usuelles et composées",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "IPP, changement de variable",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Fractions rationnelles",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Équations d'ordre 1",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Équations d'ordre 2",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 1
        }
      ]
    },
    "presentation": {
      "doc": "presentation-primitives",
      "debut": 1,
      "fin": 51,
      "statique": {
        "doc": "presentation-primitives-statique",
        "debut": 1,
        "fin": 26
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Intégrale et primitives",
          "page": 3,
          "pageStatique": 3
        },
        {
          "num": "1.2",
          "titre": "Usuelles et composées",
          "page": 7,
          "pageStatique": 5
        },
        {
          "num": "1.3",
          "titre": "IPP, changement de variable",
          "page": 15,
          "pageStatique": 9
        },
        {
          "num": "1.4",
          "titre": "Fractions rationnelles",
          "page": 29,
          "pageStatique": 15
        },
        {
          "num": "1.5",
          "titre": "Ordre 1",
          "page": 33,
          "pageStatique": 17
        },
        {
          "num": "1.6",
          "titre": "Ordre 2",
          "page": 41,
          "pageStatique": 21
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 49,
          "pageStatique": 25
        }
      ]
    },
    "erreurs": [
      "Donner une primitive sans préciser l'intervalle, ou écrire $\\ln t$ au lieu de $\\ln|t|$ sur $\\R_-^*$.",
      "Oublier de changer les bornes dans un changement de variable.",
      "Se tromper de constante multiplicative : $te^{t^2}\\to\\frac12e^{t^2}$.",
      "Résoudre une équation d'ordre 1 sans la normaliser, ou sur un intervalle où le coefficient de $y'$ s'annule.",
      "Chercher $y_p=Ke^{\\lambda t}$ quand $\\lambda$ est racine de l'équation caractéristique (résonance).",
      "Fixer les constantes avant d'avoir ajouté la solution particulière."
    ],
    "flash": [
      {
        "q": "Primitive de $\\frac{u'}{1+u^2}$ ?",
        "r": "$\\arctan u$."
      },
      {
        "q": "Primitive de $\\frac1{a^2+x^2}$ ?",
        "r": "$\\frac1a\\arctan\\frac xa$."
      },
      {
        "q": "Formule d'intégration par parties ?",
        "r": "$\\int_a^bu'v=[uv]_a^b-\\int_a^buv'$."
      },
      {
        "q": "Changement de variable $u=\\tan\\frac t2$ : $\\sin t$, $\\cos t$, $dt$ ?",
        "r": "$\\sin t=\\frac{2u}{1+u^2}$, $\\cos t=\\frac{1-u^2}{1+u^2}$, $dt=\\frac{2du}{1+u^2}$."
      },
      {
        "q": "Solutions de $y'+a(t)y=0$ ?",
        "r": "$Ce^{-A(t)}$, avec $A$ primitive de $a$."
      },
      {
        "q": "Variation de la constante pour $y'+ay=b$ ?",
        "r": "$y_p=C(t)e^{-A}$ avec $C'=be^{A}$."
      },
      {
        "q": "Solutions de $ay''+by'+cy=0$ si les racines sont $\\alpha\\pm i\\omega$ ?",
        "r": "$e^{\\alpha t}(\\lambda\\cos\\omega t+\\mu\\sin\\omega t)$."
      },
      {
        "q": "Solution particulière pour $Ke^{\\lambda t}$, $\\lambda$ racine simple ?",
        "r": "$\\frac K{P'(\\lambda)}te^{\\lambda t}$."
      }
    ]
  },
  {
    "id": "dl",
    "num": "0.6",
    "bilan": {
      "doc": "bilan-dl",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Relations de comparaison et développements limités",
    "accroche": "Petits o, équivalents, développements limités. Savoir à quelle vitesse une fonction tend vers sa limite : l'outil des limites, des séries, des séries entières et des intégrales généralisées.",
    "statut": "complet",
    "td": {
      "doc": "td-dl",
      "corrections": "td-dl-corrections"
    },
    "prerequis": [
      "Limites usuelles, croissances comparées.",
      "Dérivées, formule de Taylor, primitives des fonctions usuelles.",
      "Nombres réels et suites (chapitre 0.2) : limites, forme exponentielle."
    ],
    "cours": {
      "doc": "livre-dl",
      "debut": 4,
      "fin": 13,
      "sections": [
        {
          "num": "1.1",
          "titre": "Petits o et grands O",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Équivalents",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Développements limités : définition",
          "page": 7
        },
        {
          "num": "1.4",
          "titre": "Opérations et formule de Taylor-Young",
          "page": 8
        },
        {
          "num": "1.5",
          "titre": "Développements limités usuels",
          "page": 10
        },
        {
          "num": "1.6",
          "titre": "Applications",
          "page": 10
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 12
        }
      ],
      "corriges": {
        "debut": 14,
        "fin": 15
      }
    },
    "fiche": {
      "doc": "fiche-dl",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Petits o et grands O",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Équivalents",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Développements limités : définition",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Opérations, Taylor-Young",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "DL usuels",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Applications",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-dl",
      "debut": 1,
      "fin": 65,
      "statique": {
        "doc": "presentation-dl-statique",
        "debut": 1,
        "fin": 30
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Petits o et grands O",
          "page": 6,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Équivalents",
          "page": 17,
          "pageStatique": 9
        },
        {
          "num": "1.3",
          "titre": "DL : définition",
          "page": 28,
          "pageStatique": 14
        },
        {
          "num": "1.4",
          "titre": "Opérations et Taylor-Young",
          "page": 33,
          "pageStatique": 16
        },
        {
          "num": "1.5",
          "titre": "DL usuels",
          "page": 46,
          "pageStatique": 21
        },
        {
          "num": "1.6",
          "titre": "Applications",
          "page": 49,
          "pageStatique": 23
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 63,
          "pageStatique": 29
        }
      ]
    },
    "erreurs": [
      "Ajouter ou soustraire des équivalents : $\\sh x-\\sin x\\sim x-x=0$ est faux ; quand les termes se compensent, on passe au DL.",
      "Écrire « $f\\sim0$ » : un équivalent n'est jamais $0$.",
      "Composer des équivalents : $x+1\\sim x$ mais $e^{x+1}\\not\\sim e^x$.",
      "Oublier le $o(x^n)$, ou ne pas tronquer un produit à l'ordre voulu.",
      "Utiliser un équivalent usuel en $0$ pour une quantité qui ne tend pas vers $0$ : $\\sin u\\sim u$ exige $u\\to0$.",
      "Traiter $1^\\infty$ comme $1$ : écrire $u^v=e^{v\\ln u}$.",
      "Croire qu'un $\\mathrm{DL}_2$ donne une dérivée seconde : seul le $\\mathrm{DL}_1$ équivaut à la dérivabilité."
    ],
    "flash": [
      {
        "q": "Définition de $f=o(g)$ en $a$ ?",
        "r": "$\\frac fg\\to0$ en $a$ (pour $g$ non nulle près de $a$)."
      },
      {
        "q": "Équivalent de $1-\\cos x$ en $0$ ?",
        "r": "$\\frac{x^2}2$."
      },
      {
        "q": "Équivalent de $(1+x)^\\alpha-1$ en $0$ ?",
        "r": "$\\alpha x$."
      },
      {
        "q": "DL de $\\ln(1+x)$ à l'ordre $3$ ?",
        "r": "$x-\\frac{x^2}2+\\frac{x^3}3+o(x^3)$."
      },
      {
        "q": "DL de $\\sqrt{1+x}$ à l'ordre $2$ ?",
        "r": "$1+\\frac x2-\\frac{x^2}8+o(x^2)$."
      },
      {
        "q": "DL de $\\tan x$ à l'ordre $5$ ?",
        "r": "$x+\\frac{x^3}3+\\frac{2x^5}{15}+o(x^5)$."
      },
      {
        "q": "Comment obtenir le DL de $\\arctan$ ?",
        "r": "Primitiver $\\frac1{1+x^2}=1-x^2+x^4+o(x^4)$ et ajouter $\\arctan0=0$."
      },
      {
        "q": "Que dit le $\\mathrm{DL}_1$ en $0$ ?",
        "r": "$f$ dérivable en $0$, $a_0=f(0)$, $a_1=f'(0)$ ; tangente $y=a_0+a_1x$."
      },
      {
        "q": "Position par rapport à la tangente ?",
        "r": "Signe du premier terme non nul de degré $p\\geq2$ : $p$ pair, la courbe reste d'un côté ; $p$ impair, elle traverse."
      }
    ]
  },
  {
    "id": "complexes",
    "num": "0.7",
    "bilan": {
      "doc": "bilan-complexes",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Nombres complexes et trigonométrie",
    "accroche": "Formules de trigonométrie, module, forme trigonométrique, racines de l'unité. Multiplier par $e^{i\\theta}$, c'est tourner : l'outil des équations différentielles, de la réduction et des séries entières.",
    "statut": "complet",
    "td": {
      "doc": "td-complexes",
      "corrections": "td-complexes-corrections"
    },
    "prerequis": [
      "Cercle trigonométrique, valeurs remarquables de $\\cos$ et $\\sin$.",
      "Calculs algébriques (chapitre 0.1) : somme géométrique, binôme de Newton.",
      "Équation du second degré à coefficients réels."
    ],
    "cours": {
      "doc": "livre-complexes",
      "debut": 4,
      "fin": 14,
      "sections": [
        {
          "num": "1.1",
          "titre": "Trigonométrie",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Forme algébrique, conjugué, module",
          "page": 6
        },
        {
          "num": "1.3",
          "titre": "Exponentielle $e^{i\\theta}$, forme trigonométrique",
          "page": 8
        },
        {
          "num": "1.4",
          "titre": "Trigonométrie par les complexes",
          "page": 9
        },
        {
          "num": "1.5",
          "titre": "Équations : second degré, racines $n$-ièmes",
          "page": 11
        },
        {
          "num": "1.6",
          "titre": "Exponentielle complexe et géométrie",
          "page": 12
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 13
        }
      ],
      "corriges": {
        "debut": 15,
        "fin": 16
      }
    },
    "fiche": {
      "doc": "fiche-complexes",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Trigonométrie",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Forme algébrique, conjugué, module",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Exponentielle $e^{i\\theta}$, forme trigonométrique",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Trigonométrie par les complexes",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Équations : second degré, racines $n$-ièmes",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Exponentielle complexe et géométrie",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-complexes",
      "debut": 1,
      "fin": 60,
      "statique": {
        "doc": "presentation-complexes-statique",
        "debut": 1,
        "fin": 30
      },
      "exercices": 6,
      "sections": [
        {
          "num": "1.1",
          "titre": "Trigonométrie",
          "page": 6,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Forme algébrique, module",
          "page": 14,
          "pageStatique": 8
        },
        {
          "num": "1.3",
          "titre": "Forme trigonométrique",
          "page": 22,
          "pageStatique": 12
        },
        {
          "num": "1.4",
          "titre": "Linéariser, sommer",
          "page": 33,
          "pageStatique": 17
        },
        {
          "num": "1.5",
          "titre": "Équations",
          "page": 41,
          "pageStatique": 21
        },
        {
          "num": "1.6",
          "titre": "Géométrie",
          "page": 49,
          "pageStatique": 25
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 58,
          "pageStatique": 29
        }
      ]
    },
    "erreurs": [
      "Écrire $z=re^{i\\theta}$ avec $r<0$ : le module est toujours positif, le signe passe dans l'argument ($-2e^{i\\alpha}=2e^{i(\\alpha+\\pi)}$).",
      "Résoudre $\\cos u=\\cos v$ par $u\\equiv v$ seulement : il manque la famille $u\\equiv-v\\ [2\\pi]$.",
      "Croire que $|z+z'|=|z|+|z'|$ : seule l'inégalité triangulaire est vraie.",
      "Comparer deux complexes (« $z\\leq z'$ ») ou écrire $\\sqrt z$ pour $z$ complexe : il n'y a pas d'ordre dans $\\C$.",
      "Diviser par $\\cos x$ ou par $z+1$ sans vérifier qu'ils sont non nuls : on factorise.",
      "Pour $z^n=a$, ne donner qu'une solution : il y en a $n$, obtenues en multipliant par les racines $n$-ièmes de l'unité.",
      "Oublier que l'argument n'est défini que modulo $2\\pi$, et qu'en divisant $2x\\equiv\\alpha\\ [2\\pi]$ par $2$ on obtient $x$ modulo $\\pi$."
    ],
    "flash": [
      {
        "q": "$\\cos(a+b)$ et $\\sin(a+b)$ ?",
        "r": "$\\cos a\\cos b-\\sin a\\sin b$ et $\\sin a\\cos b+\\cos a\\sin b$."
      },
      {
        "q": "Solutions de $\\cos u=\\cos v$ ?",
        "r": "$u\\equiv v$ ou $u\\equiv-v\\ [2\\pi]$."
      },
      {
        "q": "Comment écrire $\\frac1{a+ib}$ sous forme algébrique ?",
        "r": "Multiplier par le conjugué : $\\frac{a-ib}{a^2+b^2}$."
      },
      {
        "q": "Formules d'Euler ?",
        "r": "$\\cos\\theta=\\frac{e^{i\\theta}+e^{-i\\theta}}2$, $\\sin\\theta=\\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$."
      },
      {
        "q": "Factoriser $1+e^{i\\theta}$ ?",
        "r": "Angle moitié : $2\\cos\\frac\\theta2\\,e^{i\\theta/2}$."
      },
      {
        "q": "$a\\cos t+b\\sin t$ en un seul cosinus ?",
        "r": "$R\\cos(t-\\varphi)$ où $a+ib=Re^{i\\varphi}$."
      },
      {
        "q": "Racines $n$-ièmes de l'unité ?",
        "r": "$e^{2ik\\pi/n}$, $0\\leq k\\leq n-1$ ; leur somme est nulle pour $n\\geq2$."
      },
      {
        "q": "Propriétés de $j=e^{2i\\pi/3}$ ?",
        "r": "$j^3=1$, $1+j+j^2=0$, $\\bar j=j^2$."
      },
      {
        "q": "Solutions de $e^z=re^{i\\theta}$ ($r>0$) ?",
        "r": "$z=\\ln r+i(\\theta+2k\\pi)$, $k\\in\\Z$."
      },
      {
        "q": "$A$, $B$, $C$ alignés en termes d'affixes ?",
        "r": "$\\frac{c-a}{b-a}\\in\\R$ (et imaginaire pur pour $(AB)\\perp(AC)$)."
      }
    ]
  },
  {
    "id": "denombrement",
    "num": "0.8",
    "bilan": {
      "doc": "bilan-denombrement",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Dénombrement",
    "accroche": "Cardinal, réunion, produit, listes, parties, permutations, combinaisons. Décrire un résultat, puis additionner les cas disjoints et multiplier les choix successifs : la base de tout calcul de probabilité.",
    "statut": "complet",
    "td": {
      "doc": "td-denombrement",
      "corrections": "td-denombrement-corrections"
    },
    "prerequis": [
      "Calculs algébriques (chapitre 0.1) : symbole somme, factorielle, coefficients binomiaux, binôme de Newton.",
      "Applications injectives, surjectives, bijectives."
    ],
    "cours": {
      "doc": "livre-denombrement",
      "debut": 4,
      "fin": 12,
      "sections": [
        {
          "num": "1.1",
          "titre": "Ensembles finis et cardinal",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Opérations sur les cardinaux",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Applications, parties, listes",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Listes d'éléments distincts, permutations",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Combinaisons",
          "page": 9
        },
        {
          "num": "1.6",
          "titre": "Modéliser un tirage, probabilité uniforme",
          "page": 10
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 11
        }
      ],
      "corriges": {
        "debut": 13,
        "fin": 14
      }
    },
    "fiche": {
      "doc": "fiche-denombrement",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Ensembles finis et cardinal",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Opérations sur les cardinaux",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Applications, parties, listes",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Listes d'éléments distincts, permutations",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Combinaisons",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Modéliser un tirage, probabilité uniforme",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-denombrement",
      "debut": 1,
      "fin": 58,
      "statique": {
        "doc": "presentation-denombrement-statique",
        "debut": 1,
        "fin": 29
      },
      "exercices": 6,
      "sections": [
        {
          "num": "1.1",
          "titre": "Cardinal",
          "page": 6,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Additionner, multiplier",
          "page": 14,
          "pageStatique": 8
        },
        {
          "num": "1.3",
          "titre": "Listes, parties",
          "page": 23,
          "pageStatique": 12
        },
        {
          "num": "1.4",
          "titre": "Permutations",
          "page": 32,
          "pageStatique": 16
        },
        {
          "num": "1.5",
          "titre": "Combinaisons",
          "page": 41,
          "pageStatique": 20
        },
        {
          "num": "1.6",
          "titre": "Tirages",
          "page": 49,
          "pageStatique": 24
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 56,
          "pageStatique": 28
        }
      ]
    },
    "erreurs": [
      "Compter les cas favorables avec des listes et les cas possibles avec des parties : il faut le même modèle en haut et en bas.",
      "Compter « au moins un as » en choisissant un as puis $4$ cartes quelconques : les mains à plusieurs as sont comptées plusieurs fois ; passer au complémentaire.",
      "Additionner des cas qui ne sont pas disjoints : $\\Card(A\\cup B)=\\Card A+\\Card B-\\Card(A\\cap B)$.",
      "Confondre $n^p$ (avec répétition) et $\\frac{n!}{(n-p)!}$ (sans répétition), ou $n^p$ et $p^n$ pour les applications.",
      "Oublier de diviser par les répétitions (anagrammes) ou par le nombre d'ordres (groupes non numérotés).",
      "Écrire $\\Card\\ient pn=n-p$ au lieu de $n-p+1$.",
      "Multiplier alors que le nombre de choix à une étape dépend des choix précédents."
    ],
    "flash": [
      {
        "q": "Nombre de parties d'un ensemble à $n$ éléments ?",
        "r": "$2^n$ : pour chaque élément, dedans ou dehors."
      },
      {
        "q": "Nombre d'applications de $E$ ($p$ éléments) dans $F$ ($n$ éléments) ?",
        "r": "$n^p$ ; dont $\\frac{n!}{(n-p)!}$ injectives."
      },
      {
        "q": "$\\Card(A\\cup B)$ ?",
        "r": "$\\Card A+\\Card B-\\Card(A\\cap B)$."
      },
      {
        "q": "Si $\\Card E=\\Card F$ et $f:E\\to F$ injective ?",
        "r": "Alors $f$ est bijective (et de même si $f$ est surjective)."
      },
      {
        "q": "Tirage successif sans remise de $p$ objets parmi $n$ ?",
        "r": "$\\frac{n!}{(n-p)!}$ résultats (l'ordre compte)."
      },
      {
        "q": "Tirage simultané de $p$ objets parmi $n$ ?",
        "r": "$\\binom np$ résultats (l'ordre ne compte pas)."
      },
      {
        "q": "Anagrammes de \\textsf{BANANE} ?",
        "r": "$\\frac{6!}{2!\\,2!}=180$."
      },
      {
        "q": "Preuve combinatoire de Pascal ?",
        "r": "Fixer $a$ : les parties à $p$ éléments qui contiennent $a$ ($\\binom{n-1}{p-1}$) ou non ($\\binom{n-1}p$)."
      },
      {
        "q": "Exactement $k$ boules d'un type ($a$ boules) parmi $p$ tirées dans $a+b$ ?",
        "r": "$\\binom ak\\binom b{p-k}$."
      },
      {
        "q": "Principe des tiroirs ?",
        "r": "$m$ objets dans $n<m$ tiroirs : un tiroir en contient au moins deux."
      }
    ]
  },
  {
    "id": "al",
    "num": 1,
    "bilan": {
      "doc": "bilan-al",
      "corrige": 2,
      "duree": 13
    },
    "titre": "Algèbre linéaire",
    "accroche": "Les outils de première année (bases, dimension, rang, matrices, changement de base), puis découper un espace en morceaux simples et lire ce découpage sur une matrice : sommes directes, projecteurs, hyperplans, trace, sous-espaces stables.",
    "statut": "complet",
    "td": {
      "doc": "td-al",
      "corrections": "td-al-corrections"
    },
    "prerequis": [
      "Algèbre linéaire de première année : tout le programme de PTSI est rappelé au §1.1 (énoncés R.1 à R.23, avec méthodes et exercices)."
    ],
    "cours": {
      "doc": "livre-al",
      "sections": [
        {
          "num": "1.1",
          "titre": "Rappels de première année",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Produit et somme de sous-espaces ; projecteurs",
          "page": 11
        },
        {
          "num": "1.3",
          "titre": "Hyperplans et systèmes linéaires",
          "page": 13
        },
        {
          "num": "1.4",
          "titre": "Trace",
          "page": 14
        },
        {
          "num": "1.5",
          "titre": "Sous-espaces stables",
          "page": 15
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 16
        }
      ],
      "debut": 4,
      "fin": 17,
      "corriges": {
        "debut": 18,
        "fin": 21
      }
    },
    "fiche": {
      "doc": "fiche-al",
      "sections": [
        {
          "num": "1.1",
          "titre": "Rappels de première année",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Produit et somme de sous-espaces ; projecteurs",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Hyperplans et systèmes linéaires",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Trace",
          "page": 2
        },
        {
          "num": "1.5",
          "titre": "Sous-espaces stables",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ],
      "debut": 1,
      "fin": 2
    },
    "presentation": {
      "doc": "presentation-al",
      "statique": {
        "doc": "presentation-al-statique",
        "debut": 1,
        "fin": 36
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Espaces, applications linéaires, matrices",
          "page": 7,
          "pageStatique": 6
        },
        {
          "num": "1.2",
          "titre": "Produit, somme directe, projecteurs",
          "page": 23,
          "pageStatique": 14
        },
        {
          "num": "1.3",
          "titre": "Hyperplans et systèmes",
          "page": 33,
          "pageStatique": 19
        },
        {
          "num": "1.4",
          "titre": "Trace",
          "page": 37,
          "pageStatique": 22
        },
        {
          "num": "1.5",
          "titre": "Sous-espaces stables",
          "page": 46,
          "pageStatique": 26
        },
        {
          "num": "1.6",
          "titre": "Synthèse",
          "page": 55,
          "pageStatique": 31
        }
      ],
      "debut": 1,
      "fin": 63
    },
    "erreurs": [
      "Conclure qu'une somme de trois sous-espaces est directe parce que les intersections deux à deux sont nulles.",
      "Affirmer $E=F\\oplus G$ après avoir seulement vérifié $F\\cap G=\\{0\\}$, sans la condition sur les dimensions.",
      "Écrire la matrice de passage avec les anciens vecteurs exprimés dans la nouvelle base, ou utiliser $PAP^{-1}$ au lieu de $P^{-1}AP$.",
      "Croire que $\\mathrm{Ker}\\,f$ et $\\mathrm{Im}\\,f$ sont toujours supplémentaires : faux dès que $f\\circ f=0$ avec $f\\neq0$.",
      "Pour une projection sur $F$ parallèlement à $G$, chercher la composante sur $F$ au lieu de la composante sur $G$ (plus simple).",
      "Écrire $\\mathrm{tr}(AB)=\\mathrm{tr}(A)\\,\\mathrm{tr}(B)$, ou permuter librement trois matrices dans une trace."
    ],
    "flash": [
      {
        "q": "Énoncer le théorème du rang.",
        "r": "Si $E$ est de dimension finie et $u\\in\\mathcal L(E,F)$ : $\\dim\\mathrm{Ker}\\,u+\\mathrm{rg}\\,u=\\dim E$."
      },
      {
        "q": "Comment montrer que $E=F\\oplus G$ en dimension finie ?",
        "r": "$F\\cap G=\\{0\\}$ et $\\dim F+\\dim G=\\dim E$ (deux conditions parmi trois)."
      },
      {
        "q": "Quand une somme $F_1+\\dots+F_p$ est-elle directe ?",
        "r": "Si $x_1+\\dots+x_p=0$ avec $x_i\\in F_i$ impose $x_1=\\dots=x_p=0$."
      },
      {
        "q": "Comment reconnaître un projecteur ? une symétrie ?",
        "r": "$p\\circ p=p$ : projection sur $\\mathrm{Im}\\,p$ parallèlement à $\\mathrm{Ker}\\,p$ ; $s\\circ s=\\mathrm{Id}$."
      },
      {
        "q": "Qu'est-ce qu'un hyperplan en dimension $n$ ?",
        "r": "Le noyau d'une forme linéaire non nulle : un sous-espace de dimension $n-1$, défini par une équation."
      },
      {
        "q": "Que vaut la trace d'un projecteur ?",
        "r": "Son rang : dans une base adaptée, sa matrice est $\\mathrm{diag}(I_r,0)$."
      },
      {
        "q": "Comment lire sur une matrice qu'un sous-espace est stable ?",
        "r": "Dans une base adaptée à $F$, la matrice est triangulaire par blocs $\\begin{pmatrix}A&B\\\\0&C\\end{pmatrix}$."
      }
    ]
  },
  {
    "id": "determinants",
    "num": 2,
    "bilan": {
      "doc": "bilan-determinants",
      "corrige": 2,
      "duree": 13
    },
    "titre": "Déterminants",
    "accroche": "Une famille de n vecteurs est-elle une base ? Le déterminant répond par un nombre : un volume orienté, nul exactement quand les vecteurs sont liés.",
    "statut": "complet",
    "td": {
      "doc": "td-determinants",
      "corrections": "td-determinants-corrections"
    },
    "prerequis": [
      "Calcul matriciel : produit, transposée, inverse d'une matrice 2×2.",
      "Familles libres, bases, dimension ; matrice d'un endomorphisme dans une base.",
      "Produit vectoriel et produit scalaire dans l'espace (pour la géométrie).",
      "Suites récurrentes linéaires d'ordre 2 (rappelées dans la fiche §1.6)."
    ],
    "cours": {
      "doc": "livre-det",
      "debut": 4,
      "fin": 13,
      "sections": [
        {
          "num": "1.1",
          "titre": "Dimensions 2 et 3 : aire et volume orientés",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Le déterminant d'ordre n : définition, règles de calcul",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Propriétés globales : produit, inverse, endomorphismes",
          "page": 7
        },
        {
          "num": "1.4",
          "titre": "Géométrie : alignement, coplanarité, distances",
          "page": 9
        },
        {
          "num": "1.5",
          "titre": "Techniques de calcul d'ordre n",
          "page": 10
        }
      ],
      "corriges": {
        "debut": 14,
        "fin": 23
      }
    },
    "fiche": {
      "doc": "fiche-determinants",
      "debut": 1,
      "fin": 3,
      "sections": [
        {
          "num": "1.1",
          "titre": "Dimensions 2 et 3",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Définition et règles de calcul",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Propriétés globales, endomorphismes",
          "page": 2
        },
        {
          "num": "1.4",
          "titre": "Géométrie",
          "page": 2
        },
        {
          "num": "1.5",
          "titre": "Techniques d'ordre n",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode pour quel déterminant ? Synthèse",
          "page": 3
        }
      ]
    },
    "presentation": {
      "doc": "presentation-det",
      "debut": 1,
      "fin": 127,
      "statique": {
        "doc": "presentation-det-statique",
        "debut": 1,
        "fin": 56
      },
      "exercices": 4,
      "sections": [
        {
          "num": "1.1",
          "titre": "Dimensions 2 et 3",
          "page": 5,
          "pageStatique": 5
        },
        {
          "num": "1.2",
          "titre": "Définition et règles de calcul",
          "page": 20,
          "pageStatique": 11
        },
        {
          "num": "1.3",
          "titre": "Propriétés globales, endomorphismes",
          "page": 47,
          "pageStatique": 23
        },
        {
          "num": "1.4",
          "titre": "Géométrie",
          "page": 70,
          "pageStatique": 32
        },
        {
          "num": "1.5",
          "titre": "Quelle méthode pour quel déterminant ?",
          "page": 82,
          "pageStatique": 38
        },
        {
          "num": "1.6",
          "titre": "Techniques d'ordre n",
          "page": 84,
          "pageStatique": 40
        }
      ]
    },
    "erreurs": [
      "Écrire $\\det(A+B)=\\det A+\\det B$ ou $\\det(\\lambda A)=\\lambda\\det A$ : c'est $\\lambda^n\\det A$.",
      "Faire $C_i\\leftarrow 2C_i+C_j$ en croyant le déterminant inchangé : il est multiplié par $2$.",
      "Enchaîner des opérations en oubliant que chacune agit sur la matrice déjà modifiée.",
      "Oublier le signe $(-1)^{i+j}$ du développement, en particulier sur l'anti-diagonale (déterminants en X).",
      "Développer brutalement un déterminant à paramètre au lieu de sortir les facteurs dès qu'ils apparaissent.",
      "Calculer le déterminant d'un endomorphisme géométrique dans la base canonique au lieu d'une base adaptée.",
      "Polynôme en $x$ : oublier la racine supplémentaire quand une puissance manque, ou le cas des racines non distinctes."
    ],
    "flash": [
      {
        "q": "Que vaut $\\det(-A)$ pour $A\\in\\mathcal M_5(\\R)$ ?",
        "r": "$(-1)^5\\det A=-\\det A$ : on sort $-1$ de chacune des 5 colonnes."
      },
      {
        "q": "Pourquoi une matrice à deux colonnes égales a-t-elle un déterminant nul ?",
        "r": "Échanger ces deux colonnes ne change pas la matrice mais change le signe (antisymétrie) : $\\det A=-\\det A$."
      },
      {
        "q": "Le déterminant d'ordre $n$ à diagonale $a$ et autres coefficients $b$ ?",
        "r": "$D_n(a,b)=\\big(a+(n-1)b\\big)(a-b)^{n-1}$ (somme constante sur les lignes)."
      },
      {
        "q": "Tridiagonal (diagonale $a$, sur-diagonale $b$, sous-diagonale $c$) : quelle récurrence ?",
        "r": "$T_n=aT_{n-1}-bc\\,T_{n-2}$ ; seul le produit $bc$ compte."
      },
      {
        "q": "$\\det$ d'une symétrie $s$ de $\\R^3$ par rapport à un plan ?",
        "r": "$-1$ : dans une base adaptée, $\\mathrm{Mat}\\,s=\\mathrm{diag}(1,1,-1)$."
      },
      {
        "q": "$A\\in\\mathcal M_n(\\R)$ vérifie $A^2=-I_n$. Que dire de $n$ ?",
        "r": "$(\\det A)^2=(-1)^n\\geq0$ donc $n$ est pair."
      }
    ]
  },
  {
    "id": "red",
    "num": 3,
    "bilan": {
      "doc": "bilan-red",
      "corrige": 2,
      "duree": 15
    },
    "titre": "Réduction",
    "accroche": "Choisir la base où la matrice d'un endomorphisme est la plus simple : éléments propres, polynôme caractéristique, diagonalisation, puissances et suites, trigonalisation.",
    "statut": "complet",
    "td": {
      "doc": "td-red",
      "corrections": "td-red-corrections"
    },
    "prerequis": [
      "Le chapitre Algèbre linéaire : sommes directes, sous-espaces stables, trace, changement de base.",
      "Le chapitre Déterminants (calcul par opérations élémentaires).",
      "Polynômes : racines, multiplicité, factorisation."
    ],
    "cours": {
      "doc": "livre-red",
      "debut": 4,
      "fin": 14,
      "sections": [
        {
          "num": "1.1",
          "titre": "Éléments propres",
          "page": 5
        },
        {
          "num": "1.2",
          "titre": "Polynôme caractéristique",
          "page": 6
        },
        {
          "num": "1.3",
          "titre": "Diagonalisation",
          "page": 8
        },
        {
          "num": "1.4",
          "titre": "Applications de la diagonalisation",
          "page": 11
        },
        {
          "num": "1.5",
          "titre": "Trigonalisation",
          "page": 12
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 13
        }
      ],
      "corriges": {
        "debut": 15,
        "fin": 17
      }
    },
    "fiche": {
      "doc": "fiche-red",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Éléments propres",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Polynôme caractéristique",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Diagonalisation",
          "page": 2
        },
        {
          "num": "1.4",
          "titre": "Applications",
          "page": 2
        },
        {
          "num": "1.5",
          "titre": "Trigonalisation",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-red",
      "debut": 1,
      "fin": 67,
      "statique": {
        "doc": "presentation-red-statique",
        "debut": 1,
        "fin": 35
      },
      "exercices": 6,
      "sections": [
        {
          "num": "1.1",
          "titre": "Éléments propres",
          "page": 8,
          "pageStatique": 6
        },
        {
          "num": "1.2",
          "titre": "Polynôme caractéristique",
          "page": 19,
          "pageStatique": 11
        },
        {
          "num": "1.3",
          "titre": "Diagonalisation",
          "page": 31,
          "pageStatique": 16
        },
        {
          "num": "1.4",
          "titre": "Applications",
          "page": 46,
          "pageStatique": 23
        },
        {
          "num": "1.5",
          "titre": "Trigonalisation",
          "page": 57,
          "pageStatique": 28
        },
        {
          "num": "1.6",
          "titre": "Synthèse",
          "page": 64,
          "pageStatique": 32
        }
      ]
    },
    "erreurs": [
      "Prendre un vecteur nul comme vecteur propre : un vecteur propre est non nul, même si $E_\\lambda$ contient $0$.",
      "Oublier de vérifier que $\\chi_A$ est scindé sur $\\mathbb R$ avant de diagonaliser (rotation).",
      "Croire qu'une valeur propre double empêche la diagonalisation : il faut comparer $\\dim E_\\lambda$ à la multiplicité.",
      "Développer $\\chi_A$ au lieu de le factoriser au fur et à mesure, puis ne plus savoir trouver les racines.",
      "Ranger les vecteurs propres en lignes dans $P$, ou dans un ordre différent de celui des valeurs propres dans $D$.",
      "Écrire $A=P^{-1}DP$ alors que les colonnes de $P$ sont des vecteurs propres : c'est $A=PDP^{-1}$."
    ],
    "flash": [
      {
        "q": "Polynôme caractéristique d'une matrice $2\\times2$ ?",
        "r": "$\\chi_A=x^2-\\mathrm{tr}(A)\\,x+\\det A$."
      },
      {
        "q": "Comment obtenir $\\dim E_\\lambda(A)$ rapidement ?",
        "r": "$\\dim E_\\lambda=n-\\mathrm{rg}(A-\\lambda I_n)$ (théorème du rang)."
      },
      {
        "q": "Une matrice $n\\times n$ a $n$ valeurs propres distinctes. Conclusion ?",
        "r": "Elle est diagonalisable, et chaque sous-espace propre est une droite."
      },
      {
        "q": "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ est-elle diagonalisable ?",
        "r": "Non : seule valeur propre $1$ ; diagonalisable, elle serait égale à $I_2$."
      },
      {
        "q": "Valeurs propres d'une matrice de rang $1$ ?",
        "r": "$0$, d'ordre au moins $n-1$, et $\\mathrm{tr}(A)$."
      },
      {
        "q": "Si $\\chi_A$ est scindé, que valent $\\mathrm{tr}A$ et $\\det A$ ?",
        "r": "La somme et le produit des valeurs propres, comptées avec multiplicité."
      },
      {
        "q": "$A=PDP^{-1}$ : que vaut $A^k$ ?",
        "r": "$A^k=PD^kP^{-1}$, $D^k$ diagonale des $\\lambda_i^k$."
      }
    ]
  },
  {
    "id": "ed",
    "num": 4,
    "bilan": {
      "doc": "bilan-ed",
      "corrige": 2,
      "duree": 15
    },
    "titre": "Équations différentielles",
    "programme": "PTSI",
    "accroche": "Une solution particulière, plus toutes les solutions sans second membre : premier ordre, second ordre à coefficients constants, théorème de Cauchy. Programme de première année (PTSI) ; les compléments de PT viendront ensuite.",
    "statut": "complet",
    "td": {
      "doc": "td-ed",
      "corrections": "td-ed-corrections"
    },
    "prerequis": [
      "Dérivation, primitives usuelles, intégration par parties.",
      "Nombres complexes, exponentielle complexe.",
      "Espaces vectoriels : sous-espace, dimension."
    ],
    "cours": {
      "doc": "livre-ed",
      "debut": 4,
      "fin": 9,
      "sections": [
        {
          "num": "1.1",
          "titre": "Vocabulaire et structure des solutions",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Équations du premier ordre",
          "page": 6
        },
        {
          "num": "1.3",
          "titre": "Second ordre à coefficients constants",
          "page": 7
        },
        {
          "num": "1.4",
          "titre": "Quelle méthode ? Synthèse",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 10,
        "fin": 11
      }
    },
    "fiche": {
      "doc": "fiche-ed",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Structure et théorème de Cauchy",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Premier ordre",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Second ordre à coefficients constants",
          "page": 2
        },
        {
          "num": "1.4",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-ed",
      "debut": 1,
      "fin": 56,
      "statique": {
        "doc": "presentation-ed-statique",
        "debut": 1,
        "fin": 30
      },
      "exercices": 4,
      "sections": [
        {
          "num": "1.1",
          "titre": "Structure, théorème de Cauchy",
          "page": 5,
          "pageStatique": 5
        },
        {
          "num": "1.2",
          "titre": "Premier ordre",
          "page": 20,
          "pageStatique": 12
        },
        {
          "num": "1.3",
          "titre": "Second ordre, coefficients constants",
          "page": 36,
          "pageStatique": 19
        },
        {
          "num": "1.4",
          "titre": "Quelle méthode ? Synthèse",
          "page": 53,
          "pageStatique": 27
        }
      ]
    },
    "erreurs": [
      "Prendre une primitive de $a$ sans avoir normalisé l'équation (diviser par le coefficient de $y'$), ou se tromper de signe dans $Ke^{-A(t)}$.",
      "Chercher une solution particulière $Ce^{mt}$ alors que $m$ est racine de l'équation caractéristique (résonance) : le degré de $Q$ augmente de la multiplicité.",
      "Second membre en $\\sin(\\omega t)$ : prendre la partie réelle au lieu de la partie imaginaire.",
      "Fixer les constantes avec les conditions initiales avant d'avoir ajouté la solution particulière.",
      "Diviser par un coefficient qui s'annule sans le signaler : on ne résout que sur un intervalle où il ne s'annule pas."
    ],
    "flash": [
      {
        "q": "Structure de l'ensemble des solutions de $y''+ay'+by=c(t)$ ($a,b$ constants, $c$ continue) ?",
        "r": "$S_E=y_p+S_H$, où $S_H$ est un plan vectoriel."
      },
      {
        "q": "Solutions de $y'+a(t)y=0$ sur un intervalle ?",
        "r": "$y=Ke^{-A(t)}$, $A$ primitive de $a$."
      },
      {
        "q": "Variation de la constante au premier ordre : que reste-t-il ?",
        "r": "Avec $y=\\lambda(t)e^{-A(t)}$ : $\\lambda'(t)=b(t)e^{A(t)}$."
      },
      {
        "q": "$y''-2y'+y=e^t$ : quelle forme pour $y_p$ ?",
        "r": "$1$ est racine double : $y=Q(t)e^t$ avec $Q''=1$, soit $y_p=\\frac{t^2}2e^t$."
      },
      {
        "q": "Solutions réelles de $y''+2y'+5y=0$ ?",
        "r": "$r=-1\\pm2i$ : $y=e^{-t}(A\\cos2t+B\\sin2t)$."
      },
      {
        "q": "Combien de conditions initiales pour un problème de Cauchy du second ordre ?",
        "r": "Deux : $y(t_0)$ et $y'(t_0)$."
      }
    ]
  },
  {
    "id": "courbes",
    "num": 5,
    "bilan": {
      "doc": "bilan-courbes",
      "corrige": 2,
      "duree": 15
    },
    "titre": "Courbes paramétrées planes",
    "accroche": "Décrire une courbe par un point mobile M(t) : tangentes, points stationnaires, branches infinies, inflexions, tracé complet.",
    "statut": "complet",
    "td": {
      "doc": "td-courbes",
      "corrections": "td-courbes-corrections"
    },
    "prerequis": [
      "Dérivation, limites et développements limités usuels (rappelés dans la fiche §2.1).",
      "Trigonométrie : formules d'addition, de duplication, angle moitié.",
      "Déterminant de deux vecteurs du plan (chapitre 1, §1.1).",
      "Équation d'une droite, distance d'un point à une droite."
    ],
    "cours": {
      "doc": "livre-courbes",
      "debut": 4,
      "fin": 14,
      "sections": [
        {
          "num": "2.1",
          "titre": "Représentation paramétrique, fonctions vectorielles",
          "page": 4
        },
        {
          "num": "2.2",
          "titre": "Tangente en un point régulier",
          "page": 5
        },
        {
          "num": "2.3",
          "titre": "Plan d'étude et réduction",
          "page": 6
        },
        {
          "num": "2.4",
          "titre": "Points stationnaires, étude locale, inflexions",
          "page": 7
        },
        {
          "num": "2.5",
          "titre": "Branches infinies, position",
          "page": 10
        },
        {
          "num": "2.6",
          "titre": "Intersections, points doubles ; synthèse",
          "page": 12
        },
        {
          "num": "2.7",
          "titre": "Fiche : réussir l'étude d'une courbe",
          "page": 13
        },
        {
          "num": "2.8",
          "titre": "Problème type devoir surveillé",
          "page": 14
        }
      ],
      "corriges": {
        "debut": 15,
        "fin": 27
      }
    },
    "fiche": {
      "doc": "fiche-courbes",
      "debut": 1,
      "fin": 3,
      "sections": [
        {
          "num": "2.1",
          "titre": "Fonctions vectorielles, outils de calcul",
          "page": 1
        },
        {
          "num": "2.2",
          "titre": "Tangente, pente",
          "page": 1
        },
        {
          "num": "2.3",
          "titre": "Plan d'étude, symétries, tracé",
          "page": 2
        },
        {
          "num": "2.4",
          "titre": "Points stationnaires, étude locale, inflexions",
          "page": 2
        },
        {
          "num": "2.5",
          "titre": "Branches infinies, positions",
          "page": 3
        },
        {
          "num": "2.6",
          "titre": "Intersections, points doubles",
          "page": 3
        },
        {
          "num": "2.7",
          "titre": "Réussir l'étude d'une courbe : synthèse",
          "page": 3
        }
      ]
    },
    "presentation": {
      "doc": "presentation-courbes",
      "debut": 1,
      "fin": 114,
      "statique": {
        "doc": "presentation-courbes-statique",
        "debut": 1,
        "fin": 51
      },
      "exercices": 4,
      "sections": [
        {
          "num": "2.1",
          "titre": "Fonctions vectorielles, outils de calcul",
          "page": 5,
          "pageStatique": 5
        },
        {
          "num": "2.2",
          "titre": "Tangente, pente",
          "page": 15,
          "pageStatique": 10
        },
        {
          "num": "2.3",
          "titre": "Plan d'étude, symétries, tracé",
          "page": 30,
          "pageStatique": 17
        },
        {
          "num": "2.4",
          "titre": "Points stationnaires, étude locale, inflexions",
          "page": 44,
          "pageStatique": 24
        },
        {
          "num": "2.5",
          "titre": "Branches infinies, positions",
          "page": 72,
          "pageStatique": 35
        },
        {
          "num": "2.6",
          "titre": "Intersections, points doubles",
          "page": 91,
          "pageStatique": 43
        },
        {
          "num": "2.7",
          "titre": "Check-list et résultats des TD",
          "page": 110,
          "pageStatique": 49
        }
      ]
    },
    "revision": {
      "doc": "revision",
      "sections": [
        {
          "titre": "Diagnostic du devoir",
          "page": 2
        },
        {
          "titre": "1.1 Les outils",
          "page": 4
        },
        {
          "titre": "1.2 Questions 1 et 2(a) à 2(d) : correction rapide",
          "page": 5
        },
        {
          "titre": "1.3 Question 2(e) — Position globale",
          "page": 6
        },
        {
          "titre": "1.4 Question 3 — Les asymptotes",
          "page": 7
        },
        {
          "titre": "1.5 Question 4 — Courbe asymptote (hors programme)",
          "page": 8
        },
        {
          "titre": "1.6 Question 5 — Le point d'inflexion",
          "page": 9
        },
        {
          "titre": "1.7 Question 6 — Le tracé",
          "page": 10
        },
        {
          "titre": "1.8 Bilan",
          "page": 11
        }
      ]
    },
    "erreurs": [
      "« $x'(t_0)=0$ donc tangente verticale » : faux si $y'(t_0)=0$ aussi (point stationnaire).",
      "Confondre $\\frac yx$ (pente de la droite $(OM)$) et $\\frac{y'}{x'}$ (pente de la tangente).",
      "Conclure à une asymptote avec $\\lim\\frac yx=\\alpha$ seul : il faut aussi $\\lim(y-\\alpha x)$.",
      "Oublier une borne du domaine ou une valeur interdite dans l'étude des branches infinies.",
      "Arrêter un développement limité avant le premier vecteur non colinéaire au premier (ou compter un terme colinéaire).",
      "Chercher les inflexions avec $f''=\\vec 0$ : c'est la colinéarité de $f'$ et $f''$, avec changement de signe de $\\det(f',f'')$, qui compte.",
      "Élever au carré pour résoudre une intersection sans vérifier les signes à la fin.",
      "Confondre tangente horizontale et verticale (erreur relevée par le jury de la Banque PT 2024)."
    ],
    "flash": [
      {
        "q": "Tangente en un point régulier $M(t_0)$ : équation ?",
        "r": "$\\det\\big(\\overrightarrow{M(t_0)M},f'(t_0)\\big)=0$, soit $y'_0(x-x_0)-x'_0(y-y_0)=0$."
      },
      {
        "q": "$f(t_0+h)=f(t_0)+h^2\\vec a+h^3\\vec b+o(h^3)$ avec $\\det(\\vec a,\\vec b)\\neq0$ : nature du point ?",
        "r": "$p=2$, $q=3$ : rebroussement de première espèce, tangente dirigée par $\\vec a$."
      },
      {
        "q": "Quelle quantité gouverne la concavité d'une courbe paramétrée ?",
        "r": "Le signe de $\\det(f',f'')$ : si $x'\\neq0$, $g''(x(t))=\\frac{\\det(f',f'')}{x'^3}$."
      },
      {
        "q": "$x\\to+\\infty$, $y\\to+\\infty$, $\\frac yx\\to2$, $y-2x\\to+\\infty$ : nature de la branche ?",
        "r": "Branche parabolique de direction $y=2x$."
      },
      {
        "q": "$f(-t)=(x(t),-y(t))$ : quelle symétrie, quel intervalle d'étude ?",
        "r": "Symétrie d'axe $(Ox)$ ; on étudie sur $t\\geq0$ et l'on complète par symétrie."
      },
      {
        "q": "Comment factoriser $\\cos t-\\cos 2t$ ?",
        "r": "Angle moitié : $\\cos t-\\cos2t=2\\sin\\frac t2\\sin\\frac{3t}2$."
      }
    ]
  },
  {
    "id": "metrique",
    "num": 6,
    "bilan": {
      "doc": "bilan-metrique",
      "corrige": 2,
      "duree": 13
    },
    "titre": "Propriétés métriques et enveloppes",
    "accroche": "Longueur, abscisse curviligne, repère de Frenet, courbure, développée, et enveloppe d'une famille de droites.",
    "statut": "partiel",
    "td": {
      "doc": "td-metrique",
      "corrections": "td-metrique-corrections"
    },
    "manque": "Pas encore de présentation pour ce chapitre : le livret et la fiche en tiennent lieu.",
    "prerequis": [
      "Tout le chapitre 2 (tangente, $\\det(f',f'')$, factorisation par l'angle moitié).",
      "Intégrales : primitives usuelles, $\\int|\\cdot|$ sur un intervalle où le signe est connu.",
      "Résolution d'un système linéaire $2\\times2$ (formules de Cramer)."
    ],
    "cours": {
      "doc": "volume2",
      "debut": 4,
      "fin": 9,
      "sections": [
        {
          "num": "1.1",
          "titre": "Longueur et abscisse curviligne",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Repère de Frenet et courbure",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Rayon, centre et cercle de courbure ; développée",
          "page": 6
        },
        {
          "num": "2.1",
          "titre": "Enveloppe d'une famille de droites : définition et calcul",
          "page": 8
        },
        {
          "num": "2.2",
          "titre": "La développée, enveloppe des normales",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 10,
        "fin": 13
      },
      "index": 14
    },
    "erreurs": [
      "Calculer une longueur sans s'assurer du signe sous la valeur absolue : $\\|f'\\|=\\sqrt{x'^2+y'^2}$ doit être simplifiée sur un intervalle où le signe est connu.",
      "Confondre la courbure $\\gamma$ (signée) et le rayon $R=\\frac1{|\\gamma|}$.",
      "Enveloppe : oublier de dériver l'équation de la droite par rapport au paramètre (le système a deux équations).",
      "Développée : prendre $\\vec N$ dans le mauvais sens ; utiliser $I=M+\\frac1\\gamma\\vec N$ avec $\\gamma$ signée."
    ],
    "flash": [
      {
        "q": "Longueur d'un arc $t\\in[a,b]$ ?",
        "r": "$L=\\int_a^b\\|f'(t)\\|\\,dt$."
      },
      {
        "q": "Courbure en fonction de $f'$ et $f''$ ?",
        "r": "$\\gamma=\\frac{\\det(f',f'')}{\\|f'\\|^3}$ (formule hors programme, mais classique)."
      },
      {
        "q": "Enveloppe de $a(t)x+b(t)y=c(t)$ : quel système résoudre ?",
        "r": "$a x+b y=c$ et $a'x+b'y=c'$, système $2\\times2$ en $(x,y)$."
      },
      {
        "q": "La développée est l'enveloppe de quelles droites ?",
        "r": "Des normales à la courbe."
      }
    ],
    "fiche": {
      "doc": "fiche-metrique",
      "sections": [
        {
          "num": "1.1",
          "titre": "Longueur et abscisse curviligne",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Repère de Frenet et courbure",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Rayon, centre, cercle de courbure ; développée",
          "page": 1
        },
        {
          "num": "2.1",
          "titre": "Enveloppe d'une famille de droites",
          "page": 1
        },
        {
          "num": "2.2",
          "titre": "La développée, enveloppe des normales",
          "page": 2
        },
        {
          "num": "3",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ],
      "debut": 1,
      "fin": 2
    }
  },
  {
    "id": "series",
    "num": 7,
    "bilan": {
      "doc": "bilan-series",
      "corrige": 2,
      "duree": 15
    },
    "titre": "Séries numériques",
    "accroche": "Donner un sens à $u_0+u_1+u_2+\\cdots$ et décider de la convergence sans calculer la somme : séries de référence, comparaison, convergence absolue, séries alternées.",
    "statut": "complet",
    "td": {"doc": "td-series", "corrections": "td-series-corrections"},
    "prerequis": [
      "Suites réelles et complexes : limites, théorème de la limite monotone, suites adjacentes (rappelés au §1.1).",
      "Développements limités usuels en $0$, équivalents, croissances comparées.",
      "Intégrale d'une fonction continue sur un segment, primitives usuelles."
    ],
    "cours": {
      "doc": "livre-series",
      "debut": 4,
      "fin": 17,
      "sections": [
        {
          "num": "1.1",
          "titre": "Rappels sur les suites numériques",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Séries : définitions et premiers exemples",
          "page": 7
        },
        {
          "num": "1.3",
          "titre": "Séries à termes positifs",
          "page": 9
        },
        {
          "num": "1.4",
          "titre": "Convergence absolue, séries alternées",
          "page": 13
        },
        {
          "num": "1.5",
          "titre": "Produit de Cauchy",
          "page": 15
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 16
        }
      ],
      "corriges": {
        "debut": 18,
        "fin": 20
      }
    },
    "fiche": {
      "doc": "fiche-series",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Rappels sur les suites",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Séries : définitions, premiers exemples",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Séries à termes positifs",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Convergence absolue, séries alternées",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Produit de Cauchy",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-series",
      "debut": 1,
      "fin": 79,
      "statique": {
        "doc": "presentation-series-statique",
        "debut": 1,
        "fin": 36
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Rappels sur les suites",
          "page": 7,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Séries : définitions, premiers exemples",
          "page": 21,
          "pageStatique": 10
        },
        {
          "num": "1.3",
          "titre": "Séries à termes positifs",
          "page": 35,
          "pageStatique": 16
        },
        {
          "num": "1.4",
          "titre": "Convergence absolue, séries alternées",
          "page": 53,
          "pageStatique": 23
        },
        {
          "num": "1.5",
          "titre": "Produit de Cauchy",
          "page": 67,
          "pageStatique": 29
        },
        {
          "num": "1.6",
          "titre": "Synthèse",
          "page": 71,
          "pageStatique": 31
        }
      ]
    },
    "erreurs": [
      "Conclure à la convergence parce que $u_n\\to0$ : c'est une condition nécessaire, pas suffisante ($\\sum\\frac1n$ diverge).",
      "Utiliser un équivalent pour une série dont le terme n'est pas de signe constant.",
      "Appliquer la règle de d'Alembert à une fraction rationnelle, ou conclure quand la limite vaut $1$.",
      "Écrire $\\sum_{n=0}^{+\\infty}u_n$ avant d'avoir prouvé la convergence.",
      "Oublier de vérifier la décroissance dans le critère des séries alternées.",
      "Additionner ou composer des équivalents ($e^{n+1}\\not\\sim e^n$)."
    ],
    "flash": [
      {
        "q": "$u_n\\to0$ suffit-il pour que $\\sum u_n$ converge ?",
        "r": "Non : $\\frac1n\\to0$ et $\\sum\\frac1n$ diverge. C'est seulement une condition nécessaire."
      },
      {
        "q": "Pour quels $\\alpha$ la série $\\sum\\frac1{n^\\alpha}$ converge-t-elle ?",
        "r": "Pour $\\alpha>1$ (séries de Riemann)."
      },
      {
        "q": "$\\sum q^n$ : nature et somme ?",
        "r": "Converge si et seulement si $|q|<1$ ; somme $\\frac1{1-q}$."
      },
      {
        "q": "Théorème des équivalents : quelle hypothèse ne pas oublier ?",
        "r": "Le signe constant : $u_n\\sim v_n$ avec $v_n\\geq0$."
      },
      {
        "q": "Critère des séries alternées : hypothèses et majoration du reste ?",
        "r": "$a_n\\geq0$ décroissante de limite nulle ; $|R_n|\\leq a_{n+1}$."
      },
      {
        "q": "Comparaison série-intégrale : encadrement de base ?",
        "r": "$f$ décroissante : $f(k+1)\\leq\\int_k^{k+1}f\\leq f(k)$."
      },
      {
        "q": "Produit de Cauchy : condition pour que la somme soit le produit des sommes ?",
        "r": "Les deux séries sont absolument convergentes."
      }
    ]
  },
  {
    "id": "se",
    "num": 8,
    "bilan": {
      "doc": "bilan-se",
      "corrige": 2,
      "duree": 25
    },
    "titre": "Séries entières",
    "accroche": "Écrire une fonction comme un « polynôme de degré infini » $\\sum a_nx^n$ : série de Taylor, rayon de convergence, fonction somme, développements usuels, et comment développer une fonction.",
    "statut": "complet",
    "td": {
      "doc": "td-se",
      "corrections": "td-se-corrections"
    },
    "prerequis": [
      "Séries numériques (chapitre 7) : comparaison, équivalents, règle de d'Alembert, convergence absolue, séries alternées, produit de Cauchy.",
      "Formules de Taylor (première année), développements limités usuels.",
      "Équations différentielles linéaires et théorème de Cauchy (chapitre 4), pour le §1.6."
    ],
    "cours": {
      "doc": "livre-se",
      "debut": 4,
      "fin": 18,
      "sections": [
        {
          "num": "1.1",
          "titre": "Série de Taylor d'une fonction",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Séries entières, rayon de convergence",
          "page": 7
        },
        {
          "num": "1.3",
          "titre": "Calcul du rayon de convergence",
          "page": 9
        },
        {
          "num": "1.4",
          "titre": "Fonction somme d'une série entière réelle",
          "page": 11
        },
        {
          "num": "1.5",
          "titre": "Fonctions développables en série entière",
          "page": 13
        },
        {
          "num": "1.6",
          "titre": "Développer une fonction en série entière",
          "page": 16
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 17
        }
      ],
      "corriges": {
        "debut": 19,
        "fin": 21
      }
    },
    "fiche": {
      "doc": "fiche-se",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Série de Taylor d'une fonction",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Séries entières, rayon de convergence",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Calcul du rayon de convergence",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Fonction somme d'une série entière réelle",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Fonctions développables en série entière",
          "page": 2
        },
        {
          "num": "1.6",
          "titre": "Développer une fonction en série entière",
          "page": 2
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-se",
      "debut": 1,
      "fin": 97,
      "statique": {
        "doc": "presentation-se-statique",
        "debut": 1,
        "fin": 43
      },
      "exercices": 6,
      "sections": [
        {
          "num": "1.1",
          "titre": "Série de Taylor d'une fonction",
          "page": 7,
          "pageStatique": 4
        },
        {
          "num": "1.2",
          "titre": "Séries entières, rayon de convergence",
          "page": 26,
          "pageStatique": 12
        },
        {
          "num": "1.3",
          "titre": "Calcul du rayon de convergence",
          "page": 36,
          "pageStatique": 16
        },
        {
          "num": "1.4",
          "titre": "Fonction somme d'une série entière réelle",
          "page": 55,
          "pageStatique": 24
        },
        {
          "num": "1.5",
          "titre": "Fonctions développables en série entière",
          "page": 70,
          "pageStatique": 30
        },
        {
          "num": "1.6",
          "titre": "Développer une fonction en série entière",
          "page": 76,
          "pageStatique": 33
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 94,
          "pageStatique": 40
        }
      ]
    },
    "erreurs": [
      "Conclure sur la convergence au bord ($|z|=R$) à partir du rayon : en $\\pm R$, tout peut arriver.",
      "Appliquer la règle de d'Alembert aux coefficients $a_n$ d'une série lacunaire ($\\sum x^{2n}$…), où une infinité de coefficients sont nuls.",
      "Confondre $R$ et $\\frac1R$ : si $\\frac{|a_{n+1}|}{|a_n|}\\to L$, le rayon est $\\frac1L$.",
      "Écrire un développement sans son intervalle de validité ($\\frac1{1+x^2}=\\sum(-1)^nx^{2n}$ seulement pour $|x|<1$).",
      "Oublier la constante $f(0)$ en intégrant terme à terme, ou se tromper d'indice de départ en dérivant.",
      "Croire qu'une fonction de classe $\\mathcal C^\\infty$ est toujours égale à sa série de Taylor ($e^{-1/x^2}$)."
    ],
    "flash": [
      {
        "q": "Que se passe-t-il pour $|z|<R$, $|z|>R$, $|z|=R$ ?",
        "r": "Convergence absolue ; divergence grossière ; on ne peut rien dire en général."
      },
      {
        "q": "Comment obtenir le rayon par d'Alembert ?",
        "r": "Sur la série numérique $\\sum|a_nz^n|$ : si $\\frac{|a_{n+1}|}{|a_n|}\\to L$, alors $R=\\frac1L$."
      },
      {
        "q": "$\\sum a_nx^n$ et $\\sum na_nx^n$ ont-elles le même rayon ?",
        "r": "Oui (et de même pour $\\sum n^\\alpha a_nx^n$)."
      },
      {
        "q": "Que vaut $a_p$ en fonction de la somme $f$ ?",
        "r": "$a_p=\\frac{f^{(p)}(0)}{p!}$ : le développement est la série de Taylor, il est unique."
      },
      {
        "q": "DSE de $\\ln(1+x)$ et rayon ?",
        "r": "$\\sum_{n\\geq1}\\frac{(-1)^{n+1}}nx^n$, rayon $1$."
      },
      {
        "q": "DSE de $(1+x)^\\alpha$ ?",
        "r": "$1+\\sum_{n\\geq1}\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n$, pour $|x|<1$."
      },
      {
        "q": "DSE de $\\arctan x$ ?",
        "r": "$\\sum_{n\\geq0}\\frac{(-1)^n}{2n+1}x^{2n+1}$, pour $|x|<1$ (on intègre $\\frac1{1+t^2}$)."
      },
      {
        "q": "Calculer $\\sum_{n\\geq1}nx^n$ ?",
        "r": "Dériver $\\frac1{1-x}$ : $\\frac x{(1-x)^2}$ pour $|x|<1$."
      }
    ]
  },
  {
    "id": "prehilbert",
    "num": 9,
    "bilan": {
      "doc": "bilan-prehilbert",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Espaces préhilbertiens",
    "accroche": "Mesurer des longueurs et des angles droits dans un espace vectoriel quelconque (vecteurs, fonctions, polynômes, matrices) : produit scalaire, Cauchy-Schwarz, Gram-Schmidt, puis la projection orthogonale, qui donne le point d'un sous-espace le plus proche d'un vecteur.",
    "statut": "complet",
    "td": {
      "doc": "td-prehilbert",
      "corrections": "td-prehilbert-corrections"
    },
    "prerequis": [
      "Algèbre linéaire (chapitre 1) : sous-espaces, sommes directes, projecteurs, dimension.",
      "Intégrale sur un segment : linéarité, positivité, fonction continue positive d'intégrale nulle.",
      "Polynômes : un polynôme de degré au plus n qui a n+1 racines est nul."
    ],
    "cours": {
      "doc": "livre-prehilbert",
      "debut": 4,
      "fin": 12,
      "sections": [
        {
          "num": "1.1",
          "titre": "Produit scalaire",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Norme, inégalité de Cauchy-Schwarz",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Orthogonalité, procédé de Gram-Schmidt",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Bases orthonormées en dimension finie",
          "page": 8
        },
        {
          "num": "1.5",
          "titre": "Orthogonal d'un sous-espace",
          "page": 8
        },
        {
          "num": "1.6",
          "titre": "Projection orthogonale, distance",
          "page": 9
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 11
        }
      ],
      "corriges": {
        "debut": 13,
        "fin": 14
      }
    },
    "fiche": {
      "doc": "fiche-prehilbert",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Produit scalaire",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Norme, inégalité de Cauchy-Schwarz",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Orthogonalité, procédé de Gram-Schmidt",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Bases orthonormées en dimension finie",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Orthogonal d'un sous-espace",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Projection orthogonale, distance",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-prehilbert",
      "debut": 1,
      "fin": 65,
      "statique": {
        "doc": "presentation-prehilbert-statique",
        "debut": 1,
        "fin": 30
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Produit scalaire",
          "page": 3,
          "pageStatique": 3
        },
        {
          "num": "1.2",
          "titre": "Norme, inégalité de Cauchy-Schwarz",
          "page": 15,
          "pageStatique": 8
        },
        {
          "num": "1.3",
          "titre": "Orthogonalité, procédé de Gram-Schmidt",
          "page": 27,
          "pageStatique": 13
        },
        {
          "num": "1.4",
          "titre": "Bases orthonormées en dimension finie",
          "page": 39,
          "pageStatique": 18
        },
        {
          "num": "1.5",
          "titre": "Orthogonal d'un sous-espace",
          "page": 42,
          "pageStatique": 20
        },
        {
          "num": "1.6",
          "titre": "Projection orthogonale, distance",
          "page": 47,
          "pageStatique": 22
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 63,
          "pageStatique": 29
        }
      ]
    },
    "erreurs": [
      "Oublier de prouver le caractère défini d'un produit scalaire, ou le justifier par « une somme de carrés est nulle » sans conclure.",
      "Calculer $(x|y)=\\sum x_ky_k$ avec des coordonnées dans une base qui n'est pas orthonormée.",
      "Écrire $p_F(x)=\\sum(x|f_k)f_k$ avec une base $(f_k)$ non orthonormée.",
      "Dans Gram-Schmidt, retirer les composantes sur les $u_j$ au lieu des $\\varepsilon_j$, ou oublier de normaliser.",
      "Croire que deux sous-espaces orthogonaux sont l'orthogonal l'un de l'autre, sans contrôler les dimensions.",
      "Minimiser une intégrale de carré en dérivant au hasard, au lieu de reconnaître une distance et de projeter."
    ],
    "flash": [
      {
        "q": "Quelles sont les trois propriétés d'un produit scalaire ?",
        "r": "Bilinéaire, symétrique, défini positif : $(x|x)\\geq0$ et $(x|x)=0\\iff x=0$."
      },
      {
        "q": "Inégalité de Cauchy-Schwarz et cas d'égalité ?",
        "r": "$|(x|y)|\\leq\\|x\\|\\|y\\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires."
      },
      {
        "q": "Identité de polarisation ?",
        "r": "$(x|y)=\\frac14\\left(\\|x+y\\|^2-\\|x-y\\|^2\\right)$."
      },
      {
        "q": "Étape $k$ de Gram-Schmidt ?",
        "r": "$e_k=u_k-\\sum_{j<k}(u_k|\\varepsilon_j)\\varepsilon_j$, puis $\\varepsilon_k=\\frac{e_k}{\\|e_k\\|}$."
      },
      {
        "q": "Coordonnées de $x$ dans une base orthonormée ?",
        "r": "$x=\\sum(x|\\varepsilon_k)\\varepsilon_k$."
      },
      {
        "q": "Si $F$ est de dimension finie, que vaut $F\\oplus F^\\perp$ ?",
        "r": "$E$ tout entier ; en dimension finie, $\\dim F^\\perp=\\dim E-\\dim F$."
      },
      {
        "q": "Projection sur un hyperplan de vecteur normal $n$ ?",
        "r": "$p(x)=x-\\frac{(x|n)}{\\|n\\|^2}n$ ; distance $\\frac{|(x|n)|}{\\|n\\|}$."
      },
      {
        "q": "Comment calculer $\\inf\\int_0^1(f-at-b)^2$ ?",
        "r": "C'est $d(f,\\R_1[X])^2=\\|f-p(f)\\|^2$, avec $(f-p(f)|1)=(f-p(f)|t)=0$."
      }
    ]
  },
  {
    "id": "isometries",
    "num": 10,
    "bilan": {
      "doc": "bilan-isometries",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Isométries d'un espace euclidien",
    "accroche": "Les transformations qui conservent les longueurs : matrices orthogonales, symétries orthogonales et réflexions, puis la classification des isométries du plan et des rotations de l'espace, avec leur axe et leur angle.",
    "statut": "complet",
    "td": {
      "doc": "td-isometries",
      "corrections": "td-isometries-corrections"
    },
    "prerequis": [
      "Espaces préhilbertiens (chapitre 9) : bases orthonormées, orthogonal, projection orthogonale.",
      "Déterminants (chapitre 2) : déterminant d'un produit, d'une transposée.",
      "Réduction (chapitre 3) : valeurs propres, sous-espaces propres, polynôme caractéristique."
    ],
    "cours": {
      "doc": "livre-isometries",
      "debut": 4,
      "fin": 12,
      "sections": [
        {
          "num": "1.1",
          "titre": "Matrices orthogonales",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Isométries vectorielles",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Symétries orthogonales, réflexions",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Orientation, produit mixte, produit vectoriel",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Isométries du plan",
          "page": 8
        },
        {
          "num": "1.6",
          "titre": "Isométries de l'espace",
          "page": 9
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 11
        }
      ],
      "corriges": {
        "debut": 13,
        "fin": 14
      }
    },
    "fiche": {
      "doc": "fiche-isometries",
      "debut": 1,
      "fin": 2,
      "sections": [
        {
          "num": "1.1",
          "titre": "Matrices orthogonales",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Isométries vectorielles",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Symétries orthogonales, réflexions",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Orientation, produit mixte, produit vectoriel",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Isométries du plan",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Isométries de l'espace",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 2
        }
      ]
    },
    "presentation": {
      "doc": "presentation-isometries",
      "debut": 1,
      "fin": 60,
      "statique": {
        "doc": "presentation-isometries-statique",
        "debut": 1,
        "fin": 29
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Matrices orthogonales",
          "page": 3,
          "pageStatique": 3
        },
        {
          "num": "1.2",
          "titre": "Isométries vectorielles",
          "page": 13,
          "pageStatique": 7
        },
        {
          "num": "1.3",
          "titre": "Symétries orthogonales, réflexions",
          "page": 18,
          "pageStatique": 9
        },
        {
          "num": "1.4",
          "titre": "Orientation, produit mixte, produit vectoriel",
          "page": 28,
          "pageStatique": 14
        },
        {
          "num": "1.5",
          "titre": "Isométries du plan",
          "page": 32,
          "pageStatique": 16
        },
        {
          "num": "1.6",
          "titre": "Isométries de l'espace",
          "page": 40,
          "pageStatique": 20
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 58,
          "pageStatique": 28
        }
      ]
    },
    "erreurs": [
      "Conclure qu'une matrice est orthogonale parce que son déterminant vaut $\\pm1$.",
      "Donner l'angle d'une rotation de l'espace avec la trace seule : $\\cos\\theta$ ne donne $\\theta$ qu'au signe près.",
      "Oublier que changer le vecteur qui oriente l'axe change le signe de l'angle.",
      "Écrire $PRP$ ou ${}^tPRP$ au lieu de $PR\\,{}^tP$, ou construire une base qui n'est pas orthonormée directe.",
      "Pour une réflexion, confondre le plan de réflexion ($E_1$) et sa normale ($E_{-1}$).",
      "Étudier une isométrie de déterminant $-1$ de l'espace comme une rotation, au lieu d'étudier $-f$."
    ],
    "flash": [
      {
        "q": "Qu'est-ce qu'une matrice orthogonale ?",
        "r": "${}^tMM=I_n$ : ses colonnes forment une base orthonormée ; $M^{-1}={}^tM$ et $\\det M=\\pm1$."
      },
      {
        "q": "Quatre caractérisations d'une isométrie ?",
        "r": "Conserve la norme, conserve le produit scalaire, envoie une b.o.n. sur une b.o.n., matrice orthogonale en b.o.n."
      },
      {
        "q": "Quand une symétrie est-elle orthogonale ?",
        "r": "Quand c'est une isométrie, ou quand sa matrice dans une b.o.n. est symétrique."
      },
      {
        "q": "Matrice de la réflexion par rapport à $n^\\perp$ ?",
        "r": "$I_n-\\frac2{\\|n\\|^2}n\\,{}^tn$."
      },
      {
        "q": "Isométries négatives du plan ?",
        "r": "Les réflexions : matrices $\\begin{pmatrix}\\cos\\theta&\\sin\\theta\\\\\\sin\\theta&-\\cos\\theta\\end{pmatrix}$, axe $\\vect(\\cos\\frac\\theta2,\\sin\\frac\\theta2)$."
      },
      {
        "q": "Axe et angle d'une rotation de l'espace ?",
        "r": "Axe $\\Ker(f-\\Id)$ ; $\\operatorname{tr}=1+2\\cos\\theta$ ; signe de $\\sin\\theta$ : celui de $[u,v,f(v)]$."
      },
      {
        "q": "Que faire si $\\det A=-1$ dans l'espace ?",
        "r": "Étudier $-A$, qui est une rotation."
      },
      {
        "q": "Matrice d'une rotation d'axe et d'angle donnés ?",
        "r": "$PR\\,{}^tP$, avec $P$ la matrice d'une b.o.n. directe $(u_1,v,w)$, ou $\\cos\\theta\\,x+\\sin\\theta\\,u_1\\wedge x+(1-\\cos\\theta)(x|u_1)u_1$."
      }
    ]
  },
  {
    "id": "probas",
    "num": 11,
    "bilan": {
      "doc": "bilan-probas",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Espaces probabilisés",
    "accroche": "Modéliser une expérience aléatoire et calculer une probabilité avec le bon outil : dénombrer, conditionner (probabilités composées, totales, formule de Bayes), découper selon un système complet, ou passer à la limite quand l'expérience peut durer indéfiniment.",
    "statut": "complet",
    "td": {
      "doc": "td-probas",
      "corrections": "td-probas-corrections"
    },
    "prerequis": [
      "Calculs algébriques (chapitre 0.1) : coefficients binomiaux, binôme de Newton.",
      "Séries numériques (chapitre 7) : séries géométriques.",
      "Suites arithmético-géométriques."
    ],
    "cours": {
      "doc": "livre-probas",
      "debut": 4,
      "fin": 10,
      "sections": [
        {
          "num": "1.1",
          "titre": "Probabilité uniforme et dénombrement",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Probabilité, conditionnement, indépendance",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Probabilités composées, totales, formule de Bayes",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Univers dénombrable, tribu, $\\sigma$-additivité",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Systèmes complets, continuité monotone",
          "page": 8
        },
        {
          "num": "1.6",
          "titre": "Indépendance mutuelle, loi binomiale",
          "page": 9
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 10
        }
      ],
      "corriges": {
        "debut": 11,
        "fin": 12
      }
    },
    "fiche": {
      "doc": "fiche-probas",
      "debut": 1,
      "fin": 1,
      "sections": [
        {
          "num": "1.1",
          "titre": "Dénombrement et probabilité uniforme",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Probabilité, conditionnement, indépendance",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Probabilités composées, totales, formule de Bayes",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Univers dénombrable, tribu, $\\sigma$-additivité",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Systèmes complets, continuité monotone",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Indépendance mutuelle, loi binomiale",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 1
        }
      ]
    },
    "presentation": {
      "doc": "presentation-probas",
      "debut": 1,
      "fin": 52,
      "statique": {
        "doc": "presentation-probas-statique",
        "debut": 1,
        "fin": 27
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Dénombrement et probabilité uniforme",
          "page": 3,
          "pageStatique": 3
        },
        {
          "num": "1.2",
          "titre": "Probabilité, conditionnement, indépendance",
          "page": 12,
          "pageStatique": 7
        },
        {
          "num": "1.3",
          "titre": "Probabilités composées, totales, formule de Bayes",
          "page": 16,
          "pageStatique": 9
        },
        {
          "num": "1.4",
          "titre": "Univers dénombrable, tribu, $\\sigma$-additivité",
          "page": 30,
          "pageStatique": 16
        },
        {
          "num": "1.5",
          "titre": "Systèmes complets, continuité monotone",
          "page": 38,
          "pageStatique": 20
        },
        {
          "num": "1.6",
          "titre": "Indépendance mutuelle, loi binomiale",
          "page": 42,
          "pageStatique": 22
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 50,
          "pageStatique": 26
        }
      ]
    },
    "erreurs": [
      "Compter les cas favorables avec l'ordre et les cas possibles sans l'ordre, ou l'inverse.",
      "Confondre $P_B(A)$ et $P_A(B)$, ou $P(A\\cap B)$ et $P_B(A)$.",
      "Confondre événements incompatibles et événements indépendants.",
      "Appliquer la formule des probabilités totales avec une famille qui n'est pas un système complet.",
      "Conclure à l'indépendance mutuelle à partir de l'indépendance deux à deux.",
      "Calculer directement « au moins un » au lieu de passer à l'événement contraire."
    ],
    "flash": [
      {
        "q": "Combien de tirages de $p$ boules parmi $n$ : avec remise ? sans remise ? simultanés ?",
        "r": "$n^p$ ; $\\frac{n!}{(n-p)!}$ ; $\\binom np$."
      },
      {
        "q": "Formule des probabilités totales ?",
        "r": "Pour un système complet $(A_k)$ : $P(B)=\\sum P(A_k)P_{A_k}(B)$."
      },
      {
        "q": "Formule de Bayes ?",
        "r": "$P_B(A)=\\frac{P(A)P_A(B)}{P(A)P_A(B)+P(\\overline A)P_{\\overline A}(B)}$."
      },
      {
        "q": "Incompatibles et indépendants, est-ce la même chose ?",
        "r": "Non : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants."
      },
      {
        "q": "Qu'est-ce que la $\\sigma$-additivité ?",
        "r": "$P\\left(\\bigcup A_n\\right)=\\sum P(A_n)$ pour des événements deux à deux incompatibles."
      },
      {
        "q": "Continuité monotone ?",
        "r": "Suite croissante : $P\\left(\\bigcup A_n\\right)=\\lim P(A_n)$ ; décroissante : $P\\left(\\bigcap A_n\\right)=\\lim P(A_n)$."
      },
      {
        "q": "Indépendance mutuelle de $A_1,\\dots,A_n$ ?",
        "r": "$P\\left(\\bigcap_{i\\in I}A_i\\right)=\\prod_{i\\in I}P(A_i)$ pour toute partie $I$."
      },
      {
        "q": "Probabilité d'au moins un succès en $n$ épreuves indépendantes ?",
        "r": "$1-(1-p)^n$."
      }
    ]
  },
  {
    "id": "va",
    "num": 12,
    "bilan": {
      "doc": "bilan-va",
      "corrige": 2,
      "duree": 20
    },
    "titre": "Variables aléatoires discrètes",
    "accroche": "Résumer une expérience aléatoire par un nombre : sa loi, son espérance et sa variance ; reconnaître les lois de Bernoulli, binomiale, géométrique et de Poisson ; étudier plusieurs variables ensemble, et majorer un écart à la moyenne.",
    "statut": "complet",
    "td": {
      "doc": "td-va",
      "corrections": "td-va-corrections"
    },
    "prerequis": [
      "Espaces probabilisés (chapitre 11) : systèmes complets, probabilités totales, indépendance.",
      "Séries (chapitres 7 et 8) : séries géométriques et dérivées, série de l'exponentielle.",
      "Sommes $\\sum k$, $\\sum k^2$ et binôme de Newton."
    ],
    "cours": {
      "doc": "livre-va",
      "debut": 4,
      "fin": 10,
      "sections": [
        {
          "num": "1.1",
          "titre": "Variable aléatoire discrète, loi",
          "page": 4
        },
        {
          "num": "1.2",
          "titre": "Espérance, théorème de transfert, variance",
          "page": 5
        },
        {
          "num": "1.3",
          "titre": "Lois finies usuelles",
          "page": 6
        },
        {
          "num": "1.4",
          "titre": "Lois géométrique et de Poisson",
          "page": 7
        },
        {
          "num": "1.5",
          "titre": "Couples, indépendance, covariance",
          "page": 7
        },
        {
          "num": "1.6",
          "titre": "Fonctions génératrices, inégalités",
          "page": 8
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 9
        }
      ],
      "corriges": {
        "debut": 11,
        "fin": 11
      }
    },
    "fiche": {
      "doc": "fiche-va",
      "debut": 1,
      "fin": 1,
      "sections": [
        {
          "num": "1.1",
          "titre": "Variable aléatoire discrète, loi",
          "page": 1
        },
        {
          "num": "1.2",
          "titre": "Espérance, théorème de transfert, variance",
          "page": 1
        },
        {
          "num": "1.3",
          "titre": "Lois finies usuelles",
          "page": 1
        },
        {
          "num": "1.4",
          "titre": "Lois géométrique et de Poisson",
          "page": 1
        },
        {
          "num": "1.5",
          "titre": "Couples, indépendance, covariance",
          "page": 1
        },
        {
          "num": "1.6",
          "titre": "Fonctions génératrices, inégalités",
          "page": 1
        },
        {
          "num": "1.7",
          "titre": "Quelle méthode ? Synthèse",
          "page": 1
        }
      ]
    },
    "presentation": {
      "doc": "presentation-va",
      "debut": 1,
      "fin": 49,
      "statique": {
        "doc": "presentation-va-statique",
        "debut": 1,
        "fin": 26
      },
      "exercices": 5,
      "sections": [
        {
          "num": "1.1",
          "titre": "Variable aléatoire discrète, loi",
          "page": 3,
          "pageStatique": 3
        },
        {
          "num": "1.2",
          "titre": "Espérance, théorème de transfert, variance",
          "page": 11,
          "pageStatique": 7
        },
        {
          "num": "1.3",
          "titre": "Lois finies usuelles",
          "page": 19,
          "pageStatique": 11
        },
        {
          "num": "1.4",
          "titre": "Lois géométrique et de Poisson",
          "page": 22,
          "pageStatique": 13
        },
        {
          "num": "1.5",
          "titre": "Couples, indépendance, covariance",
          "page": 30,
          "pageStatique": 17
        },
        {
          "num": "1.6",
          "titre": "Fonctions génératrices, inégalités",
          "page": 39,
          "pageStatique": 21
        },
        {
          "num": "1.7",
          "titre": "Synthèse",
          "page": 47,
          "pageStatique": 25
        }
      ]
    },
    "erreurs": [
      "Oublier de donner $X(\\Omega)$, ou donner une loi dont la somme ne vaut pas $1$.",
      "Écrire $V(X+Y)=V(X)+V(Y)$ sans indépendance, ou $V(aX)=aV(X)$.",
      "Confondre la loi géométrique (rang du premier succès, valeurs dans $\\mathbb N^*$) avec le nombre d'échecs avant le premier succès.",
      "Conclure à l'indépendance à partir d'une covariance nulle.",
      "Chercher la loi de $f(X)$ alors que le théorème de transfert donne directement $E(f(X))$.",
      "Calculer la loi d'un maximum directement au lieu de passer par $P(X\\leq k)$."
    ],
    "flash": [
      {
        "q": "Espérance et variance de $\\mathscr B(n,p)$ ?",
        "r": "$np$ et $np(1-p)$."
      },
      {
        "q": "Espérance et variance de $\\mathscr G(p)$ ?",
        "r": "$\\frac1p$ et $\\frac{1-p}{p^2}$."
      },
      {
        "q": "Espérance et variance de $\\mathscr P(\\lambda)$ ?",
        "r": "$\\lambda$ et $\\lambda$."
      },
      {
        "q": "Théorème de transfert ?",
        "r": "$E(f(X))=\\sum f(x)P(X=x)$, sans chercher la loi de $f(X)$."
      },
      {
        "q": "Formule de Koenig-Huygens ?",
        "r": "$V(X)=E(X^2)-E(X)^2$."
      },
      {
        "q": "Variance d'une somme ?",
        "r": "$V(X+Y)=V(X)+V(Y)+2\\operatorname{cov}(X,Y)$."
      },
      {
        "q": "Comment obtenir la loi d'un maximum ?",
        "r": "Calculer $P(X\\leq k)$, puis $P(X=k)=P(X\\leq k)-P(X\\leq k-1)$."
      },
      {
        "q": "Inégalité de Bienaymé-Tchebychev ?",
        "r": "$P(|X-E(X)|\\geq\\varepsilon)\\leq\\frac{V(X)}{\\varepsilon^2}$."
      }
    ]
  }
];
