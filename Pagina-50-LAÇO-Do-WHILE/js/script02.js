/* Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de 
1 até 500.  */

let contadora = 1
somaPares = 0

do{
    if (contadora % 2 == 0){
        somaPares = somaPares + contadora
    }
    contadora++
}
while(contadora < 501)
console.log(somaPares)