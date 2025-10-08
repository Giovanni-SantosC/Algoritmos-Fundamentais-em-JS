/* Mês do Ano: Leia um número inteiro de 1 a 12. Imprima o nome do mês correspondente (Janeiro, Fevereiro, etc.) ou "Mês Inválido". */

let numeroMes = parseInt(prompt("Digite o número de um mês: "))

if(numeroMes == 1){
    console.log("Janeiro")
}
else if(numeroMes == 2){
    console.log("Fevereiro")
}
else if(numeroMes == 3){
    console.log("Março")
}
else if(numeroMes == 4){
    console.log("Abril")
}
else if(numeroMes == 5){
    console.log("Maio")
}
else if(numeroMes == 6){
    console.log("Junho")
}
else if(numeroMes == 7){
    console.log("Julho")
}
else if(numeroMes == 8){
    console.log("Agosto")
}
else if(numeroMes == 9){
    console.log("Setembro")
}
else if(numeroMes == 10){
    console.log("Outubro")
}
else if(numeroMes == 11){
    console.log("Novembro")
}
else if(numeroMes == 12){
    console.log("Dezembro")
}

else{
    console.log("Mês inválido")
}