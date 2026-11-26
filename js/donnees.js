const tickets = [
  { id: "T-001", patient: "Awa Ndiaye", motif: "Douleurs abdominales depuis 2 jours", urgence: "Haute", statut: "Créé", date: "20/11/2026 07:15" },
  { id: "T-002", patient: "Paul Mbarga", motif: "Renouvellement d’ordonnance", urgence: "Basse", statut: "En cours", date: "19/11/2026 16:40" },
  { id: "T-003", patient: "Fatima Bello", motif: "Résultats d’analyses à interpréter", urgence: "Normale", statut: "En attente client", date: "19/11/2026 11:05" },
  { id: "T-004", patient: "Jean Kouam", motif: "Fièvre persistante chez mon enfant", urgence: "Haute", statut: "En cours", date: "18/11/2026 21:30" },
  { id: "T-005", patient: "Estelle Tchatchoua", motif: "Question sur un traitement", urgence: "Normale", statut: "Résolu", date: "17/11/2026 09:20" },
  { id: "T-006", patient: "Marc Essomba", motif: "Demande de certificat médical", urgence: "Basse", statut: "Clos", date: "15/11/2026 14:00" }
];

const messages = {
  "T-001": [
    { auteur: "patient", texte: "Bonjour docteur, j’ai des douleurs au ventre depuis deux jours.", heure: "20/11/2026 07:15" }
  ],
  "T-002": [
    { auteur: "patient", texte: "Bonjour, je voudrais renouveler mon ordonnance.", heure: "19/11/2026 16:40" },
    { auteur: "medecin", texte: "Bonjour, je prépare cela. Quel est votre traitement actuel ?", heure: "19/11/2026 17:10" }
  ],
  "T-003": [
    { auteur: "patient", texte: "Voici mes résultats d’analyses, pouvez-vous les regarder ?", heure: "19/11/2026 11:05" },
    { auteur: "medecin", texte: "Merci. Pouvez-vous m’envoyer aussi le résultat de la glycémie ?", heure: "19/11/2026 12:30" }
  ],
  "T-004": [
    { auteur: "patient", texte: "Mon fils a de la fièvre depuis trois jours.", heure: "18/11/2026 21:30" },
    { auteur: "medecin", texte: "Quelle est sa température ce soir ?", heure: "18/11/2026 21:45" },
    { auteur: "patient", texte: "38,9 degrés.", heure: "18/11/2026 21:50" }
  ],
  "T-005": [
    { auteur: "patient", texte: "Puis-je prendre mon traitement après le repas ?", heure: "17/11/2026 09:20" },
    { auteur: "medecin", texte: "Oui, c’est préférable pour éviter les maux d’estomac.", heure: "17/11/2026 10:00" }
  ],
  "T-006": [
    { auteur: "patient", texte: "J’ai besoin d’un certificat médical pour mon travail.", heure: "15/11/2026 14:00" },
    { auteur: "medecin", texte: "Il est prêt, vous pouvez le récupérer demain.", heure: "15/11/2026 15:20" }
  ]
};

const classeStatut = {
  "Créé": "cree",
  "En cours": "encours",
  "En attente client": "attente",
  "Résolu": "resolu",
  "Clos": "clos"
};

// Transitions autorisées (diagramme d’états)
const transitions = {
  "Créé": ["En cours"],
  "En cours": ["En attente client", "Résolu"],
  "En attente client": ["En cours"],
  "Résolu": ["En cours", "Clos"],
  "Clos": []
};
// Sauvegarde dans le navigateur (temporaire, remplacée par Firebase plus tard)
function sauvegarder() {
  localStorage.setItem("donnees-tickets", JSON.stringify({ tickets: tickets, messages: messages }));
}

(function charger() {
  try {
    const brut = localStorage.getItem("donnees-tickets");
    if (!brut) return;
    const sauvegarde = JSON.parse(brut);

    sauvegarde.tickets.forEach((s) => {
      const t = tickets.find((x) => x.id === s.id);
      if (t) t.statut = s.statut;
    });

    Object.keys(sauvegarde.messages).forEach((cle) => {
      messages[cle] = sauvegarde.messages[cle];
    });
  } catch (e) {
    // sauvegarde illisible : on garde les données d’origine
  }
})();