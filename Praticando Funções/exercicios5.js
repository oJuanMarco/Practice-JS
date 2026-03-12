// módulo de entrega de um aplicativo de entregas locais

// Para cada pedido, o sistema precisa calcular 
// o valor do frete com base na distância até o endereço do cliente

// Até 5 km: frete fixo de R$ 5
// De 5.1 km até 20 km: R$ 0,50 por quilômetro
// Acima de 20 km: frete fixo de R$ 20

let frete=0;

const calcularFrete = distancia=>{
    if(distancia<=5){
        if(distancia<=0){
            return "Informe uma distância válida";
        }
        frete=5;
    }else if(distancia>20){
        frete=20
    } else{
        frete = 0.5*distancia
    }
    return frete;
}

console.log(calcularFrete(40));
console.log(calcularFrete(0));
console.log(calcularFrete(3));
console.log(calcularFrete(12));