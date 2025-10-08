/* Par ou Ímpar: Crie um algoritmo que leia um número inteiro e escreva se ele é Par ou Ímpar. */

let numero = parseInt(prompt("Digite um valor: "))

if(numero % 2 ==0){
    console.log("Número que você digitou é par.")
}

else{
    console.log("Número que você digitou é ímpar.")
}