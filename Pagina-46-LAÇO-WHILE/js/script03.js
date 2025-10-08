/* Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de 
1 até 500.  */

contadora = 1
somaNumeroPares = 0

while (contadora < 501){
    if (contadora % 2 == 0){
        somaNumeroPares = somaNumeroPares + contadora
    }
    contadora = contadora + 1
}

console.log(somaNumeroPares)