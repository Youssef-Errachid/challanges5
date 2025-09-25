const prompt =  require("prompt-sync")();

let tableau1 = [23,53,66,73,12,23,43,43,76,34];
let tableau2 = [];

function number_pairs (tableau1){

        for (let i = 0; i < tableau1.length; i++) {
if(tableau1[i] % 2 == 0){
    tableau2.push(tableau1[i]);
}
  }
  return tableau2;
}

console.log (number_pairs(tableau1));