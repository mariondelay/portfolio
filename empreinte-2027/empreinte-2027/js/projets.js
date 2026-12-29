/* ------------------------------------------------------------------
   TES PROJETS
   Pour ajouter un projet : copie un bloc { ... }, colle-le où tu veux
   dans la liste et change les textes. Les images vont dans "img".
   enAvant : true = affiché en premier. Sans cette ligne, le projet va dans « Autres projets ».
   images  : la première sert de vignette. Vide = le titre s'affiche en grand.
   ------------------------------------------------------------------ */
const PROJETS = [
  {
    id: "astrolune",
    titre: "Astrolune",
    enAvant: true,
    type: "Jeu de société et création d’entreprise",
    texte: "Jeu de société qui mêle astronomie et astrologie, créé en équipe dans le cadre de l’option « Création d’entreprise ». Nous avons conçu les cartes, le plateau et les règles, testé le jeu lors de portes ouvertes et géré la production en petite série.",
    outils: "Illustrator, InDesign, Google Forms, Cursor, Marketing Mix, Word",
    images: ["astrolune.webp"],
    liens: [["Voir le site", "https://mmonnin.eleves.mediamatique.ch/astrolune/"], ["Présentation", "https://drive.google.com/file/d/19WGqwNuJpmqj34DBMVtgtIWNz84vX4gO/view?usp=sharing"]]
  },
  {
    id: "harry-potter",
    titre: "Harry Potter",
    enAvant: true,
    type: "Affiche de film",
    texte: "Affiche réalisée dans le cadre d’un cours de design, avec pour objectif de revisiter l’affiche d’un film en version minimaliste, en jouant sur les formes et les symboles.",
    outils: "Illustrator, InDesign",
    images: ["harry-potter.webp"],
    cadrage: "50% 100%", format: "15 / 14",
    liens: []
  },
  {
    id: "echecs",
    titre: "Échecs",
    enAvant: true,
    type: "Court-métrage",
    texte: "Court-métrage sur le thème des échecs : une partie entre deux personnages à la fois semblables et opposés. Le but est de donner envie de jouer et de refléter la dualité humaine.",
    outils: "Premiere Pro",
    images: ["echecs.webp"],
    liens: [["Voir le court-métrage", "https://youtu.be/kJ4QMZ_9dHs"]]
  },
  {
    id: "retromania",
    titre: "Retromania",
    type: "Affiche, roll-up, mascotte et bâche",
    texte: "Création d’une affiche publicitaire, d’un roll-up, d’une mascotte et d’une bâche pour une convention geek. Réalisés lors d’un cours interentreprises, ces supports visaient à promouvoir l’événement. Pour la mascotte, j’ai choisi de donner vie à une manette de jeux vidéo.",
    outils: "Illustrator, InDesign, Photoshop",
    images: ["retromania-tasses.webp", "retromania-affiche.webp", "retromania-rollup.webp", "retromania-mascotte.webp", "retromania-barriere.webp", "retromania-poster.webp"],
    liens: []
  },
  {
    id: "vent-dart",
    titre: "Vent d’art",
    type: "Site web",
    texte: "Site internet réalisé dans le cadre d’un projet semestriel, consistant à créer un site multipage pour une petite entreprise ou une association.",
    outils: "VS Code, XD, Photoshop, Illustrator",
    images: ["vent-dart.webp"],
    format: "1308 / 800",
    liens: [["Voir le site", "https://mdelay.eleves.mediamatique.ch/vent-dart/"]]
  },
  {
    id: "bangkok",
    titre: "Bangkok",
    type: "Brochure",
    texte: "Brochure sur Bangkok, mettant en avant ses attractions culturelles, son histoire et des informations pratiques pour les visiteurs.",
    outils: "InDesign, Photoshop",
    images: ["bangkok.webp", "bangkok-3.webp", "bangkok-7.webp", "bangkok-8.webp"],
    liens: [["Voir la brochure", "https://drive.google.com/file/d/1tvDpEM8V-v3hon8VXVhQ3fxjrLD5RMKd/view?usp=sharing"]]
  },
  {
    id: "italie",
    titre: "L’Italie en JavaScript",
    type: "Site interactif",
    texte: "Site interactif réalisé dans le cadre d’un cours sur JavaScript, avec des fonctionnalités dynamiques et une interaction avec l’utilisateur.",
    outils: "VS Code",
    images: ["italie.webp"],
    liens: [["Voir le site", "https://mdelay.eleves.mediamatique.ch/italie/"]]
  },
  {
    id: "media-life",
    titre: "Media Life",
    type: "Vidéo et réseaux sociaux",
    texte: "Création d’un dispositif digital complet pour la médiamatique : une vidéo YouTube, des posts Instagram et Facebook, et une analyse des performances. J’ai participé au tournage, au montage, au design et aux stratégies d’engagement.",
    outils: "Premiere Pro, Instagram, Facebook",
    images: ["media-life.webp"],
    liens: [["Voir la vidéo", "https://youtu.be/6FieoF26-zM"]]
  }
];
