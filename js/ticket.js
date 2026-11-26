const medecin = sessionStorage.getItem("medecin");
if (!medecin) {
  window.location.href = "index.html";
}
document.getElementById("doctor-name").textContent = medecin;

document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.removeItem("medecin");
  window.location.href = "index.html";
});

const id = new URLSearchParams(window.location.search).get("id");
const ticket = tickets.find((t) => t.id === id);

const fiche = document.getElementById("ticket-info");
const zoneActions = document.getElementById("actions");
const conversation = document.getElementById("conversation");
const formulaire = document.getElementById("message-form");
const champ = document.getElementById("message-input");
const boutonEnvoyer = formulaire.querySelector("button");

function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function maintenant() {
  return new Date().toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
}

function afficherFiche() {
  fiche.innerHTML = "";
  const entete = creer("div", "fiche-head");
  entete.appendChild(creer("h2", "", ticket.patient));
  entete.appendChild(creer("span", "badge " + classeStatut[ticket.statut], ticket.statut));
  fiche.appendChild(entete);
  fiche.appendChild(creer("p", "ticket-motif", ticket.motif));
  fiche.appendChild(creer("span", "ticket-meta", ticket.id + " · Urgence " + ticket.urgence + " · " + ticket.date));
}

function afficherActions() {
  zoneActions.innerHTML = "";
  const possibles = transitions[ticket.statut];

  if (possibles.length === 0) {
    zoneActions.appendChild(creer("p", "ticket-meta", "Ticket clos : aucun changement possible."));
    return;
  }

  possibles.forEach((statut) => {
    const bouton = creer("button", "btn-statut", "Passer à : " + statut);
    bouton.type = "button";
    bouton.addEventListener("click", () => {
      ticket.statut = statut;
      sauvegarder();
      mettreAJour();
    });
    zoneActions.appendChild(bouton);
  });
}

function afficherConversation() {
  conversation.innerHTML = "";
  const liste = messages[ticket.id] || [];

  liste.forEach((m) => {
    const bulle = creer("div", "bulle " + m.auteur);
    bulle.appendChild(creer("p", "", m.texte));
    bulle.appendChild(creer("span", "", m.heure));
    conversation.appendChild(bulle);
  });

  conversation.scrollTop = conversation.scrollHeight;
}

function majFormulaire() {
  const clos = ticket.statut === "Clos";
  champ.disabled = clos;
  boutonEnvoyer.disabled = clos;
  champ.placeholder = clos ? "Ticket clos : conversation fermée" : "Écrire un message au patient";
}

function mettreAJour() {
  afficherFiche();
  afficherActions();
  majFormulaire();
}

if (!ticket) {
  fiche.textContent = "Ticket introuvable.";
  zoneActions.parentElement.hidden = true;
  formulaire.parentElement.hidden = true;
} else {
  formulaire.addEventListener("submit", (e) => {
    e.preventDefault();
    const texte = champ.value.trim();
    if (!texte) return;

    if (!messages[ticket.id]) messages[ticket.id] = [];
    messages[ticket.id].push({ auteur: "medecin", texte: texte, heure: maintenant() });
    sauvegarder();

    champ.value = "";
    afficherConversation();
  });

  mettreAJour();
  afficherConversation();
}