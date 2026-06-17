function calculerFactorielle(n) {
    if (n < 0) return undefined; // La factorielle n'existe pas pour les nombres négatifs
    let resultat = 1;
    for (let i = 2; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

// Exemple de test :
console.log(calculerFactorielle(5)); // Résultat : 120