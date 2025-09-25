const prompt =  require("prompt-sync")();

let tableau= [23,53,66,73,12,23];
let tableau1 = [];

function Moyenne(tableau){
      for(let i = 0; i < tableau.length;i++){
          tableau1.push(tableau[i]*2);
    }
    return tableau1;
}

console.log("la moyenne de les notes est : " , Moyenne(tableau));