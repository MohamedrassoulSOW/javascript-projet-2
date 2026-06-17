function trouverMaximum(tableau) {
    if (tableau.length === 0) return undefined;
    return Math.max(...tableau);
}

function trouverMinimum(tableau) {
    if (tableau.length === 0) return undefined;
    return Math.min(...tableau);
}

// Exemples de test :
const notes = [12, 43, 5, 19, 8, 2, 14];
console.log(trouverMaximum(notes)); // Résultat : 43
console.log(trouverMinimum(notes)); // Résultat : 2