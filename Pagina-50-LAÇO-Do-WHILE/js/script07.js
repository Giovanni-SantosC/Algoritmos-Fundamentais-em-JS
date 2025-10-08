/* Elaborar um programa que apresente como resultado o valor do fatorial dos valores ímpares 
situados na faixa numérica de 1 a 10. */

fatorial = 1
contadoraFatorial = 1
contadora = 1

do{

    if (contadora  % 2 == 1){
        while (contadoraFatorial <= contadora){
            fatorial = fatorial * contadoraFatorial
            contadoraFatorial++
        }
        console.log(`O fatorial do número ${contadora} é ${fatorial}`)
        contadoraFatorial = 1
        fatorial = 1
    }
    contadora++
}
while(contadora < 10)