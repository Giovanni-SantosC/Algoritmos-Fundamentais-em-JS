/* Elaborar um programa que apresente como resultado o valor de uma potência de uma base 
qualquer elevada a um expoente qualquer, ou seja, de BE, em que B é o valor da base e E o valor 
do expoente. Observe que neste exercício não pode ser utilizado o operador de exponenciação do 
portuguol (^) */

base = parseInt(prompt("Digite o valor da base: "))
expoente = parseInt(prompt("Digite o valor do seu expoente: "))

contadora = 0
potencia = 1

while (contadora <= expoente) {
    if (contadora == 0) {
        console.log(`${base}^ ${contadora} é ${potencia}`)
    }
    else {
        potencia = potencia * base
        console.log(`${base}^ ${contadora} é ${potencia}`)
    }
    contadora++
}

