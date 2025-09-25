const prompt =  require("prompt-sync")();

let tableau= [23,53,66,73,12,23,43,43,76,34];

function Moyenne(tableau){
    let somme = 0;
    for(let i = 0; i < tableau.length;i++){
         somme += tableau[i];
    }
    return somme / tableau.length;
}

console.log("la moyenne de les notes est : " , Moyenne(tableau));