/* Elegibilidade para Empréstimo (&&): Leia o salário e o tempo de serviço (em anos). O funcionário é elegível para um empréstimo se tiver um salário ≥R$ 5000 E mais de 5 anos de serviço. Imprima "Elegível" ou "Não Elegível". */

let salario = parseFloat(prompt("Digite o salário do funcionário: "))
let tempoServico = parseInt(prompt("Digite o tempo de serviço: (Em Anos) "))

if(tempoServico >= 5 && salario >= 5000){
    console.log("Elegível")
}

else{
    console.log("Não elegível")
}