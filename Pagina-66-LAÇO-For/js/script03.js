/* Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100).  */

soma = 0

for(contadora = 1;contadora < 101;contadora++){
    soma = soma + contadora
}

console.log(soma)