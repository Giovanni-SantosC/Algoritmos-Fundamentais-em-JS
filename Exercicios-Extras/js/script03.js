/* Aumento Salarial: Leia o salário atual de um funcionário. Calcule e escreva o novo salário com um aumento fixo de 15%. */

let salarioAtual = parseFloat(prompt("Digite seu sálario atual: "))

let novoSalario = salarioAtual + (salarioAtual * (15 / 100))

console.log(`Seu sálario sem o aumento é ${salarioAtual} com o aumento é ${novoSalario}`)