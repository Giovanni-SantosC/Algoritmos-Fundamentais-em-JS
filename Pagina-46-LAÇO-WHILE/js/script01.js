
/* Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer. */

let numero = parseInt(prompt("Digite o número da sua tabuada: "))

let contadora = 1 

while (contadora < 11){
    console.log(`${numero} X ${contadora} = ${numero * contadora}`)
}