/* Apresentar os resultados das potências de 3, variando do expoente 0 até o expoente 15. Deve ser 
considerado que qualquer número elevado a zero é 1, e elevado a 1 é ele próprio. Observe que 
neste exercício não pode ser utilizado o operador de exponenciação do portuguol (^).  */

potencia = 1

for(expoente = 0; expoente <= 15; expoente++){

    if (expoente == 0){
        console.log(1)
    }
    else{
        potencia = potencia * 3
    }

    console.log("3^" + expoente + " = " + potencia);
}