/* Votação e Obrigatoriedade: Leia a idade. Imprima a categoria de voto: Não Vota (<16); Opcional (16 ou 17 ou ≥70); Obrigatório (18 a 69). */

let idade = parseInt(prompt("Digite sua idade: "))

if (idade < 16){
    console.log("Não vota")
}
else if(idade == 16 || idade == 17 || idade >= 70){
    console.log("Opcional")
}
else{
    console.log("Obrigatótio")
}