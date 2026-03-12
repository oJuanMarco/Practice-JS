//Sistema que exibe a situação da bateria de um dispositivo com base na porcentagem de carga

const situacaoBateria = -1;

if(situacaoBateria>100||situacaoBateria<0){
    console.log("Situação inválida, deve ser de 0% a 100%");
    return;
}
situacaoBateria<=20?
console.log("Crítica"):situacaoBateria>=80?
console.log("Cheia"):console.log("Moderada");