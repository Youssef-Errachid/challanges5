const prompt =  require("prompt-sync")();

let tableau = [23,53,66,73,12,23,43,43,76,34];


function Max_dun_tableau(tableau){
    let Max = 0;
    for (let i = 0; i < tableau.length; i++) {
if (Max < tableau[i])
{
    Max = tableau[i];
}

  }
return Max;
}

console.log("Maximum dans un tableau est: " , Max_dun_tableau(tableau));