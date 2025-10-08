/* Elaborar um programa que apresente os resultados da soma e da média aritmética dos valores 
pares situados na faixa numérica de 50 a 70.  */

contadora = 50
soma = 0
contagemNumerosPares = 0
media = 0

while (contadora < 71){
    if (contadora % 2 == 0){
        soma = soma + contadora
        contagemNumerosPares++
    }
    contadora++
}

media = soma / contagemNumerosPares

console.log(`A soma dos números pares entre 50 e 70 é ${soma} e a média aritmética é ${media}`)