/* ------------------------------------------------------------------
   TES PROJETS
   Pour ajouter un projet : copie un bloc { ... }, colle-le où tu veux
   dans la liste et change les textes. Les images vont dans "img",
   les fichiers à télécharger dans "docs".
   enAvant  : true = affiché en haut dans « Mes projets » (le premier est le plus grand)
   prix     : affiché dans « Réalisations »
   (ni l'un ni l'autre = dans les vignettes « Autres projets »)
   images   : la première est celle qu'on voit d'abord, les autres défilent
   videos   : l'identifiant YouTube, c'est la fin de l'adresse après youtu.be/
   ordinateur : dossier d'un site à essayer dans un faux ordinateur (facultatif)
   objet : image détourée utilisée dans « Réalisations » (facultatif)
   fichiers : ce que les visiteurs peuvent télécharger
   ------------------------------------------------------------------ */
const PROJETS = [
  {
    id: "astrolune",
    titre: "Astrolune",
    enAvant: true,
    type: "Jeu de société et création d’entreprise",
    texte: "Jeu de société qui mêle astronomie et astrologie, créé en équipe dans le cadre de l’option « Création d’entreprise ». Nous avons conçu les cartes, le plateau et les règles, testé le jeu lors de portes ouvertes et géré la production en petite série.",
    outils: "Illustrator, InDesign, Google Forms, Cursor, Marketing Mix, Word",
    images: ["astrolune-cartes.webp", "astrolune.webp", "astrolune-site.webp"],
    liens: [["Voir le site", "https://mmonnin.eleves.mediamatique.ch/astrolune/"], ["Voir la présentation", "https://drive.google.com/file/d/19WGqwNuJpmqj34DBMVtgtIWNz84vX4gO/view?usp=sharing"]]
  },
  {
    id: "harry-potter",
    titre: "Harry Potter",
    enAvant: true,
    type: "Affiche de film",
    texte: "Affiche réalisée dans le cadre d’un cours de design, avec pour objectif de revisiter l’affiche d’un film en version minimaliste, en jouant sur les formes et les symboles.",
    outils: "Illustrator, InDesign",
    images: ["harry-potter-rue-1.webp", "harry-potter-rue-2.webp", "harry-potter-rue-3.webp", "harry-potter.webp"],
    fichiers: [["Télécharger l’affiche (PDF)", "docs/harry-potter-affiche.pdf"]]
  },
  {
    id: "italie",
    ordinateur: "italie/index.html",
    titre: "L’Italie en JavaScript",
    enAvant: true,
    type: "Site interactif",
    texte: "Site interactif réalisé dans le cadre d’un cours sur JavaScript, avec des fonctionnalités dynamiques et une interaction avec l’utilisateur.",
    outils: "VS Code",
    images: ["italie-1.webp", "italie-2.webp", "italie-3.webp"],
    liens: [["Ouvrir en grand", "italie/index.html"]]
  },
  {
    id: "echecs",
    titre: "Échecs",
    type: "Court-métrage, préproduction et production",
    texte: "Court-métrage sur le thème des échecs : une partie entre deux personnages à la fois semblables et opposés. Le but est de donner envie de jouer et de refléter la dualité humaine. J’ai surtout participé à la préproduction et à la production, et beaucoup moins à la postproduction.",
    outils: "Premiere Pro",
    videos: [{ id: "kJ4QMZ_9dHs", titre: "Échecs, le court-métrage", image: "echecs-regard.webp" }],
    images: ["echecs-regard.webp", "echecs-plateau.webp", "echecs-tournage.webp"]
  },
  {
    id: "retromania",
    titre: "Retromania",
    type: "Affiche, roll-up, mascotte et bâche",
    texte: "Création d’une affiche publicitaire, d’un roll-up, d’une mascotte et d’une bâche pour une convention geek. Réalisés lors d’un cours interentreprises, ces supports visaient à promouvoir l’événement. Pour la mascotte, j’ai choisi de donner vie à une manette de jeux vidéo.",
    outils: "Illustrator, InDesign, Photoshop",
    images: ["retromania-tasses.webp", "retromania-affiche.webp", "retromania-rollup.webp", "retromania-mascotte.webp", "retromania-barriere.webp"],
    fichiers: [["Télécharger les planches (PDF)", "docs/retromania-planches.pdf"]]
  },
  {
    id: "bangkok",
    titre: "Bangkok",
    type: "Brochure",
    texte: "Brochure sur Bangkok, mettant en avant ses attractions culturelles, son histoire et des informations pratiques pour les visiteurs.",
    outils: "InDesign, Photoshop",
    images: ["bangkok.webp", "bangkok-brochure-1.webp", "bangkok-brochure-2.webp", "bangkok-brochure-3.webp"],
    fichiers: [["Télécharger la brochure (PDF)", "docs/bangkok-brochure.pdf"]]
  },
  {
    id: "media-life",
    titre: "Media Life",
    type: "Vidéo et réseaux sociaux",
    texte: "Création d’un dispositif digital complet pour la médiamatique : une vidéo YouTube, des posts Instagram et Facebook, et une analyse des performances. J’ai participé au tournage, au montage, au design et aux stratégies d’engagement.",
    outils: "Premiere Pro, Instagram, Facebook",
    videos: [{ id: "6FieoF26-zM", titre: "La recette des étudiants", image: "media-life.webp" }],
    images: ["media-life-1.webp", "media-life-2.webp", "media-life-3.webp"]
  },
  {
    id: "le-cimetiere",
    titre: "Le cimetière",
    prix: "Premier prix photo",
    type: "Concours « Ma ville insolite », mai 2023",
    texte: "J’ai choisi de capturer l’atmosphère unique d’un cimetière, en révélant sa beauté méconnue par la lumière et les contrastes.",
    outils: "Lightroom, appareil photo",
    images: ["cimetiere-entiere.webp", "cimetiere-cadre.webp", "cimetiere-affiche.webp"],
    fichiers: [["Télécharger la photo (JPG)", "docs/le-cimetiere.jpg"]]
  },
  {
    id: "au-dela-des-illusions", objet: "climat-ordinateur.webp",
    titre: "Au-delà des illusions",
    prix: "Premier prix en équipe",
    type: "Concours myclimate, septembre 2024",
    texte: "Projet de sensibilisation au dérèglement climatique, réalisé en équipe : un teaser, une interview d’experts et un rapport approfondi.",
    outils: "Premiere Pro, Word, Excel",
    videos: [{ id: "J7qe9lt0__w", titre: "Le teaser", image: "climat-1.webp" }, { id: "iLBBmV0LyfE", titre: "Ils répondent à nos questions", image: "climat-2.webp" }],
    images: ["climat-1.webp", "climat-2.webp", "climat-3.webp"],
    liens: [["Lire le rapport", "https://drive.google.com/file/d/1ng5z4iQ0HtTkd9b30PKCKXiUWMWCnq8Q/view?usp=sharing"]]
  }
];
