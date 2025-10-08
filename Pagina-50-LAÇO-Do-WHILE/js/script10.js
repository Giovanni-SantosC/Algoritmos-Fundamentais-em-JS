/* Elaborar um programa que apresente o resultado inteiro da divisão de dois números quaisquer. 
Para a elaboração do programa, não utilizar em hipótese alguma o conceito do operador aritmético 
DIV. A solução deve ser alcançada com a utilização de looping. Ou seja, o programa deve 
apresentar como resultado (quociente) quantas vezes o divisor cabe no dividendo. */

let numero01 = parseInt(prompt("Digite o primeiro número: (Dividendo)"))
let numero02 = parseInt(prompt("Digite o segundo número: (Divisor)"))

let quociente = 0
let menos = 0

if (numero01 >= numero02){

    menos = numero01

    do{
        menos = menos - numero02
        quociente++
        console.log(menos)
    }
    while(menos >= numero02)

    console.log(`Quociente é ${quociente}`)
}

else{
    console.log("O Divisor é " + quociente)
}
