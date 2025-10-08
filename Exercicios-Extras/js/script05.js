/* Desconto Progressivo: Leia o valor de uma compra. Aplique e imprima o valor final após os descontos: 5% de desconto se o valor for ≥R$ 100, 10% se for ≥R$ 300. */

let valorCompra = parseFloat(prompt("Digite o valor da compra: "))

let desconto = 0

if(valorCompra > 300){
    desconto = 10
}

else if(valorCompra > 100){
    desconto = 5
}

else{
    console.log(`Sem desconto, valor total é ${valorCompra}`)
}

let valorDesconto = valorCompra - (valorCompra * (desconto /100))

console.log(`Valor sem desconto é ${valorCompra}, com desconto é ${valorDesconto}`)