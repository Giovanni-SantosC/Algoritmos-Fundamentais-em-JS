/* Elaborar um programa que efetue a leitura de 10 valores numéricos e apresente no final o total do 
somatório e a média aritmética dos valores lidos.  */

contadora = 1
soma = 0
media = 0

while (contadora < 11){
    numero = parseInt(prompt(`Digite seu ${contadora}° Número`))
    soma = soma + numero
    contadora++
}

media = soma / 10

console.log(`O total da soma dos números digitados é ${soma} e a média aritmética é ${media}`)

