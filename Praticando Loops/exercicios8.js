// Temporizador de uma esteira aquecida para secagem de produtos. 
// O sistema precisa manter a esteira aquecida por pelo menos 5 segundos, 
// mesmo que a temperatura ideal já tenha sido atingida.

// const tempoMinimo =5;
// const tempIdeal = 3;

// for(let i = 1;i<=tempoMinimo;i++){
//     console.log(`Aquecendo..${i}`);
//     if(i===tempIdeal){
//         console.log("Temperatura ideal atingida");
//     }
// }
// console.log(`Tempo total de aquecimento: ${tempoMinimo} segundos`);


const tempoMinimo = 5;
const temperaturaIdeal = 3;
let segundos = 0;
 
do {
    segundos++;
    console.log(`Aquecendo... ${segundos}`);
    if (segundos === temperaturaIdeal) {
        console.log("Temperatura ideal atingida.");
    }
} while (segundos < tempoMinimo);
 
console.log(`Tempo total de aquecimento: ${segundos} segundos`);