
  const prixProduits = { ipad: 5000, laptop: 8000, iphone: 12000, galaxy: 10000 };
  const produit = document.getElementById("produit");
  const prix = document.getElementById("prix");
  const quantite = document.getElementById("quantité");
  const resultat = document.getElementById("resultat");
  prix.readOnly = true;

  produit.addEventListener("change", () => {
    prix.value = prixProduits[produit.value] || "";
    resultat.textContent = "";
  });

  document.querySelector("button").addEventListener("click", () => {
    const q = Number(quantite.value);
    if (!prix.value || !Number.isInteger(q) || q <= 0) {
      resultat.textContent = "Choisissez un produit et une quantité valide.";
      return;
    }
    resultat.textContent = `Total : ${Number(prix.value) * q} DH`;
  });
