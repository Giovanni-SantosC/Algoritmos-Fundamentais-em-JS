/* Apresentar os quadrados dos números inteiros de 15 a 200. */

quadrado = 0

for(let contadora = 15;contadora < 201;contadora++){
    quadrado = contadora * contadora
    console.log(`O Quadrado do número ${contadora} é ${quadrado}`)
}