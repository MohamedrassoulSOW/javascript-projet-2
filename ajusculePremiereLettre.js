function majusculePremiereLettre(phrase) {
    return phrase
        .split(' ') // Découpe la phrase à chaque espace pour obtenir un tableau de mots
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1)) // Majuscule sur l'index 0 + le reste du mot
        .join(' '); // Rassemble les mots avec un espace
}

// Exemple de test :
console.log(majusculePremiereLettre("bonjour tout le monde")); // Résultat : "Bonjour Tout Le Monde"