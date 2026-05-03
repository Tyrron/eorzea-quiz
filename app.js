// ── Quiz data ──────────────────────────────────────────────────────────────

const questions = [
  // Part 1 — Race (Q1–Q6, 5 options each)
  {
    part: 1, num: 1,
    text: "Une nuit de tempête, quelqu'un frappe à votre porte. C'est un inconnu trempé, visiblement épuisé, qui ne dit rien.",
    options: [
      "Je l'invite à entrer sans question. On parlera après.",
      "Je reste sur le seuil et j'examine les alentours avant de faire quoi que ce soit.",
      "Je lui apporte ce dont il a besoin depuis le pas de la porte, mais je ne le fais pas entrer.",
      "Je lui pose une question directe. Sa réponse me dira tout ce que j'ai besoin de savoir.",
      "Je le fais entrer, je prépare quelque chose de chaud, et j'appelle un voisin."
    ],
    scores: ["R","M","E","L","H"]
  },
  {
    part: 1, num: 2,
    text: "Vous venez de gagner un pari important. La mise était risquée. Comment vous sentez-vous ?",
    options: [
      "Soulagé. J'en avais besoin — mais je ne suis pas sûr de recommencer.",
      "Satisfait. J'avais évalué les probabilités. C'était une décision raisonnée.",
      "Déjà en train de penser au prochain. C'est ça qui m'intéresse, le prochain.",
      "Neutre. C'était un défi à relever. Je l'ai relevé.",
      "Un peu coupable. L'autre a perdu autant que j'ai gagné."
    ],
    scores: ["H","L","M","E","R"]
  },
  {
    part: 1, num: 3,
    text: "On vous récompense pour un service rendu. Deux options s'offrent à vous.",
    options: [
      "Une somme en Gil suffisante pour six mois sans travail.",
      "Un titre honorifique dans la ville — pas de pouvoir, juste de la reconnaissance publique.",
      "L'accès à une bibliothèque privée contenant des textes introuvables ailleurs.",
      "La liberté de circuler dans une région normalement interdite.",
      "La garantie que vos proches seront protégés en votre absence."
    ],
    scores: ["L","H","E","M","R"]
  },
  {
    part: 1, num: 4,
    text: "Vous apprenez qu'un ami proche vous a menti — pas pour vous blesser, mais pour vous protéger d'une mauvaise nouvelle. Votre première réaction ?",
    options: [
      "De la colère. La protection non-demandée, c'est du mépris déguisé.",
      "De la compréhension. Il a mal jugé, mais ses intentions étaient bonnes.",
      "De la tristesse. Ce n'est pas le mensonge qui fait mal — c'est ce qu'il dit sur la confiance.",
      "De la curiosité. Qu'est-ce qu'il pensait que je n'étais pas capable d'entendre ?",
      "Un soulagement inattendu. Quelqu'un tient assez à moi pour mentir pour moi."
    ],
    scores: ["E","H","M","L","R"]
  },
  {
    part: 1, num: 5,
    text: "Deux chemins mènent à votre destination. Lequel choisissez-vous ?",
    options: [
      "Le plus court, même s'il traverse une zone peu fréquentée.",
      "Le plus fréquenté, même s'il est plus long — plus de gens, plus d'informations.",
      "Celui que les habitants locaux empruntent. Ils savent des choses que les cartes n'indiquent pas.",
      "Celui qui passe près d'un endroit que vous n'avez jamais vu. La mission peut attendre un détour.",
      "Celui que votre instinct indique, sans vraiment savoir pourquoi."
    ],
    scores: ["L","H","E","R","M"]
  },
  {
    part: 1, num: 6,
    text: "Si on devait vous décrire en trois mots, quel serait votre espoir secret ?",
    options: [
      "« Fiable. Présent. Solide. »",
      "« Brillant. Précis. Inattendu. »",
      "« Passionné. Généreux. Vivant. »",
      "« Libre. Instinctif. Sincère. »",
      "« Cultivé. Profond. Indéchiffrable. »"
    ],
    scores: ["R","L","H","M","E"]
  },

  // Part 2 — Class (Q7–Q12, 6 options each)
  {
    part: 2, num: 7,
    text: "Votre journée idéale quand vous n'avez rien d'obligatoire.",
    options: [
      "En compagnie de personnes qui comptent pour moi.",
      "À m'entraîner sur quelque chose que je n'ai pas encore maîtrisé.",
      "En explorant un endroit inconnu et en notant ce que j'y découvre.",
      "Dans la nature, à l'écoute — des plantes, des animaux, du vent.",
      "À me défouler physiquement, jusqu'à ne plus penser à rien.",
      "Plongé dans des textes que la plupart des gens éviteraient d'ouvrir."
    ],
    scores: ["Pa","CD","Ba","MB","Gu","MN"]
  },
  {
    part: 2, num: 8,
    text: "Un inconnu vous propose de l'information précieuse — en échange d'un secret qui vous appartient.",
    options: [
      "J'accepte. L'information m'appartient autant que le secret une fois l'échange fait.",
      "Je refuse. Certaines choses ne se monnayent pas.",
      "Je mens sur le secret et je prends l'information. S'il voulait la vérité, il demandait moins.",
      "Je négocie pour réduire ce que je dois donner en échange.",
      "Je lui propose autre chose — peut-être que mon aide vaut plus que ce secret.",
      "J'accepte, puis je raconte l'échange à mes compagnons ce soir. Ça fera un bon récit."
    ],
    scores: ["MN","Pa","Gu","CD","MB","Ba"]
  },
  {
    part: 2, num: 9,
    text: "Vous trouvez un journal intime dans les affaires d'un inconnu récemment décédé.",
    options: [
      "Je le lis. Les histoires des gens méritent d'être entendues, surtout celles qu'ils n'ont jamais pu raconter.",
      "Je le transmets à sa famille si je peux la retrouver. Ce n'est pas à moi.",
      "Je le lis en cherchant ce qu'il révèle que la personne n'aurait pas voulu révéler.",
      "Je jette un œil rapide pour voir s'il y a quelque chose d'utile, puis je le laisse là.",
      "Je le protège jusqu'à trouver les proches. Ce journal appartient à quelqu'un.",
      "Je note les éléments qui pourraient m'aider à comprendre ce qui s'est passé."
    ],
    scores: ["Ba","MB","MN","Gu","Pa","CD"]
  },
  {
    part: 2, num: 10,
    text: "Votre groupe doit traverser une foule hostile. Quelle est votre approche ?",
    options: [
      "En tête. Si ça tourne mal, mieux que ce soit sur moi que sur les autres.",
      "Je me fonds dans la foule et j'observe comment elle se déplace avant d'agir.",
      "Je me place entre les membres de mon groupe et la foule.",
      "Je cherche le meneur. Changer la tête change tout.",
      "Je trace mentalement le chemin le plus court et j'y guide tout le monde sans s'attarder.",
      "Je parle aux gens en bordure — comprendre leur état d'esprit aide à ne pas les brusquer."
    ],
    scores: ["Gu","Ba","Pa","MN","CD","MB"]
  },
  {
    part: 2, num: 11,
    text: "On vous demande de raconter votre meilleur souvenir.",
    options: [
      "Le jour où j'ai réussi quelque chose que tout le monde pensait impossible.",
      "Une victoire difficile où j'ai poussé mes limites au point de ne plus savoir où elles étaient.",
      "Un moment calme avec quelqu'un que j'aimais, sans rien d'autre que ça.",
      "Un moment étrange, imprévisible, que je n'aurais jamais pu inventer moi-même.",
      "C'est quelque chose que je garde pour moi. Pas tout se partage.",
      "Le jour où quelqu'un avait besoin de moi — et que j'étais là."
    ],
    scores: ["CD","Gu","MB","Ba","MN","Pa"]
  },
  {
    part: 2, num: 12,
    text: "Votre voyage touche à sa fin. Vous êtes presque arrivé.",
    options: [
      "Un calme profond. Tout le reste a toujours été secondaire.",
      "L'envie de comprendre ce que ce voyage signifiait vraiment. Pas la destination — le chemin.",
      "La satisfaction d'avoir accompli ce que je m'étais fixé. Et déjà l'envie du prochain.",
      "Le soulagement que tout le monde soit arrivé.",
      "L'envie de raconter. À qui ? N'importe qui qui veut entendre.",
      "L'énergie qui redescend. Un combat de plus, quelque part, bientôt."
    ],
    scores: ["MB","MN","CD","Pa","Ba","Gu"]
  }
];

// ── Result descriptions ─────────────────────────────────────────────────────

const races = {
  H: {
    name: "Hyur", icon: "⚔️", clans: "Midlandien · Highlander",
    quote: "S'adapter n'est pas une faiblesse. C'est la forme la plus honnête de l'intelligence.",
    desc: "Les Hyurs sont la race la plus répandue d'Éorzéa, divisée entre <strong>Midlandiens</strong> (nés dans les plaines et les villes, diplomates naturels) et <strong>Highlanders</strong> (grands et robustes, issus des cités fortifiées du nord). Ni le don le plus spectaculaire, ni la tradition la plus ancienne — mais une capacité à trouver leur place dans n'importe quel contexte.<br><br>Ce sont des gens ordinaires dans un monde extraordinaire, qui ont décidé que ça ne les arrêterait pas.",
    ingame: "Un Hyur est la page la plus libre — il peut venir de n'importe où, faire n'importe quoi, avoir n'importe quelle histoire. Ce n'est pas un manque d'identité. C'est une invitation.",
    dig: "Qu'est-ce qui vous distingue des autres Hyurs — qui, eux, ne se posent même pas cette question ?"
  },
  E: {
    name: "Élézen", icon: "📚", clans: "Forestier · Crépusculaire",
    quote: "Ce qui a duré mérite qu'on s'y arrête.",
    desc: "Grands, aux oreilles longues, aux traits fins, les Élézen portent leur héritage comme une armure. <strong>Forestiers</strong> (liés aux forêts de Gridania, aux Élémentaux, à la tradition druidique) ou <strong>Crépusculaires</strong> (nés dans les bibliothèques et les cours d'Ishgard ou d'Ul'dah), ils partagent un sens aigu de la dignité — et parfois, de l'orgueil.<br><br>On les dit distants. Ils sont surtout exigeants — envers eux-mêmes en premier.",
    ingame: "Un Élézen a presque toujours quelque chose qui pèse sur lui — une tradition à honorer, un nom à porter, quelque chose à surpasser ou à fuir. C'est souvent là que ses meilleures scènes se jouent.",
    dig: "Qu'est-ce que votre famille attendait de vous — et avez-vous l'intention de le faire ?"
  },
  L: {
    name: "Lalafell", icon: "🌟", clans: "Planisien · Dunois",
    quote: "Ne sous-estimez jamais ce qui vous arrive à l'épaule.",
    desc: "Petits, ronds, aux yeux immenses — les Lalafells ressemblent à des enfants. Ils n'ont plus la patience de corriger les gens là-dessus. <strong>Planisiens</strong> (cultivateurs, commerçants, doigts dans tous les marchés) ou <strong>Dunois</strong> (savants, alchimistes, calculateurs nés), ils ont développé des intelligences aiguisées dans un monde qui les prend constamment de haut.<br><br>Ce sont les meilleurs stratèges, les meilleurs négociants — précisément parce qu'on les voit venir trop tard.",
    ingame: "Un Lalafell a souvent quelque chose à prouver. Mais il a aussi appris à choisir ses batailles. Et à les gagner.",
    dig: "La dernière fois que quelqu'un vous a sous-estimé — qu'avez-vous fait de cette erreur ?"
  },
  M: {
    name: "Miqo'te", icon: "🌙", clans: "Chercheur du Soleil · Gardien de la Lune",
    quote: "La confiance est une décision. Pas un réflexe.",
    desc: "Mi-humains, mi-félins — oreilles pointues, queue expressive, yeux en fente. Les Miqo'tes naviguent entre deux héritages : <strong>Chercheurs du Soleil</strong> (chasseurs diurnes, clans matriarcaux nomades, instinct prédateur) et <strong>Gardiens de la Lune</strong> (nocturnes, solitaires, liés aux ancêtres et aux esprits). Même physiologie, pas la même âme.<br><br>Ce qui les unit : une indépendance farouche, et des réflexes qu'aucune formation ne remplace.",
    ingame: "Un Miqo'te choisit <em>toujours</em> à qui il fait confiance. Cette décision, une fois prise, est absolue. C'est leur force — et parfois leur point de rupture.",
    dig: "À qui avez-vous accordé votre confiance sans retenue — et est-ce que vous le regrettez ?"
  },
  R: {
    name: "Roegadyn", icon: "🌊", clans: "Loup des Mers · Hellsgarde",
    quote: "La montagne qui choisit de bouger.",
    desc: "Massifs, puissants, avec des noms qui sonnent comme des tempêtes — les Roegadyns remplissent une pièce avant même d'avoir parlé. <strong>Loups des Mers</strong> (marins, guerriers, enfants de Limsa Lominsa, chants de bataille) ou <strong>Hellsgarde</strong> (gardiens volcaniques, half-mystiques, voix graves comme des cavernes), ils portent une loyauté qui peut déplacer des montagnes.<br><br>Sous la force : une sensibilité que beaucoup ne voient jamais.",
    ingame: "Un Roegadyn porte souvent quelque chose de lourd — une promesse, une dette, une personne à retrouver. Il le porte sans jamais le montrer. Jusqu'au moment où il ne peut plus.",
    dig: "Qu'est-ce que vous avez promis — et à qui ?"
  }
};

const clansByRace = {
  H: ["Midlandien", "Highlander"],
  E: ["Forestier", "Crépusculaire"],
  L: ["Planisien", "Dunois"],
  M: ["Chercheur du Soleil", "Gardien de la Lune"],
  R: ["Loup des Mers", "Hellsgarde"]
};

const classes = {
  Pa: {
    name: "Gladiateur", icon: "🛡️", role: "Tank",
    quote: "L'épée protège. Le bouclier sauve.",
    desc: "Le Gladiateur est le gardien de la table. Il ne cherche pas la gloire — il cherche à faire rentrer tout le monde. Épée et bouclier, foi en quelque chose de plus grand que lui. Il absorbe ce que les autres ne peuvent pas encaisser.",
    ingame: "Vous êtes en première ligne. Les ennemis vous ciblent en priorité — et c'est exactement ce que vous voulez.",
    dig: "Qui ou quoi protégez-vous, au fond ?"
  },
  CD: {
    name: "Lancier", icon: "🗡️", role: "DPS Mêlée",
    quote: "Il y a toujours un niveau de plus.",
    desc: "Le Lancier est un combattant de précision et de conviction. Sa lance n'est pas une arme — c'est l'expression d'un idéal. Frappes précises et postures fluides, Aether canalisé dans chaque mouvement. Il ne s'arrête jamais de chercher la limite suivante.",
    ingame: "Vous frappez fort et vite. Vos techniques percent les défenses ennemies — utile contre certains adversaires de la campagne.",
    dig: "Pour quoi avez-vous juré de ne jamais reculer ?"
  },
  Ba: {
    name: "Archer", icon: "🏹", role: "DPS à Distance",
    quote: "Une flèche peut tuer. Une histoire peut changer le cours d'une guerre.",
    desc: "L'Archer observe, s'adapte, et comprend que précision et sang-froid partagent le même rythme. Il reste à distance — pas par lâcheté, mais parce que voir l'ensemble du tableau lui permet de soutenir ses alliés là où ça compte.",
    ingame: "Vous frappez depuis l'arrière tout en renforçant vos alliés. Vous êtes celui qui voit la bataille de loin — et qui la raconte après.",
    dig: "Quelle est l'histoire que vous voulez pouvoir raconter à la fin de tout ça ?"
  },
  MB: {
    name: "Conjurateur", icon: "✨", role: "Healer",
    quote: "Guérir n'est pas passif. C'est choisir de se battre pour la vie.",
    desc: "Le Conjurateur puise dans les Élémentaux et les courants Aéthériques naturels. À Gridania, on apprend à écouter avant de parler. Ceux qui maîtrisent cette voie peuvent soigner et protéger avec une force que peu égalent.",
    ingame: "Vous maintenez le groupe en vie. Sans vous, les combats se terminent mal. Avec vous, on revient de l'impossible.",
    dig: "Qu'est-ce que vous avez perdu que vous ne pouvez pas soigner vous-même ?"
  },
  Gu: {
    name: "Maraudeur", icon: "🪓", role: "Tank alternatif",
    quote: "La rage n'est pas un défaut. C'est une ressource.",
    desc: "Le Maraudeur ne combat pas — il libère quelque chose. Une énergie intérieure, une furie contrôlée que peu comprennent. Hache en main, instinct à nu. Pas de beauté dans ça — juste de l'efficacité brutale et une honnêteté que les armes élégantes ne peuvent pas offrir.",
    ingame: "Vous encaissez, vous faites du mal, vous ne mourez pas facilement. Plus brut que le Gladiateur — moins de foi, plus de furie.",
    dig: "D'où vient votre rage — et est-ce que vous voulez vraiment qu'elle s'arrête ?"
  },
  MN: {
    name: "Occultiste", icon: "💜", role: "DPS Magique",
    quote: "La puissance a un prix. Je le paie.",
    desc: "L'Occultiste puise dans des sources Aéthériques que d'autres évitent par prudence — ou par peur. Sa magie est destructrice, massive, épuisante. Elle coûte quelque chose. Il le sait depuis longtemps. Il continue quand même.",
    ingame: "Vous faites les dégâts les plus importants de la table. En échange, vous êtes fragile — et vos sorts les plus puissants ont un coût.",
    dig: "Où est votre limite — et avez-vous l'intention de la respecter ?"
  }
};

// ── Lore aléatoire ──────────────────────────────────────────────────────────

const originsByRace = {
  H: [
    "Les bas-fonds d'Ul'dah, entre les marchands et les mendiants.",
    "Un village de fermiers aux portes de la Forêt de Dravania.",
    "Les rues animées de Limsa Lominsa, fils de docker.",
    "Un hameau des Terres centrales, disparu dans la Calamité.",
    "Les hautes terres d'Ala Mhigo, avant la chute.",
    "Un orphelinat de Gridania, sans mémoire de sa famille.",
    "Une caravane marchande qui parcourait la Thanalan.",
    "Un fort de garnison à la frontière — fils de soldat, petit-fils de soldat."
  ],
  E: [
    "Les bibliothèques d'Ishgard, parmi les parchemins et les silences.",
    "La Forêt du Bois Noir, au service des Élémentaux depuis l'enfance.",
    "Une maison noble d'Ishgard tombée en disgrâce après le schisme.",
    "Les Archives nationales d'Ul'dah, copiste de métier.",
    "La Forêt sans loi, loin de tout clan et de toute tradition.",
    "Un couvent de Gridania où la tradition était loi.",
    "Une tour de guet isolée dans les Monts Coerthas, seul garde d'un col oublié."
  ],
  L: [
    "Les marchés souterrains d'Ul'dah, entre deux transactions douteuses.",
    "Un comptoir commercial flottant entre Limsa Lominsa et Vesper Bay.",
    "Un laboratoire alchimique d'Ul'dah, assistant de maître depuis l'âge de sept ans.",
    "Les steppes de Thanalan, clan nomade de marchands ambulants.",
    "Un port de pêche de La Noscea, sac sur le dos depuis l'enfance.",
    "Les archives fiscales d'une grande guilde — comptable de nuit, observateur de jour."
  ],
  M: [
    "Les forêts de Gridania, au sein d'un clan de chasseurs.",
    "Le Désert de Sagolii, sous un soleil qui ne pardonne pas.",
    "Les ruines d'un ancien camp de clan, seul survivant.",
    "Un clan nomade des Terres centrales, dispersé par la Calamité.",
    "Les grottes de La Noscea orientale, loin des villes et de leurs règles.",
    "Les sous-bois de la Forêt des Jalouses, là où les Élémentaux parlent encore."
  ],
  R: [
    "Les docks de Limsa Lominsa — matelot avant de marcher.",
    "Un navire marchand naufragé dont il était le seul rescapé.",
    "Les forges des Terres du Temps Mort, apprenti forgeron dès l'enfance.",
    "Un temple familial creusé dans la roche volcanique du Coerthas.",
    "Une flotte marchande reconvertie en milice côtière après la Calamité.",
    "La salle de banquet d'une confrérie de marins, entre les chants et les tempêtes."
  ]
};

const calamitePool = [
  "Ma famille. Toute ma famille. En une seule nuit.",
  "Mon maître — le seul qui croyait en moi.",
  "Mon village. Il n'en reste rien, même pas les fondations.",
  "Mon frère aîné, dont je n'ai jamais retrouvé le corps.",
  "Ma foi. Ce que je croyais juste ne l'était pas.",
  "Mes souvenirs. Il me reste des fragments, rien de plus.",
  "Mon nom. Ma réputation. Ce que j'étais avant.",
  "La personne que j'aimais. Elle ne s'est jamais réveillée.",
  "Mon mentor, et avec lui tout ce que je savais faire.",
  "L'endroit où je voulais finir ma vie. Il n'existe plus.",
  "Mes parents — mais surtout le visage qu'ils avaient quand ils me regardaient.",
  "Rien de visible. C'est ce qui est le plus dur à expliquer.",
  "Mon compagnon d'armes, mort pour couvrir ma fuite.",
  "Mes certitudes. Depuis, je ne suis sûr de rien."
];

const quetePool = [
  "Comprendre pourquoi c'est moi qui ai survécu.",
  "Quelqu'un à qui je dois une dette — que je rembourserai.",
  "Un sens à tout ça. Un seul suffirait.",
  "La personne qui m'a trahi. Je ne l'ai pas oubliée.",
  "Une raison de rester, à défaut de raison de partir.",
  "Assez de Gil pour tout recommencer ailleurs, sans regarder derrière.",
  "Prouver à ma famille qu'ils ont eu tort de me sous-estimer.",
  "La vérité sur ce qui s'est vraiment passé cette nuit-là.",
  "Un endroit où mes compétences servent à autre chose qu'à survivre.",
  "Le visage de celui qui a donné l'ordre.",
  "Quelque chose en quoi croire — vraiment croire.",
  "La paix. Juste ça.",
  "Une mort utile, à défaut d'une vie utile.",
  "L'endroit où tout recommencer depuis zéro, sans personne qui me connaisse."
];

const defautPool = [
  "Je mens quand la vérité est plus simple et moins utile.",
  "Je disparais quand les gens commencent à trop compter sur moi.",
  "Je prends des décisions pour les autres sans leur demander.",
  "Je ne sais pas m'arrêter. Sur rien.",
  "J'ai besoin d'avoir raison. Même quand ça ne change rien.",
  "Je fais confiance trop vite, ou jamais du tout — pas de milieu.",
  "Je garde tout pour moi jusqu'à ce que ça déborde.",
  "Je blague sur les choses graves. Les gens n'apprécient pas toujours.",
  "Je juge les gens avant qu'ils aient ouvert la bouche.",
  "Je m'énerve trop vite, et trop fort.",
  "Je ne demande pas d'aide. C'est un principe. C'est aussi un problème.",
  "Je m'attache aux mauvaises personnes pour les mauvaises raisons.",
  "Je cherche l'approbation des gens que je méprise.",
  "Je mens tellement facilement que je ne sais plus quand je le fais."
];

// ── Noms par race ───────────────────────────────────────────────────────────

const namesByRace = {
  // Hyur — prénom européen médiéval (Midlandien) ou nordique (Highlander) + nom de famille
  H: {
    first: [
      "Aldric","Tristan","Roland","Henri","Conrad","Édouard","Gaston","Rémi","Luc","Bertrand",
      "Élise","Margot","Isabelle","Adèle","Camille","Céline","Violette","Nadia","Brigitte",
      "Gunnar","Erikur","Thorwald","Hadulf","Reinhardt","Ulric",
      "Sigrun","Astrid","Valdis","Freya","Brunhilde","Ylva"
    ],
    last: [
      "Dumont","Leblanc","Fortin","Beaumont","Laforêt","Deschamps","Laurent","Moreau","Renard","Dupont",
      "Aldynn","Ironborn","Stormwall","Grayrock","Coldmere","Blackholm","Ironmantle","Stonecroft"
    ]
  },
  // Élézen — prénom élégant français/elfique + particule nobiliaire
  E: {
    first: [
      "Sylvain","Aymeric","Estinien","Haurchefant","Florent","Rambroes","Valkest","Alphonse","Arborant",
      "Sylvaine","Florentine","Ysayle","Elenviane","Lisette","Amarante","Rosaire","Cressida","Violane","Célindre"
    ],
    last: [
      "de Fortemps","de Borel","d'Ardenne","de Valois","Orchandre","Malbranque","Valcourt",
      "de Beaumont","Lacroix","de Montfort","Bellefleur","de Courcelles","de Silvaine"
    ]
  },
  // Lalafell — les deux parties suivent le schéma de syllabes doublées
  L: {
    first: [
      "Papalymo","Mimido","Nonoji","Gugulymo","Totodi","Pipino","Babamo","Sosoru","Pupucu","Lilimo",
      "Tataru","Momodi","Nanamo","Pipiro","Mimose","Lulutsu","Kukumo","Dodola","Rururuta","Susukiru"
    ],
    last: [
      "Totolymo","Bibimu","Nononji","Gugugi","Pipiron","Rururu","Sosomiru","Dododai","Pupumo","Nananai","Mimiru","Kukurun"
    ]
  },
  // Miqo'te — prénom à préfixe tribal (Chercheur) ou court (Gardien) + nom de clan court
  M: {
    first: [
      "A'rahn","B'shala","D'zhuri","F'naya","H'kahn","J'thola","K'lhei","L'shen",
      "M'dholi","N'rhuno","Q'yahn","T'zhara","U'vhoa","V'nami","X'aela","Y'zhul","Z'rhun",
      "Lhei","Nhagi","Mhachi","Ganen","Yhull","Nhung","Mhig","Tsuyu","Lhawa"
    ],
    last: [
      "Rhul","Tia","Mheg","Ohra","Thal","Pham","Lhul","Moen","Aht","Dholi","Zhuri","Nunh","Yahl"
    ]
  },
  // Roegadyn — composés vieux-norrois + suffixe -syn (fils de) / -wyn (fille de)
  R: {
    first: [
      "Bloefhis","Skaenswys","Dryhten","Aentbyrm","Brynngarl","Hrethric","Dunstan","Blanstyr",
      "Merlwyb","Swyrgeim","Bloegeim","Styrnlona","Rhotbryda","Hraesvelg","Grynewyb"
    ],
    last: [
      "Bloefwyn","Skaewyn","Drytwyn","Aentwyn","Brynnwyn","Hrethwyn","Dunwyn","Blanwyn","Merlwyn",
      "Bloefsyn","Skaesyn","Drytsyn","Aentsyn","Brynnsyn","Hrethsyn","Dunsyn","Merlsyn","Swyrsyn"
    ]
  }
};

// ── State ───────────────────────────────────────────────────────────────────

let currentIndex    = 0;
let answers         = new Array(12).fill(null);
let computedRaces   = [];
let computedClasses = [];
let selectedRace    = null;
let selectedClass   = null;

// ── Navigation ──────────────────────────────────────────────────────────────

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startQuiz() {
  currentIndex = 0;
  answers = new Array(12).fill(null);
  renderQuestion(0);
  showScreen('screen-question');
}

function restartQuiz() { startQuiz(); }

function prevQuestion() {
  if (currentIndex === 0) return;
  currentIndex--;
  renderQuestion(currentIndex);
}

function nextQuestion() {
  if (answers[currentIndex] === null) return;

  if (currentIndex === 5) {
    // End of Part 1 — show transition
    showScreen('screen-transition');
    return;
  }

  if (currentIndex === 11) {
    renderResults();
    showScreen('screen-results');
    return;
  }

  currentIndex++;
  renderQuestion(currentIndex);
}

function continueToPartTwo() {
  currentIndex = 6;
  renderQuestion(6);
  showScreen('screen-question');
}

// ── Question rendering ──────────────────────────────────────────────────────

function renderQuestion(index) {
  const q = questions[index];

  // Progress bar (0% on Q1, 100% after Q12)
  document.getElementById('progress-fill').style.width = (index / 12 * 100) + '%';

  document.getElementById('part-label').textContent =
    q.part === 1 ? 'PARTIE 1 — QUI ÊTES-VOUS ?' : 'PARTIE 2 — QUELLE EST VOTRE VOIE ?';
  document.getElementById('q-counter').textContent = `Question ${q.num} / 12`;
  document.getElementById('q-text').textContent = q.text;

  const list = document.getElementById('options-list');
  list.innerHTML = '';
  q.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-card' + (answers[index] === i ? ' selected' : '');
    btn.innerHTML = `<span class="opt-num">${i + 1}</span><span>${text}</span>`;
    btn.addEventListener('click', () => pickOption(index, i));
    list.appendChild(btn);
  });

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  btnPrev.style.visibility = index === 0 ? 'hidden' : 'visible';
  btnNext.disabled = answers[index] === null;
  btnNext.textContent = index === 11 ? 'Voir mes résultats →' : 'Suivant →';
}

function pickOption(questionIndex, optionIndex) {
  answers[questionIndex] = optionIndex;
  document.querySelectorAll('.option-card').forEach((card, i) => {
    card.classList.toggle('selected', i === optionIndex);
  });
  document.getElementById('btn-next').disabled = false;
}

// ── Scoring ─────────────────────────────────────────────────────────────────

function calculateResults() {
  const raceCount  = {};
  const classCount = {};

  for (let i = 0; i < 6; i++) {
    if (answers[i] !== null) {
      const key = questions[i].scores[answers[i]];
      raceCount[key] = (raceCount[key] || 0) + 1;
    }
  }
  for (let i = 6; i < 12; i++) {
    if (answers[i] !== null) {
      const key = questions[i].scores[answers[i]];
      classCount[key] = (classCount[key] || 0) + 1;
    }
  }

  const maxRace  = Math.max(...Object.values(raceCount));
  const maxClass = Math.max(...Object.values(classCount));

  return {
    topRaces:   Object.keys(raceCount).filter(k => raceCount[k]  === maxRace),
    topClasses: Object.keys(classCount).filter(k => classCount[k] === maxClass)
  };
}

// ── Results rendering ───────────────────────────────────────────────────────

function resultCardHtml(data, isClass) {
  return `
    <div class="result-card">
      <span class="rc-icon">${data.icon}</span>
      <div class="rc-name">${data.name}</div>
      ${!isClass ? `<div class="rc-sub">Clans : ${data.clans}</div>` : ''}
      ${isClass ? `<span class="rc-role">${data.role}</span>` : ''}
      <div class="rc-quote">« ${data.quote} »</div>
      <div class="rc-desc">${data.desc}</div>
      <div class="rc-ingame">
        <div class="rc-ingame-label">En jeu</div>
        <div>${data.ingame}</div>
      </div>
      <div class="rc-dig">
        <div class="rc-dig-label">À creuser</div>
        <div class="rc-dig-q">${data.dig}</div>
      </div>
    </div>`;
}

function renderResults() {
  const { topRaces, topClasses } = calculateResults();

  computedRaces   = topRaces;
  computedClasses = topClasses;
  selectedRace    = topRaces[0];
  selectedClass   = topClasses[0];

  // Build dropdown options — mark computed results with ★
  const raceOptions = Object.entries(races).map(([k, r]) =>
    `<option value="${k}"${k === selectedRace ? ' selected' : ''}>${r.name}${computedRaces.includes(k) ? ' ★' : ''}</option>`
  ).join('');

  const classOptions = Object.entries(classes).map(([k, c]) =>
    `<option value="${k}"${k === selectedClass ? ' selected' : ''}>${c.name}${computedClasses.includes(k) ? ' ★' : ''}</option>`
  ).join('');

  document.getElementById('results-content').innerHTML = `
    <div class="result-section">
      <div class="section-header">
        <div class="section-label">Votre Race</div>
        <div class="section-controls">
          <select class="result-select" id="race-select" onchange="changeRace(this.value)">${raceOptions}</select>
          <button class="btn-reset" id="reset-race" onclick="resetRace()">↩ Résultat du test</button>
        </div>
      </div>
      <div id="race-card">${resultCardHtml(races[selectedRace], false)}</div>
    </div>

    <div class="gold-rule"></div>

    <div class="result-section">
      <div class="section-header">
        <div class="section-label">Votre Classe</div>
        <div class="section-controls">
          <select class="result-select" id="class-select" onchange="changeClass(this.value)">${classOptions}</select>
          <button class="btn-reset" id="reset-class" onclick="resetClass()">↩ Résultat du test</button>
        </div>
      </div>
      <div id="class-card">${resultCardHtml(classes[selectedClass], true)}</div>
    </div>`;

  // Hide reset buttons — selection already matches computed result
  document.getElementById('reset-race').style.visibility  = 'hidden';
  document.getElementById('reset-class').style.visibility = 'hidden';

  syncSheet();
}

function changeRace(key) {
  selectedRace = key;
  document.getElementById('race-card').innerHTML = resultCardHtml(races[key], false);
  document.getElementById('reset-race').style.visibility =
    computedRaces.includes(key) ? 'hidden' : 'visible';
  syncSheet();
}

function resetRace() {
  selectedRace = computedRaces[0];
  document.getElementById('race-select').value = selectedRace;
  changeRace(selectedRace);
}

function changeClass(key) {
  selectedClass = key;
  document.getElementById('class-card').innerHTML = resultCardHtml(classes[key], true);
  document.getElementById('reset-class').style.visibility =
    computedClasses.includes(key) ? 'hidden' : 'visible';
  syncSheet();
}

function resetClass() {
  selectedClass = computedClasses[0];
  document.getElementById('class-select').value = selectedClass;
  changeClass(selectedClass);
}

function generateName() {
  const pool = namesByRace[selectedRace];
  if (!pool) return;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  document.getElementById('sf-nom').textContent = `${pick(pool.first)} ${pick(pool.last)}`;
}

function toggleInfo(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = !el.hidden;
}

function generateField(id, pool) {
  if (!pool?.length) return;
  document.getElementById(id).textContent = pool[Math.floor(Math.random() * pool.length)];
}

function generateOrigin()  { generateField('sf-origine',  originsByRace[selectedRace]); }
function generateCalamite(){ generateField('sf-calamite', calamitePool); }
function generateQuete()   { generateField('sf-quete',    quetePool); }
function generateDefaut()  { generateField('sf-defaut',   defautPool); }

function syncSheet() {
  document.getElementById('sf-race').textContent  = races[selectedRace].name;
  document.getElementById('sf-class').textContent = classes[selectedClass].name;

  const clanSelect = document.getElementById('sf-clan');
  const current = clanSelect.value;
  const clans = clansByRace[selectedRace] || [];
  clanSelect.innerHTML = clans.map(c => `<option value="${c}">${c}</option>`).join('');
  if (clans.includes(current)) clanSelect.value = current;
}

// ── Export ──────────────────────────────────────────────────────────────────

async function exportResults() {
  const btn = document.querySelector('.btn-export');
  btn.textContent = 'Génération en cours…';
  btn.disabled = true;

  const val = id => {
    const el = document.getElementById(id);
    if (!el) return '';
    return el.tagName === 'SELECT' ? el.value : el.textContent.trim();
  };

  const S  = 'font-family:Cinzel,Palatino Linotype,serif;font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:#706a5e;margin-bottom:5px';
  const V  = v => `color:${v ? '#ede4d2' : '#4a4540'};font-style:${v ? 'normal' : 'italic'};border-bottom:1px solid #252740;padding-bottom:7px;min-height:26px;font-size:1rem`;
  const stat = (label, v) => `<div><div style="${S}">${label}</div><div style="${V(v)}">${v || '—'}</div></div>`;
  const field = (label, v) => `
    <div style="margin-bottom:20px">
      <div style="${S}">${label}</div>
      <div style="${V(v)};min-height:32px">${v || '—'}</div>
    </div>`;

  const card = document.createElement('div');
  card.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:680px;padding:44px 40px;background:#080a10;font-family:Crimson Text,Georgia,serif;color:#cec6b4;font-size:18px;line-height:1.7';

  card.innerHTML = `
    <div style="text-align:center;margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid rgba(200,168,75,.35)">
      <div style="font-size:1.8rem;color:#c8a84b;margin-bottom:8px">◆</div>
      <div style="font-family:Cinzel,Palatino Linotype,serif;font-size:1.35rem;font-weight:700;color:#e8ca70;letter-spacing:.12em;text-transform:uppercase">Fiche d'Aventurier</div>
      <div style="font-family:Cinzel,serif;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:#706a5e;margin-top:6px">Eorzea Adventures</div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 32px;margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.05)">
      ${stat("Race",   val('sf-race'))}
      ${stat("Classe", val('sf-class'))}
      ${stat("Clan",   val('sf-clan'))}
      ${stat("Nom",    val('sf-nom'))}
    </div>

    ${field("D'où viens-tu ?",              val('sf-origine'))}
    ${field("Ce que la Calamité t'a pris",  val('sf-calamite'))}
    ${field("Ce que tu cherches",           val('sf-quete'))}
    ${field("Ton défaut le plus visible",   val('sf-defaut'))}

    <div style="text-align:center;font-family:Cinzel,serif;font-size:.62rem;letter-spacing:.14em;color:#706a5e;margin-top:24px;padding-top:16px;border-top:1px solid rgba(200,168,75,.2)">
      Eorzea Adventures — Campagne TTRPG Final Fantasy XIV
    </div>`;

  document.body.appendChild(card);

  try {
    const canvas = await html2canvas(card, {
      backgroundColor: '#080a10',
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false
    });
    const link = document.createElement('a');
    link.download = 'eorzea-fiche.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  } finally {
    document.body.removeChild(card);
    btn.textContent = '⬇ Exporter la fiche';
    btn.disabled = false;
  }
}
