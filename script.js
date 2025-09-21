// --- Pré-remplir le formulaire depuis l'URL ---
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  const id = params.get("id");
  const name = params.get("name");

  if (id) {
    document.getElementById("id").value = id;
    document.getElementById("id").setAttribute("readonly", true); // empêche modification
  }

  if (name) {
    document.getElementById("name").value = name;
    document.getElementById("name").setAttribute("readonly", true); // empêche modification
  }
});

// --- Envoi du formulaire ---
document.getElementById("stockForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const qty = document.getElementById("qty").value;
  const yourName = document.getElementById("yourName").value;

  // Construction de l’URL
  const url = `https://script.google.com/macros/s/AKfycbxtjKXevjJWZqEmqi-P-ORRHUXgIirAuFoUicz2sPrMdWykD2B_AcJnsKHXz0p4dj3y/exec?id=${id}&name=${name}&qty=${qty}&user=${yourName}`;

  // Redirection vers Apps Script
  window.location.href = url;
});
