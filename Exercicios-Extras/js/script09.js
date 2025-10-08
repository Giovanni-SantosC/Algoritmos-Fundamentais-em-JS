/* Login Simples (&&): Leia um código de usuário (ex: admin) e uma senha (ex: 1234). Imprima "Acesso Total" se ambos estiverem corretos. */

let codigoCorreto = "admin"
let senhaCorreta = 1234

let codigo = prompt("Digite seu código: ")
let senha = parseInt(prompt("Digite sua senha: "))

if(codigo == codigoCorreto && senha == senhaCorreta){
    console.log("Acesso total")
}

else{
    console.log("Sem acesso")
}