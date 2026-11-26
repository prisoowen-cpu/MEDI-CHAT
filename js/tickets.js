// Protection simple : retour à la connexion si personne n’est connecté
const medecin = sessionStorage.getItem("medecin");
if (!medecin) {
  window.location.href = "index.html";
}
document.getElementById("doctor-name").textContent = medecin;

document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.removeItem("medecin");
  window.location.href = "index.html";
});


const liste = document.getElementById("ticket-list");
const champRecherche = document.getElementById("search");
const filtreStatut = document.getElementById("filter-statut");
const filtreUrgence = document.getElementById("filter-urgence");
const compteur = document.getElementById("count");

function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function afficher() {
  const texte = champRecherche.value.trim().toLowerCase();
  const statut = filtreStatut.value;
  const urgence = filtreUrgence.value;

  const resultats = tickets.filter((t) =>
    (!statut || t.statut === statut) &&
    (!urgence || t.urgence === urgence) &&
    (t.patient + " " + t.motif).toLowerCase().includes(texte)
  );

  liste.innerHTML = "";

  resultats.forEach((t) => {
    const li = creer("li");
    const lien = creer("a", "ticket " + t.urgence.toLowerCase());
    lien.href = "ticket.html?id=" + encodeURIComponent(t.id);

    const entete = creer("div", "ticket-head");
    entete.appendChild(creer("span", "ticket-patient", t.patient));
    entete.appendChild(creer("span", "badge " + classeStatut[t.statut], t.statut));

    lien.appendChild(entete);
    lien.appendChild(creer("p", "ticket-motif", t.motif));
    lien.appendChild(creer("span", "ticket-meta", t.id + " · Urgence " + t.urgence + " · " + t.date));

    li.appendChild(lien);
    liste.appendChild(li);
  });

  compteur.textContent = resultats.length + " ticket(s)";
}

champRecherche.addEventListener("input", afficher);
filtreStatut.addEventListener("change", afficher);
filtreUrgence.addEventListener("change", afficher);

afficher();