/* Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer.  */

numero = parseInt(prompt("Digite o número da sua tabuada: "))

for(let contadora = 1; contadora < 11;contadora++){
    console.log(`${numero} X ${contadora} = ${numero * contadora}`)
}