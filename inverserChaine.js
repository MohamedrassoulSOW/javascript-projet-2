function inverserChaine(chaine) {
    // split('') sépare chaque lettre, reverse() inverse l'ordre, join('') rassemble les lettres
    return chaine.split('').reverse().join('');
}

// Exemple de test :
console.log(inverserChaine("Bonjour")); // Résultat : "ruojnoB"
console.log(inverserChaine("ruojnoB")); // Résultat : "tpircSavaJ"