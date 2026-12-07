// Calcule le prix TTC à partir d'un prix HT et d'un taux de TVA (en %).
export function prixTTC(ht, tva = 20) {
  return Math.round(ht * (1 + tva / 100) * 100) / 100
}

// Applique une remise en % sur un prix.
export function appliquerRemise(prix, remise) {
  return Math.round(prix * (1 - remise / 100) * 100) / 100
}
