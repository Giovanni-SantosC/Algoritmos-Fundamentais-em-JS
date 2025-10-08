/* Situação do Aluno (||): Leia a nota final e a frequência (em porcentagem). O aluno está "Aprovado" se a nota for ≥7 OU a frequência for ≥80%. */

let nota = parseFloat(prompt("Digite sua nota: "))
let frequencia = parseFloat(prompt("Digite sua frequência: "))

if (nota >= 7 || frequencia >= 80){
    console.log("Aprovado")
}

else{
    console.log("Reprovado")
}