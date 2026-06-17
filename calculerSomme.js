function calculerSomme(tableau) {
    // On commence l'accumulation à 0, 'acc' est le total et 'curr' est l'élément actuel
    return tableau.reduce((acc, curr) => acc + curr, 0);
}

// Exemple de test :
console.log(calculerSomme([10, 20, 30])); // Résultat : 60