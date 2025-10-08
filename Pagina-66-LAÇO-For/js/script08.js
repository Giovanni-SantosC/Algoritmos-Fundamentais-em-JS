/* Elaborar um programa que apresente como resultado o valor de uma potência de uma base 
qualquer elevada a um expoente qualquer, ou seja, de BE, em que B é o valor da base e E o valor 
do expoente. Observe que neste exercício não pode ser utilizado o operador de exponenciação do 
portuguol (^)  */

base = parseInt(prompt("Digite o valor da sua base: "))
expoente = parseInt(prompt("Digite o número do seu expoente: "))
potencia = 1

for(contadora = 1; contadora <= expoente;contadora++){
    potencia = potencia * base
    console.log(`${base}^ a ${contadora} = ${potencia}`)
}


