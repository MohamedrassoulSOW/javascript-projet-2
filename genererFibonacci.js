function genererFibonacci(nbTermes) {
    if (nbTermes <= 0) return [];
    if (nbTermes === 1) return [0];

    // On initialise la suite avec les deux premiers termes obligatoires
    const suite = [0, 1];

    // On boucle pour générer les termes suivants
    for (let i = 2; i < nbTermes; i++) {
        const prochainTerme = suite[i - 1] + suite[i - 2];
        suite.push(prochainTerme);
    }

    return suite;
}

// Exemple de test : Générer les 8 premiers termes
console.log(genererFibonacci(8)); // Résultat : [0, 1, 1, 2, 3, 5, 8, 13]