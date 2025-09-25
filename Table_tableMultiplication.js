const prompt =  require("prompt-sync")();

function tableMultiplication(n) {
  let tab = [];
  for (let i = 1; i < 11; i++) {
    tab[i-1] = n * i;
  }
  return tab;
}

let n = prompt("enter a nombre: ");
console.log(tableMultiplication(n));