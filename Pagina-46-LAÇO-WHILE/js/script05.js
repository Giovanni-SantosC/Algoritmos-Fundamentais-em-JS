/* Apresentar os resultados das potências de 3, variando do expoente 0 até o expoente 15. Deve ser 
considerado que qualquer número elevado a zero é 1, e elevado a 1 é ele próprio. Observe que 
neste exercício não pode ser utilizado o operador de exponenciação do portuguol (^).  */

contadora = 0
potencia = 1

while (contadora < 15){
    if(contadora == 0){
        console.log(`3^ ${contadora} é ${potencia}`)
    }
    potencia = potencia * 3
    contadora++
    console.log(`3^ ${contadora} é ${potencia}`)
} 