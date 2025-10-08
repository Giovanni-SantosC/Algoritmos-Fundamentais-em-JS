/* Elaborar um programa que apresente como resultado o valor do fatorial dos valores ímpares 
situados na faixa numérica de 1 a 10.  */

fatorial = 1

for(contadora = 1; contadora < 11; contadora++){

    if(contadora % 2 == 1){

        for(fatorial_contadora = 1; fatorial_contadora <= contadora; fatorial_contadora++){
            fatorial = fatorial * fatorial_contadora
            
        }
        console.log(`O fatorial de ${contadora} é ${fatorial}`)
        fatorial = 1
    }
}