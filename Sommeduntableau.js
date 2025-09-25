const prompt =  require("prompt-sync")();
let tableau = [23,53,66,73,12,23,43,43,76,34];

function somme_dun_tableau(tableau){
    let somme = 0;
    for (let i = 0; i < tableau.length; i++) {
 somme += tableau[i];

  }
return somme;
}

console.log("la somme do ce tableau est :" , somme_dun_tableau(tableau));