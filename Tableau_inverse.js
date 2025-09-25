const prompt =  require("prompt-sync")();

let tableau = [23,53,66,73,12,23,43,43,76,34];

function tableau_inverse(tableau){
//         for (let i = tableau.length; i > 0; i--) {
// console.log(tableau[i]);

//   }
tableau.reverse();
return tableau;
}

console.log(tableau_inverse(tableau));