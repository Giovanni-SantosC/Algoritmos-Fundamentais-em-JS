/* Elaborar um programa que possibilite calcular a área total de uma residência (sala, cozinha, 
banheiro, quartos, área de serviço, quintal, garagem, etc.). O programa deve solicitar a entrada do 
nome, a largura e o comprimento de um determinado cômodo. Em seguida, deve apresentar a área 
do cômodo lido e também uma mensagem solicitando do usuário a confirmação de continuar 
calculando novos cômodos. Caso o usuário responda “NAO”, o programa deve apresentar o valor 
total acumulado da área residencial.  */

let continuarGrande = ""
let areaTotal = 0

do{

    let nomeComodo = prompt("Digite o nome do seu cômodo: ")
    let larguraComodo = parseFloat(prompt("Digite a largura do seu cômodo: "))
    let comprimentoComodo = parseFloat(prompt("Digite o comprimento do seu cômodo: "))

    let areaComodo = larguraComodo * comprimentoComodo

    console.log(`A área do cômodo ${nomeComodo} é ${areaComodo}`)

    let continuar = prompt("Deseja continuar medindo a área de outros cômodos ? (SIM/NÃO)")
    continuarGrande = continuar.toUpperCase()

    areaTotal = areaTotal + areaComodo
    
}
while(continuarGrande == "SIM")

console.log(`A área total da sua residencia é ${areaTotal}`)