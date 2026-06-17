function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}

// Exemple de test : Filtrer pour garder uniquement les nombres pairs
const nombres = [1, 2, 3, 4, 5, 6];
const estPair = num => num % 2 === 0;

console.log(filtrerTableau(nombres, estPair)); // Résultat : [2, 4, 6]