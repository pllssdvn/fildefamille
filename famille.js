/*
  FIL DE FAMILLE — fichier de données d'une famille
  ---------------------------------------------------
  C'est le SEUL fichier à remplacer pour créer le site d'un nouveau client
  (avec le dossier photos/). Le reste du site (index.html, assets/) ne change pas.

  Famille de démonstration : les Roussel. Tous les personnages, lieux-dits,
  commerces et souvenirs sont FICTIFS.
*/
window.FAMILLE = {

  /* ---------- Réglages généraux ---------- */
  nom: "Roussel",
  titre: "Les Roussel",
  sousTitre: "Du Vercors à la Croix-Rousse, cinq générations autour d'un noyer",
  periode: "1889 – aujourd'hui",
  photoAccueil: "photos/vercors.svg",
  legendeAccueil: "Le hameau des Combes, dans le Vercors, vers 1910",
  citationAccueil: {
    texte: "On ne coupe pas un noyer qu'on n'a pas planté. On le garde pour ceux qui viendront.",
    auteur: "Émile Roussel, à son fils Lucien, 1946"
  },

  /* Bandeau et section « Fil de famille » : true sur la démo, false chez un client */
  demo: {
    actif: true,
    email: "mr.fht.studio@gmail.com",
    telephone: "",      // ex. "06 00 00 00 00"
    lienDevis: ""       // ex. lien d'un formulaire Tally ; laissé vide = formulaire intégré
  },

  /* ---------- Les personnes ----------
     id unique, prénom, nom, nomNaissance (facultatif), naissance, deces (null si vivant),
     lieux, metier, resume (une phrase), bio (paragraphes), photos (ids) */
  personnes: [
    { id: "emile", prenom: "Émile", nom: "Roussel", naissance: 1889, deces: 1961, genre: "h",
      lieux: "Les Combes (Vercors)", metier: "Cultivateur de noix",
      resume: "Le premier à avoir planté les noyers des Combes.",
      bio: [
        "Émile naît en 1889 dans la ferme de ses parents, au hameau des Combes, à 900 mètres d'altitude. À douze ans, il quitte l'école pour garder les chèvres et aider à la récolte des noix, qu'on descend à dos de mulet jusqu'au marché de la vallée.",
        "Mobilisé en août 1914, il passe quatre ans au front. Il écrit 212 lettres à Joséphine, la fille du meunier, qu'il a connue à la fête du village. Il n'en parlera presque jamais, sauf pour dire qu'il gardait toujours une noix dans sa poche « pour se souvenir de l'odeur de la maison ».",
        "Revenu en 1919, il épouse Joséphine et plante quarante noyers sur la pente derrière la ferme. Trente d'entre eux sont encore debout aujourd'hui."
      ],
      photos: ["emile1916", "mariage1919", "ferme1910"] },

    { id: "josephine", prenom: "Joséphine", nom: "Roussel", nomNaissance: "Arnaud", naissance: 1893, deces: 1979, genre: "f",
      lieux: "Les Combes (Vercors)", metier: "Fermière, puis gardienne des lettres",
      resume: "Celle qui a gardé les 212 lettres de la guerre.",
      bio: [
        "Fille du meunier de Pont-des-Combes, Joséphine est la seule de sa fratrie à avoir son certificat d'études. Pendant la guerre, elle répond à chaque lettre d'Émile, souvent le soir, à la lueur de la lampe à pétrole.",
        "Elle range les lettres dans une boîte à biscuits en fer, nouée d'un ruban bleu. La boîte passera à sa fille Odette, puis à sa petite-fille Jacqueline. C'est elle qui a permis de reconstituer une grande partie de cette histoire."
      ],
      photos: ["mariage1919", "lettres"] },

    { id: "lucien", prenom: "Lucien", nom: "Roussel", naissance: 1921, deces: 2004, genre: "h",
      lieux: "Les Combes, puis Lyon (Croix-Rousse)", metier: "Typographe",
      resume: "Le fils qui est descendu à la ville et qui composait les journaux à la main.",
      bio: [
        "Lucien grandit entre les noyers et l'école du village, où son institutrice remarque qu'il « a la patience des gens qui aiment les lettres ». En 1944, à vingt-trois ans, il monte le ravitaillement aux maquisards du plateau, caché sous des sacs de noix.",
        "En 1946, au bal du 14 juillet, il invite à danser une jeune Grenobloise en vacances : Marie-Louise. Ils se marient l'année suivante.",
        "En 1952, ils s'installent à Lyon. Lucien entre comme typographe à l'imprimerie Mercier, sur les pentes de la Croix-Rousse. Pendant trente ans, il compose à la main des faire-part, des affiches et des journaux de quartier, lettre de plomb après lettre de plomb."
      ],
      photos: ["bal1946", "imprimerie1958"] },

    { id: "odette", prenom: "Odette", nom: "Roussel", naissance: 1924, deces: 2019, genre: "f",
      lieux: "Les Combes (Vercors)", metier: "Nucicultrice",
      resume: "Celle qui est restée à la ferme et qui a tenu les noyers pendant quarante ans.",
      bio: [
        "Quand son frère part pour Lyon, Odette reste aux Combes avec ses parents. Elle ne se marie pas, et dit en riant qu'elle a « épousé quarante noyers ».",
        "Chaque été, elle accueille toute la famille à la ferme. Les petits-enfants se souviennent de ses tartines au miel, de son chapeau de paille et des noix qu'il fallait casser avant d'avoir le droit d'aller se baigner dans la rivière."
      ],
      photos: ["ferme1910", "vacances1975"] },

    { id: "marielouise", prenom: "Marie-Louise", nom: "Roussel", nomNaissance: "Bonnet", naissance: 1925, deces: 2016, genre: "f",
      lieux: "Grenoble, puis Lyon (Croix-Rousse)", metier: "Couturière, puis mercière",
      resume: "La couturière qui a ouvert la mercerie Au Fil d'Or.",
      bio: [
        "Marie-Louise grandit à Grenoble, où sa mère est couturière. Elle apprend à coudre avant d'apprendre à lire, et ne se sépare jamais de son dé à coudre en argent.",
        "En 1962, elle ouvre une petite mercerie rue d'Austerlitz, à la Croix-Rousse : Au Fil d'Or. On y trouve des boutons, des rubans, de la laine, et surtout Marie-Louise, qui connaît le prénom de tout le quartier.",
        "Elle garde dans un grand bocal un bouton de chaque vêtement de la famille. À chaque naissance, le nouveau-né « choisit » le sien. Le bocal est aujourd'hui chez sa fille Jacqueline."
      ],
      photos: ["bal1946", "mercerie1962"] },

    { id: "jacqueline", prenom: "Jacqueline", nom: "Benali", nomNaissance: "Roussel", naissance: 1949, deces: null, genre: "f",
      lieux: "Lyon", metier: "Institutrice",
      resume: "L'institutrice qui a rencontré Ahmed à la mercerie de sa mère.",
      bio: [
        "Jacqueline passe son enfance derrière le comptoir de la mercerie, à trier les boutons par couleur. Elle devient institutrice en 1971 et enseigne trente-cinq ans dans la même école du quartier.",
        "En 1974, un jeune imprimeur vient à la mercerie chercher un bouton pour sa veste : Ahmed. Il revient la semaine suivante pour un deuxième bouton, puis pour un troisième. Ils se marient en 1976."
      ],
      photos: ["mercerie1962", "mariage1976", "reunion2019"] },

    { id: "ahmed", prenom: "Ahmed", nom: "Benali", naissance: 1946, deces: null, genre: "h",
      lieux: "Constantine, puis Lyon", metier: "Imprimeur",
      resume: "L'apprenti de Lucien, devenu son gendre.",
      bio: [
        "Ahmed naît à Constantine en 1946. Il arrive à Lyon en 1968, avec une valise et l'adresse d'un cousin. Une semaine plus tard, il entre comme apprenti à l'imprimerie Mercier, où un certain Lucien Roussel lui apprend le métier.",
        "Lucien lui offre, le jour de ses vingt-cinq ans, un caractère de plomb : la lettre A, « pour Ahmed, et pour l'avenir ». Ahmed l'a toujours dans sa poche. Il a dirigé l'imprimerie de 1990 à sa retraite."
      ],
      photos: ["imprimerie1958", "mariage1976", "reunion2019"] },

    { id: "michel", prenom: "Michel", nom: "Roussel", naissance: 1953, deces: null, genre: "h",
      lieux: "Lyon, puis Les Combes", metier: "Nuciculteur",
      resume: "Celui qui est remonté aux Combes pour replanter les noyers.",
      bio: [
        "Né à Lyon, Michel passe tous ses étés chez sa tante Odette. En 1980, il quitte son poste de comptable pour s'installer aux Combes et reprendre la ferme.",
        "Il replante cent vingt noyers et obtient la première récolte certifiée en 1991. Il dit que les arbres de son grand-père Émile sont « les anciens du conseil »."
      ],
      photos: ["vacances1975", "noyers1985", "reunion2019"] },

    { id: "anne", prenom: "Anne", nom: "Roussel", nomNaissance: "Chevalier", naissance: 1955, deces: null, genre: "f",
      lieux: "Les Combes (Vercors)", metier: "Infirmière",
      resume: "Infirmière du plateau pendant trente ans.",
      bio: ["Originaire de Villard, Anne rencontre Michel au marché de la noix en 1981. Elle a été infirmière à domicile sur le plateau du Vercors pendant trente ans."],
      photos: ["noyers1985"] },

    { id: "sarah", prenom: "Sarah", nom: "Benali", naissance: 1978, deces: null, genre: "f",
      lieux: "Lyon", metier: "Architecte",
      resume: "Architecte, elle a restauré la vieille grange des Combes.",
      bio: ["Sarah est architecte à Lyon. En 2018, elle a dessiné la restauration de la grange des Combes, où toute la famille s'est retrouvée pour les cent ans du mariage d'Émile et Joséphine."],
      photos: ["reunion2019"] },

    { id: "karim", prenom: "Karim", nom: "Benali", naissance: 1981, deces: null, genre: "h",
      lieux: "Lyon", metier: "Cuisinier",
      resume: "Cuisinier, gardien de la recette du gâteau aux noix.",
      bio: ["Karim est chef cuisinier à Lyon. Il a mis au propre la recette du gâteau aux noix d'Odette, à partir de trois versions différentes écrites sur des bouts de papier."],
      photos: ["reunion2019"] },

    { id: "julien", prenom: "Julien", nom: "Roussel", naissance: 1984, deces: null, genre: "h",
      lieux: "Les Combes (Vercors)", metier: "Nuciculteur",
      resume: "La cinquième génération aux Combes.",
      bio: ["Julien travaille aux côtés de son père depuis 2008. Il est la cinquième génération de Roussel à récolter les noix des Combes."],
      photos: ["reunion2019"] },

    { id: "lea", prenom: "Léa", nom: "Benali", naissance: 2009, deces: null, genre: "f",
      lieux: "Lyon", metier: "Lycéenne",
      resume: "Elle a choisi le bouton nacré dans le bocal de Marie-Louise.",
      bio: ["Léa a choisi, à sa naissance, un bouton nacré dans le bocal de son arrière-grand-mère."], photos: [] },

    { id: "noe", prenom: "Noé", nom: "Benali", naissance: 2013, deces: null, genre: "h",
      lieux: "Lyon", metier: "Collégien",
      resume: "Le plus jeune de la famille, et le meilleur casseur de noix.",
      bio: ["Noé est le plus jeune de la famille. Aux Combes, il bat tout le monde au concours de cassage de noix."], photos: [] }
  ],

  /* ---------- Les couples et leurs enfants ----------
     L'arbre est construit à partir de cette liste. */
  unions: [
    { id: "u1", partenaires: ["emile", "josephine"], mariage: "1919, Pont-des-Combes", enfants: ["lucien", "odette"] },
    { id: "u2", partenaires: ["lucien", "marielouise"], mariage: "1947, Grenoble", enfants: ["jacqueline", "michel"] },
    { id: "u3", partenaires: ["jacqueline", "ahmed"], mariage: "1976, Lyon", enfants: ["sarah", "karim"] },
    { id: "u4", partenaires: ["michel", "anne"], mariage: "1982, Les Combes", enfants: ["julien"] },
    { id: "u5", partenaires: ["sarah"], enfants: ["lea"] },
    { id: "u6", partenaires: ["karim"], enfants: ["noe"] }
  ],

  /* Ordre d'affichage de l'arbre, génération par génération (groupes = côte à côte) */
  generations: [
    { titre: "Génération 1", groupes: [["emile", "josephine"]] },
    { titre: "Génération 2", groupes: [["lucien", "marielouise"], ["odette"]] },
    { titre: "Génération 3", groupes: [["jacqueline", "ahmed"], ["michel", "anne"]] },
    { titre: "Génération 4", groupes: [["sarah"], ["karim"], ["julien"]] },
    { titre: "Génération 5", groupes: [["lea"], ["noe"]] }
  ],

  /* ---------- L'histoire, en chapitres ---------- */
  chapitres: [
    { periode: "1889 – 1918", titre: "Les noyers des Combes", photo: "ferme1910",
      texte: [
        "Tout commence au hameau des Combes, une poignée de fermes accrochées au flanc du Vercors. Émile Roussel y naît en 1889, dans une maison où l'on vit au rythme des chèvres, de la neige et des noix.",
        "En 1914, la guerre l'emporte loin de la montagne. Pendant quatre ans, il écrit à Joséphine, la fille du meunier. 212 lettres, gardées dans une boîte à biscuits nouée d'un ruban bleu, racontent la boue, la peur, et l'envie de rentrer planter des arbres."
      ],
      citation: "« Garde-moi une place sous le grand noyer. Je rentrerai pour la récolte, je te le promets. » — Émile, lettre du 3 octobre 1916" },
    { periode: "1919 – 1951", titre: "Le bal du 14 juillet", photo: "bal1946",
      texte: [
        "Émile tient sa promesse. Il épouse Joséphine en 1919 et plante quarante noyers derrière la ferme. Naissent Lucien, puis Odette.",
        "En 1944, Lucien monte le ravitaillement aux maquisards du plateau, caché sous des sacs de noix. Deux ans plus tard, au bal du 14 juillet, il invite à danser une jeune Grenobloise en robe bleue. Marie-Louise dira toute sa vie qu'il lui a marché sur les pieds trois fois."
      ],
      citation: "« Il dansait mal, mais il me regardait comme si j'étais la seule personne au monde. » — Marie-Louise" },
    { periode: "1952 – 1975", titre: "La Croix-Rousse", photo: "mercerie1962",
      texte: [
        "En 1952, Lucien et Marie-Louise descendent à Lyon. Lui devient typographe à l'imprimerie Mercier ; elle ouvre en 1962 la mercerie Au Fil d'Or, rue d'Austerlitz.",
        "En 1968, un jeune homme arrivé de Constantine entre comme apprenti à l'imprimerie. Lucien lui apprend le métier. Il s'appelle Ahmed. Six ans plus tard, il pousse la porte de la mercerie pour acheter un bouton, et rencontre Jacqueline."
      ],
      citation: "« Je suis revenu trois fois pour des boutons. À la troisième, elle m'a demandé si je les mangeais. » — Ahmed" },
    { periode: "1976 – aujourd'hui", titre: "Le retour aux sources", photo: "reunion2019",
      texte: [
        "Jacqueline et Ahmed se marient en 1976. En 1980, Michel quitte la ville pour reprendre la ferme des Combes et replanter cent vingt noyers à côté de ceux de son grand-père.",
        "En juillet 2019, pour les cent ans du mariage d'Émile et Joséphine, quatre générations se retrouvent sous le grand noyer. Ce site est né ce jour-là, d'une question de Léa, dix ans : « Mais c'était qui, Émile ? »"
      ],
      citation: "« Ce jour-là, on a compris qu'il fallait tout écrire avant d'oublier. » — Jacqueline" }
  ],

  /* ---------- La galerie ----------
     fichier dans photos/, annee, lieu, legende, personnes (ids) */
  photos: [
    { id: "ferme1910", fichier: "photos/ferme1910.svg", annee: 1910, lieu: "Les Combes", titre: "La ferme des Combes",
      legende: "La ferme familiale vers 1910. Au fond, la falaise que tout le monde appelle « le Mur ».", personnes: ["emile"] },
    { id: "emile1916", fichier: "photos/emile1916.svg", annee: 1916, lieu: "Verdun", titre: "Émile en uniforme",
      legende: "Portrait envoyé à Joséphine avec la lettre du 3 octobre 1916.", personnes: ["emile"] },
    { id: "lettres", fichier: "photos/lettres.svg", annee: 1918, lieu: "Les Combes", titre: "Les 212 lettres",
      legende: "La boîte à biscuits et son ruban bleu. Les lettres ont toutes été transcrites pour ce site.", personnes: ["emile", "josephine"] },
    { id: "mariage1919", fichier: "photos/mariage1919.svg", annee: 1919, lieu: "Pont-des-Combes", titre: "Le mariage d'Émile et Joséphine",
      legende: "Devant l'église de Pont-des-Combes, le 12 juin 1919.", personnes: ["emile", "josephine"] },
    { id: "bal1946", fichier: "photos/bal1946.svg", annee: 1946, lieu: "Pont-des-Combes", titre: "Le bal du 14 juillet",
      legende: "Le soir où Lucien a invité Marie-Louise à danser, sous les lampions de la place.", personnes: ["lucien", "marielouise"] },
    { id: "imprimerie1958", fichier: "photos/imprimerie1958.svg", annee: 1958, lieu: "Lyon, Croix-Rousse", titre: "L'imprimerie Mercier",
      legende: "La grande presse de l'imprimerie, où Lucien a travaillé trente ans et où Ahmed a appris le métier.", personnes: ["lucien", "ahmed"] },
    { id: "mercerie1962", fichier: "photos/mercerie1962.svg", annee: 1962, lieu: "Lyon, rue d'Austerlitz", titre: "Au Fil d'Or",
      legende: "Le jour de l'ouverture de la mercerie de Marie-Louise. Jacqueline a treize ans.", personnes: ["marielouise", "jacqueline"] },
    { id: "vacances1975", fichier: "photos/vacances1975.svg", annee: 1975, lieu: "Les Combes", titre: "Les étés chez Odette",
      legende: "La récolte des noix, en septembre 1975. Michel est perché dans l'arbre.", personnes: ["odette", "michel"] },
    { id: "mariage1976", fichier: "photos/mariage1976.svg", annee: 1976, lieu: "Lyon", titre: "Jacqueline et Ahmed",
      legende: "À la sortie de la mairie du 4e arrondissement, le 18 septembre 1976.", personnes: ["jacqueline", "ahmed"] },
    { id: "noyers1985", fichier: "photos/noyers1985.svg", annee: 1985, lieu: "Les Combes", titre: "Les nouveaux noyers",
      legende: "Michel et Anne au milieu des jeunes noyers plantés en 1981.", personnes: ["michel", "anne"] },
    { id: "reunion2019", fichier: "photos/reunion2019.svg", annee: 2019, lieu: "Les Combes", titre: "Cent ans sous le noyer",
      legende: "Quatre générations réunies pour les cent ans du mariage d'Émile et Joséphine.", personnes: ["jacqueline", "ahmed", "michel", "sarah", "karim", "julien"] }
  ],

  /* ---------- La chronologie ----------
     type: "famille" ou "histoire" (repère historique, affiché en plus discret) */
  chronologie: [
    { annee: 1889, type: "famille", titre: "Naissance d'Émile aux Combes", personnes: ["emile"] },
    { annee: 1914, type: "histoire", titre: "Mobilisation générale : Émile part au front" },
    { annee: 1916, type: "famille", titre: "La lettre du 3 octobre : « Garde-moi une place sous le grand noyer »", personnes: ["emile", "josephine"] },
    { annee: 1919, type: "famille", titre: "Mariage d'Émile et Joséphine, plantation des quarante noyers", personnes: ["emile", "josephine"], photo: "mariage1919" },
    { annee: 1921, type: "famille", titre: "Naissance de Lucien", personnes: ["lucien"] },
    { annee: 1944, type: "histoire", titre: "Le Vercors, haut lieu de la Résistance. Lucien ravitaille le maquis.", personnes: ["lucien"] },
    { annee: 1946, type: "famille", titre: "Le bal du 14 juillet : Lucien rencontre Marie-Louise", personnes: ["lucien", "marielouise"], photo: "bal1946" },
    { annee: 1952, type: "famille", titre: "Installation à Lyon, à la Croix-Rousse", personnes: ["lucien", "marielouise"] },
    { annee: 1962, type: "famille", titre: "Ouverture de la mercerie Au Fil d'Or", personnes: ["marielouise"], photo: "mercerie1962" },
    { annee: 1968, type: "famille", titre: "Ahmed arrive de Constantine et entre à l'imprimerie", personnes: ["ahmed"] },
    { annee: 1976, type: "famille", titre: "Mariage de Jacqueline et Ahmed", personnes: ["jacqueline", "ahmed"], photo: "mariage1976" },
    { annee: 1980, type: "famille", titre: "Michel reprend la ferme des Combes", personnes: ["michel"] },
    { annee: 1991, type: "famille", titre: "Première récolte certifiée des nouveaux noyers", personnes: ["michel"] },
    { annee: 2019, type: "famille", titre: "Les cent ans : quatre générations sous le grand noyer", photo: "reunion2019" }
  ],

  /* ---------- Anecdotes et souvenirs ---------- */
  souvenirs: [
    { titre: "La noix dans la poche", auteur: "Raconté par Jacqueline", personnes: ["emile"],
      texte: "Pendant toute la guerre, Émile a gardé une noix des Combes dans la poche de sa capote. Il l'a rapportée en 1919, toute noire. Elle est toujours dans la boîte aux lettres, entre la première et la dernière." },
    { titre: "Le bocal à boutons", auteur: "Raconté par Sarah", personnes: ["marielouise"],
      texte: "Mamie Marie-Louise gardait un bouton de chaque vêtement de la famille dans un grand bocal. À chaque naissance, on posait le bébé devant le bocal, et le premier bouton qu'il touchait devenait le sien. Le mien est rouge, avec quatre trous." },
    { titre: "La lettre A", auteur: "Raconté par Ahmed", personnes: ["lucien", "ahmed"],
      texte: "Pour mes vingt-cinq ans, Lucien m'a donné un caractère de plomb, la lettre A. Il m'a dit : « Pour Ahmed, et pour l'avenir. » Je l'ai dans la poche depuis cinquante ans. Je ne l'ai jamais dit à personne, mais je crois qu'il savait déjà, pour Jacqueline." },
    { titre: "Le gâteau aux noix d'Odette", auteur: "Raconté par Karim", personnes: ["odette"],
      texte: "Il y avait trois versions de la recette, sur trois bouts de papier différents, et aucune ne donnait la même quantité de beurre. J'ai fait les trois. La bonne, c'était celle qui était tachée." },
    { titre: "« Les anciens du conseil »", auteur: "Raconté par Julien", personnes: ["michel", "emile"],
      texte: "Mon père parle aux noyers d'Émile. Il les appelle « les anciens du conseil ». Avant chaque récolte, il fait le tour des trente qui restent, et il leur dit bonjour un par un." }
  ],

  /* ---------- Les archives de la famille ----------
     type : "lettre", "carte", "document", "recette" ou "objet".
     image (et imageVerso pour une carte postale), transcription (lignes) ou histoire (pour un objet). */
  archives: [
    { id: "lettre1916", type: "lettre", titre: "La lettre du 3 octobre 1916", date: "3 octobre 1916",
      de: "Émile", a: "Joséphine", image: "archives/lettre1916.svg", personnes: ["emile", "josephine"],
      note: "Lettre n° 87 sur 212. Écrite au crayon sur une feuille de papier quadrillé.",
      transcription: [
        "Le 3 octobre 1916",
        "Ma chère Joséphine,",
        "Il pleut depuis trois jours et la tranchée ressemble à la mare de ton père. J'ai bien reçu ton colis, le tricot et les deux pommes. Les camarades m'ont envié toute la soirée.",
        "Je garde toujours la noix dans ma poche. Quand le bruit est trop fort, je la serre dans ma main et je pense à l'odeur du grenier en octobre.",
        "Garde-moi une place sous le grand noyer. Je rentrerai pour la récolte, je te le promets.",
        "Ton Émile"
      ] },
    { id: "carte1952", type: "carte", titre: "Carte postale de Lyon", date: "14 septembre 1952",
      de: "Marie-Louise", a: "Odette", image: "archives/carte1952-recto.svg", imageVerso: "archives/carte1952-verso.svg", personnes: ["marielouise", "odette"],
      note: "Envoyée aux Combes la semaine de l'installation à la Croix-Rousse.",
      transcription: [
        "Lyon, le 14 septembre 1952",
        "Chère Odette,",
        "Nous voilà installés à la Croix-Rousse. Il y a des escaliers partout : Lucien dit que c'est pour qu'il ne regrette pas la montagne.",
        "L'appartement est petit, mais de la fenêtre on voit tous les toits de la ville. Embrasse tes parents, et garde-nous des noix pour Noël.",
        "Marie-Louise"
      ] },
    { id: "acte1919", type: "document", titre: "Extrait d'acte de mariage", date: "12 juin 1919",
      de: "Mairie de Pont-des-Combes", image: "archives/acte1919.svg", personnes: ["emile", "josephine"],
      note: "Document officiel conservé dans le livret de famille d'Émile et Joséphine.",
      transcription: [
        "République française. Commune de Pont-des-Combes.",
        "Extrait d'acte de mariage.",
        "Le douze juin mil neuf cent dix-neuf, à dix heures du matin, devant nous, maire de Pont-des-Combes, ont comparu publiquement en la maison commune :",
        "Émile Roussel, cultivateur, né aux Combes le quatre mars mil huit cent quatre-vingt-neuf ;",
        "et Joséphine Arnaud, née à Pont-des-Combes le dix-neuf août mil huit cent quatre-vingt-treize, fille du meunier de la commune.",
        "Lesquels ont déclaré l'un après l'autre vouloir se prendre pour époux, et nous avons prononcé au nom de la loi qu'ils sont unis par le mariage."
      ] },
    { id: "fairepart1976", type: "document", titre: "Le faire-part de mariage", date: "Septembre 1976",
      de: "Imprimerie Mercier", image: "archives/fairepart1976.svg", personnes: ["jacqueline", "ahmed", "lucien"],
      note: "Composé à la main par Ahmed, lettre de plomb après lettre de plomb, sur la presse de l'imprimerie Mercier. Lucien a relu chaque ligne.",
      transcription: [
        "Monsieur et Madame Lucien Roussel",
        "Monsieur et Madame Salah Benali",
        "ont la joie de vous faire part du mariage de leurs enfants",
        "Jacqueline & Ahmed",
        "le samedi 18 septembre 1976, à Lyon."
      ] },
    { id: "recette", type: "recette", titre: "Le gâteau aux noix d'Odette", date: "Vers 1960",
      de: "Odette", image: "archives/recette.svg", personnes: ["odette", "karim"],
      note: "La version tachée, celle que Karim a retenue parmi les trois.",
      transcription: [
        "Gâteau aux noix",
        "200 g de cerneaux de noix des Combes, hachés pas trop fin.",
        "3 œufs, 150 g de sucre, un bon morceau de beurre (100 g), 2 cuillères de farine, un petit verre de crème.",
        "Battre les œufs et le sucre jusqu'à ce que ça blanchisse. Ajouter le beurre fondu, la crème, la farine, puis les noix.",
        "Four bien chaud, trois quarts d'heure. Ne pas ouvrir la porte avant la demi-heure, même si les enfants insistent."
      ] },
    { id: "noix", type: "objet", titre: "La noix de la guerre", date: "1914 – 1919",
      de: "Émile", image: "archives/objet-noix.svg", personnes: ["emile"],
      histoire: "Émile l'a ramassée sous le grand noyer la veille de son départ, en août 1914. Il l'a gardée dans la poche de sa capote pendant toute la guerre, et l'a rapportée en 1919, toute noire. Elle est toujours rangée dans la boîte aux 212 lettres." },
    { id: "de", type: "objet", titre: "Le dé à coudre en argent", date: "1939",
      de: "Marie-Louise", image: "archives/objet-de.svg", personnes: ["marielouise"],
      histoire: "Offert à Marie-Louise par sa mère pour ses quatorze ans. Elle l'a porté chaque jour pendant soixante ans, à l'atelier puis derrière le comptoir de la mercerie Au Fil d'Or." },
    { id: "plomb", type: "objet", titre: "La lettre A en plomb", date: "1971",
      de: "Lucien", a: "Ahmed", image: "archives/objet-plomb.svg", personnes: ["lucien", "ahmed"],
      histoire: "Un caractère d'imprimerie offert par Lucien à Ahmed pour ses vingt-cinq ans : « Pour Ahmed, et pour l'avenir. » La lettre est gravée à l'envers, comme tous les caractères, pour s'imprimer à l'endroit." },
    { id: "bocal", type: "objet", titre: "Le bocal à boutons", date: "Depuis 1962",
      de: "Marie-Louise", image: "archives/objet-bocal.svg", personnes: ["marielouise", "jacqueline", "lea"],
      histoire: "Plus de quatre cents boutons, un par vêtement de la famille. À chaque naissance, le bébé « choisit » le sien. Le bocal est aujourd'hui sur le buffet de Jacqueline." }
  ]
};
