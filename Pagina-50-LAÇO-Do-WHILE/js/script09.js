/* Elaborar um programa que efetue a leitura de valores positivos inteiros até que um valor negativo 
seja informado. Ao final devem ser apresentados o maior e o menor valores informados pelo 
usuário. */

numeroMaior = 0
numeroMenor = 0
contadora = 1

let numero = parseInt(prompt(`Digite o ${contadora}° número:  `))

if (numero > 0) {

    numeroMaior = numero
    numeroMenor = numero

    do {

        numero = parseInt(prompt(`Digite o ${contadora = contadora + 1}° número:  `))

        if(numero > numeroMaior){
            numeroMaior = numero
        }

        else if(numero > 0 && numero < numeroMenor){
            numeroMenor = numero
        }

    }
    while (numero > 0)

    console.log(`O maior número é ${numeroMaior} é o menor é ${numeroMenor}`)
}
else {
    console.log("Primeiro número digitado é negativo")
}