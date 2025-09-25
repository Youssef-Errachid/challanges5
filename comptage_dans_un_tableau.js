const prompt =  require("prompt-sync")();

let tableau = [23,53,66,73,11,23,11,43,11,34];

function compt_elements(tableau, value){
    let compt = 0;
     for(let i = 0 ; i < tableau.length; i ++ ){
        if(value == tableau[i])
        {
         compt += 1;
        }
     }
     return compt;

}

console.log("comptage d'element est : ", compt_elements(tableau,11));