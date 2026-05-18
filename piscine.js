// Nombre de colonnes sur l’axe x du graphe.
const LARGEUR = 14;
// Profondeur maximale en mètres : 8 tranches empilées sous la surface.
const MAX_PROFONDEUR = 8;

/** Retourne le volume en m³ par tranche  */
function volumesParCouche(depthParColonne) {
  const volumes = [];
  // j = numéro de la tranche (1 m sous la surface, puis 2 m, … jusqu’à 8 m).
  for (let j = 1; j <= MAX_PROFONDEUR; j++) {
    let n = 0;
    // Parcourt chaque colonne : si le fond va au moins jusqu’à j, cette tranche contient 1 m³ d’eau.
    for (let i = 0; i < LARGEUR; i++) {
      if (depthParColonne[i] >= j) n++;
    }
    volumes.push(n);
  }
  return volumes;
}

// Profondeur max (m) par colonne pour l’exemple du sujet.
const exempleProfondeurs = [3, 3, 5, 8, 6, 4, 5, 6, 8, 7, 6, 5, 6, 0];
console.log(volumesParCouche(exempleProfondeurs));

module.exports = { LARGEUR, MAX_PROFONDEUR, volumesParCouche };
