const prompt =  require("prompt-sync")();

let tableau2= [43,56,86,3];

let tableau1= [23,53,66,73,12,23];



function fusionner_deux_tableaux(tableau1,tableau2){

    let tableau = tableau1.concat(tableau2);
    return tableau;

}

console.log("le tableau qui centenant les elements des deux tableau. ",fusionner_deux_tableaux(tableau1,tableau2));

