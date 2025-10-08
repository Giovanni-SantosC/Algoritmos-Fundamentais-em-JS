/* 
Elaborar um programa que efetue a leitura de valores positivos inteiros até que um valor negativo 
seja informado. Ao final devem ser apresentados o maior e o menor valores informados pelo 
usuário */

let numero = parseInt(prompt("Digite um número: "))

let numeroMaior = 0
let numeroMenor = 0

if (numero > 0) {

    numeroMaior = numero
    numeroMenor = numero

    while (numero > 0) {

        numero = parseInt(prompt("Digite um número: "))

        if (numero > numeroMaior) {
            numeroMaior = numero
            console.log(numeroMaior)
        }

        if (numero < numeroMenor && numero > 0) {
            numeroMenor = numero
            console.log(numeroMenor)
        }
    }

}

    if (numeroMaior > 0 && numeroMenor > 0) {
        console.log(numeroMaior + " " + numeroMenor)
    }

    else {
        console.log("Primeiro Número digitado é negativo.")
    }




