/* Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de 
1 até 500.  */

somaPares = 0

for (contadora = 1; contadora < 501;contadora++){
    if (contadora % 2 ==0){
        somaPares = somaPares + contadora
    }
}

console.log(`O valor dos números pares entre 1 e 500 é: ${somaPares}`)
