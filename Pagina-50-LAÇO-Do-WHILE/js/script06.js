/* 
Elaborar um programa que efetue a leitura sucessiva de valores numéricos e apresente no final o 
total do somatório, a média aritmética e o total de valores lidos. O programa deve fazer as leituras 
dos valores enquanto o usuário estiver fornecendo valores positivos. Ou seja, o programa deve 
parar quando o usuário fornecer um valor negativo. Não se esqueça que o usuário pode entrar 
como primeiro número um número negativo, portanto, cuidado com a divisão por zero no cálculo da 
média.  */

soma = 0
mediaAritmetica = 0
totalValoresLidos = 0

do{

    numero = parseInt(prompt(`Digite o ${totalValoresLidos + 1}° valor: `))

    if (numero >= 0){
        soma = soma + numero
        totalValoresLidos = totalValoresLidos + 1
        mediaAritmetica = soma / totalValoresLidos
    }

    else if(numero < 0 && totalValoresLidos == 0){
        console.log("Primeiro valor digitado é negativo.")
    }

    else{
        console.log(`O total da soma é ${soma}`)
        console.log(`Quantidade de valores digitado é ${totalValoresLidos}`)
        console.log(`A media é: ${mediaAritmetica}`)
    }
}
while(numero >= 0 )