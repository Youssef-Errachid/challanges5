const prompt =  require("prompt-sync")();

let tableau = [23,53,66,73,12,23,43,43,76,34];

function produitTableau(tableau){
    let somme = 1; 
    for(let i = 0 ; i < tableau.lenlgth ; i++){
somme *= tableau[i];
    }
    return somme;
}

console.log("lamultiplication de tous les elements est: ", produitTableau(tableau));