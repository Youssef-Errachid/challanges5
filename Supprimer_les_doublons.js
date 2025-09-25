const prompt =  require("prompt-sync")();

let tableau = [11,11,11,23,53,66,73,11,23,11,43,11,34];

function Supprimerlesdoublons(tableau){

     for(let i = 0 ; i < tableau.length/2; i ++ ){
   for(let j = i + 1 ; j < tableau.length; j ++){
          if(tableau[i] === tableau[j])
          {
            tableau.splice(j, 1);
            j--;  

          }
   }
     }
return tableau;

}

console.log("la nouvel tableau :  ", Supprimerlesdoublons(tableau));