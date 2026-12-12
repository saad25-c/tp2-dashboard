function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formConnexion = document.querySelector("#connexion");
if (formConnexion) {
  formConnexion.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.querySelector("#email");
    const mdp = document.querySelector("#mdp");

    const okEmail = verifier(
      email,
      regexEmail.test(email.value.trim()) ? "" : "Adresse e-mail invalide"
    );
    const okMdp = verifier(
      mdp,
      mdp.value.length >= 8 && /\d/.test(mdp.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );

    if (okEmail && okMdp) {
      window.location.href = "dashboard.html";
    }
  });
}

const formInscription = document.querySelector("#inscription");
if (formInscription) {
  formInscription.addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    const mdp = document.querySelector("#mdp");
    const confirmation = document.querySelector("#confirmation");

    const okNom = verifier(
      nom,
      nom.value.trim().length >= 2
        ? ""
        : "Le nom doit contenir au moins 2 caractères"
    );
    const okEmail = verifier(
      email,
      regexEmail.test(email.value.trim()) ? "" : "Adresse e-mail invalide"
    );
    const okMdp = verifier(
      mdp,
      mdp.value.length >= 8 && /\d/.test(mdp.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );
    const okConfirm = verifier(
      confirmation,
      confirmation.value === mdp.value
        ? ""
        : "Les mots de passe ne correspondent pas"
    );

    if (okNom && okEmail && okMdp && okConfirm) {
      window.location.href = "dashboard.html";
    }
  });
}