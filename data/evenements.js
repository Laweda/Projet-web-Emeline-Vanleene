const evenements = [ // point de référence de nos évènements
  { titre: "Nom de l'évènement", image: "",jour: "vendredi", heureDebut: "14:00", duree: 90, description: "", lieu: "Stand A" },
  { titre: "Championnat de lancer de meule", image: "", jour: "vendredi", heureDebut: "16:00", duree: 60, description: "Inspiré des traditions anglo-saxonnes mais sécurisé avec des meules factices lestées, chronométré ou au mètre le plus éloigné.", lieu: "Stand C"},
  { titre: "Set d'ouverture", image: "", jour: "vendredi", heureDebut: "20:00", duree: 240, description: "Set d'ouverture avec une scène indé/pop et des artistes locaux.", lieu: "Scène"},
  { titre: "Dégustation dans le noir", image: "", jour: "samedi", heureDebut: "15:00", duree: 90, description: "Animée par un affineur, cette session prive les participants de la vue pour décupler l'odorat et le toucher en bouche, bousculant les repères sur des fromages pourtant très connus.", lieu: "Guinguette" },
  { titre: "Le juste poids", image: "", jour: "samedi", heureDebut: "17:00", duree: 90, description: "Faire estimer au gramme près le poids d'un morceau de meule découpé à la volée.", lieu: "Stand B"},
  { titre: "Dégustation de fromages", image: "", jour: "samedi", heureDebut: "20:00", duree: 120, description: "Grande dégustation de fromages pour faire le plein de découvertes et vivre une expérience inoubliable !", lieu: "Guinguette" },
  { titre: "Concours du mangeur de fromage", image: "", jour: "dimanche", heureDebut: "15:00", duree: 90, description: "Défi chronométré pour engloutir une quantité définie (ex. un reblochon ou un mont-d'or entier à la cuillère) sous les encouragements du public.", lieu: "Guinguette" },
  { titre: "Set de clôture", image: "", jour: "dimanche", heureDebut: "18:00", duree: 240, description: "Set de fermeture avec une scène alternative.", lieu: "Scène"},
];
 
// On transforme ce tableau en objet pour le faire apparaître sur notre site. 
// Chaque évènement est transformé en objet.
// cf map qui créer un tableau de la même taille que le tableau en objet. On reprend notre tableau évènement et on passe en tableau d'objet.
// On rejoue une boucle qui récupère le tableau d'objet et lance la méthode carte() 
// D'abord on fait nos données, ensuite on prépare notre class et ensuite on prépare notre tableau de données en objet (besoin de map)