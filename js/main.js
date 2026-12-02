const programme = evenements.map((d) => new Evenement(d.titre, d.jour, d.heureDebut, d.duree, d.description, d.lieu)); // ce qui est censé être ici c'est notre propriété : this.propriété
// programme est notre objet qui récupère évènement et créer un nouvel évènement 
// map = comme un foreach : avec la variable d on se balade dans notre tableau pour créer un nouvel évènement
const liste = document.querySelector("#programme");
liste.innerHTML = programme.map((ev) => ev.carte()).join(""); 

// on fera les filtres dans le main.js

// TOUT
const tout = document.querySelector("#tout");

tout.addEventListener("click", () =>  {
  afficher(programme);
});

// VENDREDI
const vendredi = document.querySelector("#vendredi");

vendredi.addEventListener("click", () =>  {
  afficher(programme.filter((ev) => ev.jour === "vendredi"));
});

// SAMEDI
const samedi = document.querySelector("#samedi");

samedi.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.jour === "samedi"));
});


// DIMANCHE
const dimanche = document.querySelector("#dimanche");

dimanche.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.jour === "dimanche"));
});


// FONCTIONS
function activer(bouton) {
  document.querySelectorAll(".bouton-filtre").forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

function afficher(liste) {
   const programme = document.querySelector("#programme"); 
   programme.innerHTML = liste.map((ev) => ev.carte()).join(""); 
}

// Exemple création d'un objet : const obj = new Evenement ("nom", 22, "");