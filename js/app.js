const form = document.getElementById("login-form");
const errorMsg = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    errorMsg.textContent = "Veuillez remplir tous les champs.";
    return;
  }
  if (password.length < 6) {
    errorMsg.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
    return;
  }

  errorMsg.textContent = "";
sessionStorage.setItem("medecin", email);
window.location.href = "tickets.html";
});