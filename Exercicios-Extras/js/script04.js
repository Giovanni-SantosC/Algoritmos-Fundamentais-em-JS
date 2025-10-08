/* Classificação de Idade: Leia a idade de uma pessoa. Classifique e imprima o resultado: Criança (0-12), Adolescente (13-18), Adulto (19-59) ou Idoso (≥60). */

let idade = parseInt(prompt("Digite sua idade: "))

if(idade >= 0 && idade < 13){
    console.log("Criança")
}

else if(idade >=13 && idade < 19){
    console.log("Adolescente")
}

else if(idade >= 19 && idade < 60){
    console.log("Adulto")
}

else{
    console.log("Idoso")
}