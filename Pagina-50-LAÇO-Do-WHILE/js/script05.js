/* Elaborar um programa que efetue a leitura de 15 valores numéricos inteiros e no final apresente o 
total do somatório da fatorial de cada valor lido.  */

contadora = 1
fatorial = 1
somaFatorial = 0
contadoraFatorial = 1

do{

    let numero = parseInt(prompt(`Digite o ${contadora}° valor: `))
    
    while(contadoraFatorial <= numero){
        fatorial = fatorial * contadoraFatorial
        contadoraFatorial++
    }
    console.log(`O valor fatorial do número ${numero} é: ${fatorial}`)
    somaFatorial = somaFatorial + fatorial
    fatorial = 1
    contadoraFatorial = 1
    contadora++
}
while(contadora < 16)

console.log(`A soma dos fatoriais dos números digitados é: ${somaFatorial}`)