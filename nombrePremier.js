function nombrePremier(nombre) {
    if (nombre <= 1) return false; // 0 et 1 ne sont pas premiers
    
    // On vérifie les diviseurs jusqu'à la racine carrée du nombre pour optimiser la performance
    for (let i = 2; i <= Math.sqrt(nombre); i++) {
        if (nombre % i === 0) {
            return false; // Si on trouve un diviseur, il n'est pas premier
        }
    }
    return true;
}
// Exemples de test :
console.log(nombrePremier(55));  // Résultat : false
console.log(nombrePremier(13));  // Résultat : true
console.log(nombrePremier(1));   // Résultat : false
console.log(nombrePremier(11)); // Résultat : true

