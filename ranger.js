import fs from "fs";

const dossier = "/Users/ismaelbadiane/Downloads";

const categories = {
  pdf: "PDF",
  png: "Images",
  jpeg: "Images",
  jpg: "Images",
  heic: "Images",
  dmg: "Installeurs",
  pkg: "Installeurs",
  mp4: "Videos",
  xlsx: "Tableurs",
  csv: "Tableurs",
};

const fichiers = fs.readdirSync(dossier);

let compteur = 0;

fichiers.forEach((fichier) => {
  if (fichier.startsWith(".")) {
    return;
  }

  const cheminComplet = dossier + "/" + fichier;
  const infos = fs.statSync(cheminComplet);

  if (infos.isDirectory()) {
    return;
  }

  const morceaux = fichier.split(".");
  const extension = morceaux[morceaux.length - 1].toLowerCase();
  const categorie = categories[extension] || "Autres";

  // 1. Créer le dossier de destination s'il n'existe pas
  const dossierDestination = dossier + "/" + categorie;
  if (!fs.existsSync(dossierDestination)) {
    fs.mkdirSync(dossierDestination);
  }

  // 2. Déplacer le fichier dedans
  const nouvelleAdresse = dossierDestination + "/" + fichier;
  fs.renameSync(cheminComplet, nouvelleAdresse);

  console.log("Déplacé :", fichier, "=>", categorie + "/");
  compteur++;
});

console.log("");
console.log("Terminé. " + compteur + " fichiers rangés.");